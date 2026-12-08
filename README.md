# Better conversations

![Better conversations icon](icon.svg)

Keep what matters from a conversation: save any turn's assistant reply, quote a reply back into the composer, tuck a message out of the local view, and delete a conversation from the sidebar menu.

## Install

1. Clone this repository to a stable folder.
2. In DSH, open **Plugins** → **Add plugin** and choose the cloned folder.
3. If the sidebar entry does not appear, refresh the page once. A full restart is only needed after changing the plugin's Host code.

The profile links to the checkout, so keep the folder in place. The plugin uses the profile's standard KV storage backend; the default DSH profile already provides it. Tested with DSH `0.2.2-rc.5`.

## Three reply actions

Under each **final assistant reply**, the action row gains three controls beside copy and feedback:

| Control | Effect |
|---|---|
| Bookmark | Save the reply to favorites; click again to remove it. |
| Quote | Insert the reply into the composer as a Markdown blockquote without sending it. |
| Eye-off | Hide the message from this local view; restore it in **Better conversations → Hidden messages**. |

Quoting uses DSH's `insertQuote`. It fails with a short button notice when the composer is in command mode or the conversation is not writable.

## Delete a conversation from the sidebar

Open a conversation's `...` menu (or right-click it) and choose **Delete conversation**.

Confirming **permanently deletes** the conversation's JSONL log; it cannot be recovered. Its favorites and hidden records are removed as well. A conversation that is still running is refused; stop it first.

The current page may keep showing the row because the Host still holds the session in memory, but no further messages can be sent; the row disappears after re-entering the session list or restarting DSH.

> Deletion is irreversible. The plugin handles the default JSONL session log only; other storage backends are refused. Deleting the conversation you are viewing closes it.

## The Better conversations panel

The sidebar entry opens a management page with two tabs:

### Favorites

- A single-column list showing the session name, project, and conversation time.
- Sort by **saved time / conversation time / project / session name**, ascending or descending. The choice is remembered.
- Session and project names come from the live session list, so renames appear on the next visit.
- Opening a row returns to the saved turn; the landing cue prefers the assistant reply over the action row.
- Removing a favorite offers an undo action.

### Hidden messages

- Lists every message hidden from the local view with its session, project, and hidden time.
- **Restore** brings the message back into the conversation.
- Hiding affects the local view only: it does not modify the conversation log or what the model sees.

## Theme and sidebar behavior

- The page and controls use only host design tokens such as `--dsw-alias-*`; all styles are scoped under `dshsf-` class names.
- The plugin does not register a theme, write global theme variables, or replace the root, sidebar, conversation, or main-panel slots.
- The sidebar entry uses `order: 12`, after the shipped plugin and schedule entries. Session row cards keep their layout; only the context menu gains an item.
- A theme plugin that changes tokens changes this plugin's surfaces with the rest of the app. The new-conversation dialog is unaffected.

## Data and privacy

The Host keeps one KV unit, `better_conversations`, with `favorites` and `hidden` tables. The browser only calls the same-origin `/better-conversations/api/` route; nothing is sent to an external service.

- A favorite stores the session and message identity, turn, save time, and fallback title/project metadata; the reply body is not copied.
- A hidden record stores the session and message identity, turn, node key, title/project, and hide time.
- If `dsh-session-favorites` was installed before, the first load tries to migrate favorites from the local `session_favorites` JSON file.
- Disabling the plugin hides the entry and controls but keeps the records; uninstalling the bundle does not automatically delete the KV unit.

Records belong to this DSH profile and do not sync across devices or profiles.

## Limitations

- The bookmark, quote, and hide controls appear only on each turn's **final assistant reply**, not on earlier intermediate steps.
- Hiding is a local-view behavior, not permanent message deletion; the log and model context still contain the message.
- **Delete conversation** permanently deletes the JSONL log and cannot be undone; storage backends without a JSONL log are refused.
- Permanent deletion cleans the session log and this plugin's favorites/hidden records only; attachment files, external indexes, and stale Workspace membership may remain as orphan data.
- Subagent sessions have their own logs and are not deleted with the parent conversation.
- Deleted or compacted history cannot be located; the conversation still opens without a landing cue.
- There is no import, export, or cross-device sync UI.

## Files

| File | Role |
|---|---|
| `index.js` | Host route, KV storage for favorites and hidden records, legacy migration |
| `client.js` | Reply actions, sidebar entry, management page, delete-conversation menu, dialog, and toast |
| `cordis.patch.yml` | Host row insertion |
| `locale/en.json`, `locale/zh.json` | Plugin Manager title and description |
| `使用说明书.md` | Standalone Chinese manual |
| `icon.svg` | Plugin and sidebar artwork source |

## License

MIT. See [LICENSE](LICENSE).