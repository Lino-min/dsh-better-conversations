/**
 * Better conversations: keep favorites and local hidden-message records outside
 * the session log, in the profile's KV storage, and expose them to the browser
 * over a same-origin JSON route. Titles, projects, and turn times are resolved
 * from the live session/workspace snapshots by the browser on every visit.
 */
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { rm, stat } from 'node:fs/promises'
import { homedir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'

export const name = 'better-conversations'
export const inject = ['webServer', 'storage']

const BASE = '/better-conversations'
// Storage unit names allow only lower-case letters, digits, and underscores.
const UNIT = 'better_conversations'
const FAVORITES = 'favorites'
const HIDDEN = 'hidden'
const META = 'meta'
const LEGACY_UNIT = 'session_favorites'
const MAX_BODY = 32 * 1024
const MAX_ID = 200
const MAX_LABEL = 400
const MAX_CWD = 2000
const MAX_SNIPPET = 300

class HttpError extends Error {
  constructor(status, code) {
    super(code)
    this.status = status
    this.code = code
  }
}

function warn(ctx, message, error) {
  const detail = error instanceof Error ? error.message : String(error)
  const text = `[better-conversations] ${message}: ${detail}`
  if (typeof ctx.logger?.warn === 'function') ctx.logger.warn(text)
  else console.warn(text)
}

function sendJson(res, status, body) {
  if (res.headersSent) return
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.setHeader('x-content-type-options', 'nosniff')
  res.end(JSON.stringify(body))
}

function cleanText(value, limit) {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return trimmed === '' ? undefined : trimmed.slice(0, limit)
}

function finiteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

function normalizeFavorite(input) {
  if (typeof input !== 'object' || input === null) return null
  const sessionId = cleanText(input.sessionId, MAX_ID)
  const messageId = cleanText(input.messageId, MAX_ID)
  if (sessionId === undefined || messageId === undefined) return null
  const turn = Number.isSafeInteger(input.turn) && input.turn >= -1 && input.turn <= 1_000_000
    ? input.turn
    : -1
  const savedAt = finiteNumber(input.savedAt) ?? Date.now()
  const messageAt = finiteNumber(input.messageAt)
  const updatedAt = finiteNumber(input.updatedAt)
  const title = cleanText(input.title, MAX_LABEL)
  const project = cleanText(input.project, MAX_LABEL)
  const cwd = cleanText(input.cwd, MAX_CWD)
  const snippet = cleanText(input.snippet, MAX_SNIPPET)
  return {
    sessionId,
    messageId,
    turn,
    savedAt,
    ...(messageAt === undefined ? {} : { messageAt }),
    ...(updatedAt === undefined ? {} : { updatedAt }),
    ...(title === undefined ? {} : { title }),
    ...(project === undefined ? {} : { project }),
    ...(cwd === undefined ? {} : { cwd }),
    ...(snippet === undefined ? {} : { snippet }),
  }
}

function normalizeHidden(input) {
  if (typeof input !== 'object' || input === null) return null
  const sessionId = cleanText(input.sessionId, MAX_ID)
  const messageId = cleanText(input.messageId, MAX_ID)
  if (sessionId === undefined || messageId === undefined) return null
  const turn = Number.isSafeInteger(input.turn) && input.turn >= -1 && input.turn <= 1_000_000
    ? input.turn
    : -1
  const hiddenAt = finiteNumber(input.hiddenAt) ?? Date.now()
  const nodeKey = cleanText(input.nodeKey, MAX_ID)
  const title = cleanText(input.title, MAX_LABEL)
  const project = cleanText(input.project, MAX_LABEL)
  return {
    sessionId,
    messageId,
    turn,
    hiddenAt,
    ...(nodeKey === undefined ? {} : { nodeKey }),
    ...(title === undefined ? {} : { title }),
    ...(project === undefined ? {} : { project }),
  }
}

function keyOf(sessionId, messageId) {
  return createHash('sha256')
    .update(sessionId)
    .update('\u0000')
    .update(messageId)
    .digest('hex')
    .slice(0, 32)
}

function legacyCandidates() {
  const homes = []
  const add = (value) => {
    if (typeof value === 'string' && value !== '') homes.push(resolve(value))
  }
  add(process.env.DSH_HOME)
  add(join(homedir(), '.dsh'))
  const profile = process.env.DSH_PROFILE_DIR
  if (typeof profile === 'string' && profile !== '') {
    add(resolve(profile, '..', '..'))
    add(resolve(profile, '..'))
  }
  return [...new Set(homes)].map(home => join(home, 'storages', `${LEGACY_UNIT}.json`))
}

function legacyFavorites() {
  for (const file of legacyCandidates()) {
    if (!existsSync(file)) continue
    try {
      const document = JSON.parse(readFileSync(file, 'utf8'))
      const table = document?.tables?.[FAVORITES]
      if (table === null || typeof table !== 'object') continue
      const records = []
      for (const value of Object.values(table)) {
        const record = normalizeFavorite(value)
        if (record !== null) records.push(record)
      }
      if (records.length > 0) return records
    } catch {
      // Try the next candidate.
    }
  }
  return []
}

function createStore(ctx) {
  let unit = null
  let opening = null
  let loading = null
  let loaded = false
  let closed = false
  let writeChain = Promise.resolve()
  const favorites = new Map()
  const hidden = new Map()

  async function openUnit() {
    const names = ctx.storage.backend.names()
    const ordered = names.includes('json') ? ['json', ...names.filter(name => name !== 'json')] : names
    for (const backendName of ordered) {
      let backend
      try { backend = ctx.storage.backend.get(backendName) } catch { continue }
      if (backend?.kv === undefined) continue
      return backend.kv.open({
        name: UNIT,
        version: 1,
        tables: [FAVORITES, HIDDEN, META],
        hasGlobal: false,
        layout: 'single',
      })
    }
    throw new Error('no mounted storage backend provides a KV facet')
  }

  async function ensure() {
    if (closed) throw new Error('better-conversations storage is closed')
    if (unit !== null) return unit
    if (opening === null) {
      opening = openUnit().finally(() => { if (unit === null) opening = null })
    }
    unit = await opening
    return unit
  }

  async function migrateLegacy(opened) {
    if (favorites.size > 0 || hidden.size > 0) {
      await opened.putRecord(META, 'legacy_migrated', { at: Date.now() })
      return
    }
    const legacy = legacyFavorites()
    for (const record of legacy) {
      const key = keyOf(record.sessionId, record.messageId)
      await opened.putRecord(FAVORITES, key, record)
      favorites.set(key, record)
    }
    await opened.putRecord(META, 'legacy_migrated', { at: Date.now() })
  }

  async function load() {
    if (loaded) return
    if (loading !== null) return loading
    loading = (async () => {
      const opened = await ensure()
      const contents = await opened.loadAll()
      favorites.clear()
      hidden.clear()
      const favoriteTable = contents.tables?.[FAVORITES]
      if (favoriteTable !== null && typeof favoriteTable === 'object') {
        for (const [storedKey, value] of Object.entries(favoriteTable)) {
          const record = normalizeFavorite(value)
          if (record === null) {
            warn(ctx, 'ignored an invalid stored favorite', storedKey)
            continue
          }
          favorites.set(keyOf(record.sessionId, record.messageId), record)
        }
      }
      const hiddenTable = contents.tables?.[HIDDEN]
      if (hiddenTable !== null && typeof hiddenTable === 'object') {
        for (const [storedKey, value] of Object.entries(hiddenTable)) {
          const record = normalizeHidden(value)
          if (record === null) {
            warn(ctx, 'ignored an invalid hidden record', storedKey)
            continue
          }
          hidden.set(keyOf(record.sessionId, record.messageId), record)
        }
      }
      const migrated = contents.tables?.[META]?.legacy_migrated !== undefined
      if (!migrated) await migrateLegacy(opened)
      loaded = true
    })().finally(() => { loading = null })
    return loading
  }

  function enqueue(work) {
    const next = writeChain.then(work, work)
    writeChain = next.catch(() => {})
    return next
  }

  async function listFavorites() {
    await load()
    return [...favorites.values()].sort((left, right) => right.savedAt - left.savedAt)
  }

  async function addFavorite(input) {
    const record = normalizeFavorite(input)
    if (record === null) throw new HttpError(400, 'favorite_invalid')
    await load()
    return enqueue(async () => {
      const opened = await ensure()
      const key = keyOf(record.sessionId, record.messageId)
      await opened.putRecord(FAVORITES, key, record)
      favorites.set(key, record)
      return record
    })
  }

  async function removeFavorite(sessionId, messageId) {
    if (typeof sessionId !== 'string' || typeof messageId !== 'string'
      || sessionId === '' || messageId === '') {
      throw new HttpError(400, 'favorite_invalid')
    }
    await load()
    const key = keyOf(sessionId, messageId)
    return enqueue(async () => {
      const opened = await ensure()
      await opened.deleteRecord(FAVORITES, key)
      favorites.delete(key)
    })
  }

  async function listHidden() {
    await load()
    return [...hidden.values()].sort((left, right) => right.hiddenAt - left.hiddenAt)
  }

  async function addHidden(input) {
    const record = normalizeHidden(input)
    if (record === null) throw new HttpError(400, 'hidden_invalid')
    await load()
    return enqueue(async () => {
      const opened = await ensure()
      const key = keyOf(record.sessionId, record.messageId)
      await opened.putRecord(HIDDEN, key, record)
      hidden.set(key, record)
      return record
    })
  }

  async function removeHidden(sessionId, messageId) {
    if (typeof sessionId !== 'string' || typeof messageId !== 'string'
      || sessionId === '' || messageId === '') {
      throw new HttpError(400, 'hidden_invalid')
    }
    await load()
    const key = keyOf(sessionId, messageId)
    return enqueue(async () => {
      const opened = await ensure()
      await opened.deleteRecord(HIDDEN, key)
      hidden.delete(key)
    })
  }

  async function forgetSession(sessionId) {
    if (typeof sessionId !== 'string' || sessionId === '') return
    await load()
    return enqueue(async () => {
      const opened = await ensure()
      for (const [key, record] of [...favorites.entries()]) {
        if (record.sessionId !== sessionId) continue
        await opened.deleteRecord(FAVORITES, key)
        favorites.delete(key)
      }
      for (const [key, record] of [...hidden.entries()]) {
        if (record.sessionId !== sessionId) continue
        await opened.deleteRecord(HIDDEN, key)
        hidden.delete(key)
      }
    })
  }

  async function close() {
    if (closed) return
    closed = true
    await writeChain.catch(() => {})
    const current = unit ?? (opening === null ? null : await opening.catch(() => null))
    unit = null
    opening = null
    loading = null
    loaded = false
    favorites.clear()
    hidden.clear()
    if (current !== null) await current.close()
  }

  return {
    listFavorites, addFavorite, removeFavorite,
    listHidden, addHidden, removeHidden,
    forgetSession, close,
  }
}

async function deleteSessionRecord(ctx, sessionId) {
  if (typeof sessionId !== 'string' || sessionId === '' || sessionId.length > MAX_ID) {
    throw new HttpError(400, 'session_invalid')
  }
  const agents = ctx.get('agents')
  const agent = agents?.get?.(sessionId)
  if (agent !== undefined && agent.status === 'running') {
    throw new HttpError(409, 'session_running')
  }
  const persistence = ctx.get('sessionPersistence')
  if (persistence === undefined) throw new HttpError(503, 'session_persistence_unavailable')
  let snapshot
  try {
    snapshot = await persistence.stat(sessionId)
  } catch (error) {
    warn(ctx, 'session stat failed', error)
    throw new HttpError(503, 'session_persistence_unavailable')
  }
  if (snapshot === undefined) throw new HttpError(404, 'session_not_found')
  const location = snapshot.location
  if (location === undefined || location.kind !== 'jsonl' || typeof location.path !== 'string') {
    throw new HttpError(409, 'session_not_deletable')
  }
  if (!/\.jsonl(?:\.(?:zst|zstd|gz))?$/.test(location.path)) {
    throw new HttpError(409, 'session_not_deletable')
  }
  let info
  try {
    info = await stat(location.path)
  } catch {
    throw new HttpError(404, 'session_not_found')
  }
  if (!info.isFile()) throw new HttpError(409, 'session_not_deletable')
  // A JSONL session usually owns one directory holding its current generation
  // (and possibly an older source). Remove the directory so a live writer
  // cannot leave a second generation behind; fall back to the single file.
  const sessionDir = dirname(location.path)
  const ownsDirectory = basename(sessionDir) === sessionId
  try {
    if (ownsDirectory) await rm(sessionDir, { recursive: true })
    else await rm(location.path)
  } catch (error) {
    const code = error?.code
    if (code === 'EPERM' || code === 'EBUSY' || code === 'EACCES') {
      try {
        await rm(location.path)
        if (ownsDirectory) {
          try { await rm(sessionDir, { recursive: true }) } catch { /* an open handle may keep the directory */ }
        }
      } catch (retryError) {
        const retryCode = retryError?.code
        if (retryCode === 'EPERM' || retryCode === 'EBUSY' || retryCode === 'EACCES') {
          throw new HttpError(409, 'session_locked')
        }
        warn(ctx, `failed to delete session ${sessionId}`, retryError)
        throw new HttpError(503, 'session_delete_failed')
      }
    } else {
      warn(ctx, `failed to delete session ${sessionId}`, error)
      throw new HttpError(503, 'session_delete_failed')
    }
  }
  return { deleted: true }
}

function sameOrigin(req) {
  const origin = req.headers.origin
  if (origin === undefined) return true
  if (origin === 'null') return false
  try { return new URL(origin).host === req.headers.host } catch { return false }
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    if (req.method !== 'POST') return reject(new HttpError(405, 'method_not_allowed'))
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) {
      return reject(new HttpError(415, 'content_type_required'))
    }
    if (!sameOrigin(req)) return reject(new HttpError(403, 'origin_refused'))
    const chunks = []
    let size = 0
    let tooLarge = false
    req.on('data', (chunk) => {
      if (tooLarge) return
      size += chunk.length
      if (size > MAX_BODY) {
        tooLarge = true
        chunks.length = 0
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      if (tooLarge) return reject(new HttpError(413, 'body_too_large'))
      let parsed
      try {
        parsed = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
      } catch {
        return reject(new HttpError(400, 'json_invalid'))
      }
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
        return reject(new HttpError(400, 'json_invalid'))
      }
      resolve(parsed)
    })
    req.on('error', reject)
  })
}

