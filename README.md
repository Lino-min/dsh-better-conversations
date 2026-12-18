# Better conversations

![Better conversations icon](icon.svg)

A small plugin for DeepSeek Harness. It does four things:

- **Save**: bookmark any assistant reply and jump back to it later.
- **Quote**: put a reply back into the composer as a quote and keep asking.
- **Hide**: tuck a message out of the local view, restore it any time.
- **Delete**: remove a whole conversation from the sidebar menu.

## Install

1. Clone or download the repository to a folder you will keep in place.
2. In DSH, open **Plugins** → **Add plugin** and choose that folder.
3. The sidebar shows **Better conversations** when it works. If not, refresh the page once.

A full restart is only needed after editing the Host half (`index.js`). Tested with DSH `0.2.2-rc.5`.

The plugin is linked by path, so moving or deleting the folder breaks the install.

## Three reply buttons

Under each **final assistant reply**, next to copy and feedback, three controls appear:

| Control | What it does |
|---|---|
| Bookmark | Save the reply. Click again to remove it. |
| Quote | Put the reply into the composer as a quote. Nothing is sent. |
| Eye-off | Hide the message from this local view. Restorable later. |

Quoting fails with a short notice when the composer is in command mode (starts with `/`) or the conversation is read-only.

## Delete a conversation

Open a conversation's `...` menu (or right-click), then choose **Delete conversation**.

Confirming **permanently deletes** that conversation's log. It cannot be recovered, and its favorites and hidden records are removed too.

- A running conversation is refused; stop it first.
- The current page may keep the row, but no further messages can be sent. It disappears after returning to the session list or restarting DSH.
- Subagent sessions keep their own logs and are not deleted with the parent.

> Deletion is irreversible. Only the default JSONL storage is supported; other backends are refused.

## The panel

A sidebar entry opens a management page with two tabs.

**Favorites**

- One column: session name, project, conversation time.
- Sort by saved time / conversation time / project / session name, ascending or descending. The choice is remembered.
- Renamed sessions and projects show their new names on the next visit.
- Clicking a row opens the original conversation at that turn and highlights the assistant reply.
- Removing a favorite can be undone.

**Hidden messages**

- Lists hidden messages with session, project, and hidden time.
- **Restore** brings a message back into its conversation.
- Hiding affects the local view only. The log and what the model sees are unchanged.

## Where data lives

Everything stays in the local DSH profile. The browser only calls a local endpoint; nothing is uploaded anywhere.

- A favorite stores session and message identity, turn, time, and title/project — not the reply body.
- A hidden record is similar, plus the hidden time.
- If `dsh-session-favorites` was installed before, favorites are migrated on first load.
- Disabling the plugin keeps the data, and uninstalling does not remove it. To wipe it, delete `storages/better_conversations.json`.

Data belongs to the current profile and does not sync across devices or profiles.

## Limitations

- The three controls appear only on each turn's **final reply**, not on intermediate steps.
- Hiding is not deletion: the log and model context still contain the message.
- Deleting a conversation is irreversible, and only default JSONL storage is supported.
- Deletion cleans the session log and this plugin's records; attachments and similar files may be left orphaned.
- Deleted or compacted history cannot be located; the conversation still opens, without a highlight.
- No import, export, or cross-device sync.

## Files

| File | Role |
|---|---|
| `index.js` | Local endpoint, favorites/hidden storage, legacy migration |
| `client.js` | Reply controls, sidebar entry, panel, delete menu |
| `cordis.patch.yml` | Mounts the Host half |
| `locale/*.json` | Title and description in the plugin list |
| `使用说明书.md` | Chinese manual |
| `声明.md` | Open-source and disclaimer notice |
| `icon.svg` | Artwork |

## License

MIT. See [LICENSE](LICENSE). Please read [声明.md](声明.md) (in Chinese) before use.