export function apply(ctx) {
  const store = createStore(ctx)

  ctx.effect(() => async () => {
    try { await store.close() } catch (error) { warn(ctx, 'failed to close storage', error) }
  }, 'better-conversations: storage lifetime')

  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: BASE,
    async handler(req, res) {
      const url = new URL(req.url || '/', 'http://better-conversations.local')
      const path = url.pathname
      try {
        if (path === `${BASE}/api/list`) {
          if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'method_not_allowed' })
          return sendJson(res, 200, { ok: true, favorites: await store.listFavorites() })
        }
        if (path === `${BASE}/api/add`) {
          const body = await readJson(req)
          return sendJson(res, 200, { ok: true, favorite: await store.addFavorite(body) })
        }
        if (path === `${BASE}/api/remove`) {
          const body = await readJson(req)
          await store.removeFavorite(body.sessionId, body.messageId)
          return sendJson(res, 200, { ok: true })
        }
        if (path === `${BASE}/api/hidden`) {
          if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'method_not_allowed' })
          return sendJson(res, 200, { ok: true, hidden: await store.listHidden() })
        }
        if (path === `${BASE}/api/hidden/add`) {
          const body = await readJson(req)
          return sendJson(res, 200, { ok: true, hidden: await store.addHidden(body) })
        }
        if (path === `${BASE}/api/hidden/remove`) {
          const body = await readJson(req)
          await store.removeHidden(body.sessionId, body.messageId)
          return sendJson(res, 200, { ok: true })
        }
        if (path === `${BASE}/api/delete-session`) {
          const body = await readJson(req)
          const result = await deleteSessionRecord(ctx, body.sessionId)
          try {
            await store.forgetSession(body.sessionId)
          } catch (error) {
            warn(ctx, 'session deleted but favorite and hidden cleanup failed', error)
          }
          return sendJson(res, 200, { ok: true, ...result })
        }
        return sendJson(res, 404, { ok: false, error: 'not_found' })
      } catch (error) {
        if (error instanceof HttpError) {
          return sendJson(res, error.status, { ok: false, error: error.code })
        }
        warn(ctx, `request failed (${req.method || 'GET'} ${path})`, error)
        return sendJson(res, 503, { ok: false, error: 'storage_unavailable' })
      }
    },
  }), 'better-conversations: HTTP route')

  // Warm the unit so the first browser read does not pay the open cost.
  void store.listFavorites().catch((error) => warn(ctx, 'initial read failed', error))
  void store.listHidden().catch((error) => warn(ctx, 'initial hidden read failed', error))
}