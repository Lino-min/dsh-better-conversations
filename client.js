window.__ModuleLoader__.load({
  id: 'dsh-better-conversations',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'betterConversations'
    const PANEL = 'better-conversations'
    const API = '/better-conversations/api'
    const SORT_PREF = 'dsh.better-conversations.sort'
    const DIR_PREF = 'dsh.better-conversations.dir'
    const SORT_KEYS = ['savedAt', 'conversationAt', 'project', 'title']

    const zh = {
      'panel': '更好的会话',
      'page.title': '更好的会话',
      'page.subtitle': '把不同对话里的回复收藏起来，回到它的位置；也可以引用回复，或从视图里收起不需要的消息。',
      'page.count': '{count} 条收藏',
      'page.loading': '正在读取…',
      'page.emptyTitle': '还没有收藏',
      'page.emptyBody': '在每一轮助手的最终回复下方点击书签，它就会出现在这里。',
      'page.emptyAction': '去对话',
      'page.errorTitle': '读取失败',
      'page.errorBody': '本地数据暂时读不出来。稍后重试不会丢失已保存的内容。',
      'page.retry': '重试',
      'page.stale': '刷新失败，正在显示上次读取的结果。',
      'page.footer': '收藏和隐藏记录保存在本机 DSH 数据中，不会同步到其他设备。',
      'tabs.favorites': '收藏',
      'tabs.hidden': '已隐藏的消息',
      'sort.label': '排序',
      'sort.savedAt': '收藏时间',
      'sort.conversationAt': '对话时间',
      'sort.project': '项目名字',
      'sort.title': '会话名字',
      'sort.asc': '升序',
      'sort.desc': '降序',
      'sort.ascending': '按升序排列',
      'sort.descending': '按降序排列',
      'sort.switchAsc': '切换到升序',
      'sort.switchDesc': '切换到降序',
      'refresh': '刷新',
      'refreshing': '正在刷新…',
      'row.open': '打开收藏的对话',
      'row.remove': '取消收藏',
      'row.removing': '正在取消收藏',
      'row.unknownProject': '未归入项目',
      'row.unknownTime': '时间未知',
      'row.untitled': '未命名会话',
      'row.missingSession': '会话已不在列表',
      'row.archived': '已归档',
      'row.jumpFailed': '无法打开这个会话，它可能已被删除。',
      'row.removeFailed': '取消收藏失败，请重试。',
      'row.removed': '已取消收藏「{title}」',
      'row.undo': '撤销',
      'row.undoFailed': '撤销失败，请重试。',
      'action.save': '收藏这条回复',
      'action.saved': '已收藏，点击取消',
      'action.saving': '正在收藏…',
      'action.failed': '收藏失败，请重试。',
      'action.quote': '在对话中引用',
      'quote.label': '引用回复',
      'action.quoteDone': '已引用到输入框',
      'action.quoteFailed': '引用失败：请先关闭输入框里的命令或开启新的对话。',
      'action.hide': '从视图中隐藏这条消息',
      'action.hiding': '正在隐藏…',
      'action.hideFailed': '隐藏失败，请重试。',
      'action.hidden': '已从本机视图中隐藏',
      'hidden.eyebrow': '已隐藏',
      'hidden.note': '隐藏只影响本机视图，不会修改会话记录，也不会改变模型看到的内容。',
      'hidden.emptyTitle': '没有隐藏的消息',
      'hidden.emptyBody': '在助手回复下方点垃圾桶，可以把这条消息从视图中收起来，之后在这里恢复。',
      'hidden.count': '{count} 条隐藏',
      'hidden.restore': '恢复显示',
      'hidden.restoring': '正在恢复…',
      'hidden.restoreFailed': '恢复失败，请重试。',
      'hidden.restored': '已恢复「{title}」',
      'hidden.when': '隐藏于 {time}',
      'hidden.undo': '撤销',
      'menu.delete': '删除会话',
      'menu.deleteHint': '永久删除，无法恢复',
      'dialog.deleteTitle': '永久删除这个会话？',
      'dialog.deleteBody': '「{title}」的会话日志会被永久删除，无法恢复；它的收藏和隐藏记录也会一起清理。',
      'dialog.deleteHint': '如果会话仍在运行，请先停止。删除正在查看的会话会关闭它并重新加载页面；未发送的草稿会丢失。',
      'dialog.deleteConfirm': '永久删除',
      'dialog.cancel': '取消',
      'dialog.deleting': '正在删除…',
      'dialog.deleteFailed': '删除失败，请重试。',
      'dialog.deleteActive': '这个会话仍在运行，请先停止后再删除。',
      'dialog.deleteLocked': '会话文件正被占用，先停止或刷新后再试。',
      'dialog.deleteMissing': '这个会话已经不存在。',
      'dialog.deleteUnsupported': '当前存储后端不支持永久删除。',
      'dialog.deleted': '已永久删除「{title}」',
      'notice.dismiss': '关闭提示',
      'toast.hide': '已从视图隐藏这条消息',
      'toast.undo': '撤销',
    }

    const en = {
      'panel': 'Better conversations',
      'page.title': 'Better conversations',
      'page.subtitle': 'Keep replies from different conversations, return to them, quote a reply, or tuck a message out of the view.',
      'page.count': '{count} saved',
      'page.loading': 'Loading…',
      'page.emptyTitle': 'Nothing saved yet',
      'page.emptyBody': 'Use the bookmark under the final assistant reply of a turn, and it will appear here.',
      'page.emptyAction': 'Go to conversation',
      'page.errorTitle': 'Could not load local data',
      'page.errorBody': 'Your local data is temporarily unavailable. Retrying will not remove what is already saved.',
      'page.retry': 'Retry',
      'page.stale': 'Refresh failed; showing the last result.',
      'page.footer': 'Favorites and hidden records stay in this DSH profile and do not sync across devices.',
      'tabs.favorites': 'Favorites',
      'tabs.hidden': 'Hidden messages',
      'sort.label': 'Sort',
      'sort.savedAt': 'Saved time',
      'sort.conversationAt': 'Conversation time',
      'sort.project': 'Project',
      'sort.title': 'Session name',
      'sort.asc': 'Ascending',
      'sort.desc': 'Descending',
      'sort.ascending': 'Sort ascending',
      'sort.descending': 'Sort descending',
      'sort.switchAsc': 'Switch to ascending order',
      'sort.switchDesc': 'Switch to descending order',
      'refresh': 'Refresh',
      'refreshing': 'Refreshing…',
      'row.open': 'Open saved conversation',
      'row.remove': 'Remove favorite',
      'row.removing': 'Removing favorite',
      'row.unknownProject': 'No project',
      'row.unknownTime': 'Time unknown',
      'row.untitled': 'Untitled session',
      'row.missingSession': 'Session not listed',
      'row.archived': 'Archived',
      'row.jumpFailed': 'This conversation could not be opened. It may have been deleted.',
      'row.removeFailed': 'The favorite could not be removed. Try again.',
      'row.removed': 'Removed {title}',
      'row.undo': 'Undo',
      'row.undoFailed': 'The favorite could not be restored. Try again.',
      'action.save': 'Save this reply',
      'action.saved': 'Saved. Click to remove.',
      'action.saving': 'Saving…',
      'action.failed': 'Could not save the reply. Try again.',
      'action.quote': 'Quote in the conversation',
      'quote.label': 'Quoted reply',
      'action.quoteDone': 'Quoted into the composer',
      'action.quoteFailed': 'Could not quote: close the command line or start a new conversation first.',
      'action.hide': 'Hide this message from the view',
      'action.hiding': 'Hiding…',
      'action.hideFailed': 'Could not hide the message. Try again.',
      'action.hidden': 'Hidden from this local view',
      'hidden.eyebrow': 'Hidden',
      'hidden.note': 'Hiding affects this local view only. It does not change the conversation log or what the model sees.',
      'hidden.emptyTitle': 'No hidden messages',
      'hidden.emptyBody': 'Use the trash control under an assistant reply to tuck a message out of the view; restore it here later.',
      'hidden.count': '{count} hidden',
      'hidden.restore': 'Restore',
      'hidden.restoring': 'Restoring…',
      'hidden.restoreFailed': 'Could not restore the message. Try again.',
      'hidden.restored': 'Restored {title}',
      'hidden.when': 'Hidden {time}',
      'hidden.undo': 'Undo',
      'menu.delete': 'Delete conversation',
      'menu.deleteHint': 'Permanently deletes; cannot be undone',
      'dialog.deleteTitle': 'Permanently delete this conversation?',
      'dialog.deleteBody': 'The conversation log for “{title}” is deleted permanently and cannot be recovered. Its favorites and hidden records are removed too.',
      'dialog.deleteHint': 'If the conversation is still running, stop it first. Deleting the conversation you are viewing closes it and reloads the page; unsent drafts are lost.',
      'dialog.deleteConfirm': 'Delete permanently',
      'dialog.cancel': 'Cancel',
      'dialog.deleting': 'Deleting…',
      'dialog.deleteFailed': 'Could not delete the conversation. Try again.',
      'dialog.deleteActive': 'This conversation is still running. Stop it first.',
      'dialog.deleteLocked': 'The conversation file is in use. Stop it or refresh, then try again.',
      'dialog.deleteMissing': 'This conversation no longer exists.',
      'dialog.deleteUnsupported': 'The current storage backend does not support permanent deletion.',
      'dialog.deleted': 'Permanently deleted “{title}”',
      'notice.dismiss': 'Dismiss',
      'toast.hide': 'Message hidden from this view',
      'toast.undo': 'Undo',
    }

    const CSS = `
      [data-bc-hidden] { display: none !important; }
      .dshsf-action {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: calc(28px + var(--dsh-content-font-delta, 0px));
        height: calc(28px + var(--dsh-content-font-delta, 0px));
        padding: 6px;
        border: none;
        border-radius: var(--dsw-radius-sm);
        background: transparent;
        color: var(--dsw-alias-label-tertiary);
        cursor: pointer;
      }
      .dshsf-action svg {
        width: calc(17px + var(--dsh-content-font-delta, 0px));
        height: calc(17px + var(--dsh-content-font-delta, 0px));
      }
      .dshsf-action:hover {
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-secondary);
      }
      .dshsf-action[data-active] { color: var(--dsw-alias-brand-primary); }
      .dshsf-action[data-active]:hover {
        color: var(--dsw-alias-brand-primary);
        background: var(--dsw-alias-interactive-bg-hover);
      }
      .dshsf-action[data-failed] { color: var(--dsw-alias-state-error-primary); }
      .dshsf-action:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dshsf-action[disabled] { opacity: 0.55; cursor: default; }
      .dshsf-action[data-pending] svg { animation: dshsf-pulse 0.9s ease-in-out infinite; }
      .dshsf-root {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100%;
        min-width: 0;
        min-height: 0;
        overflow: hidden;
        color: var(--dsw-alias-label-primary);
        background: var(--dsw-alias-bg-base);
        font-size: 14px;
        line-height: 1.6;
      }
      .dshsf-scroll {
        flex: 1;
        min-height: 0;
        overflow: auto;
        scrollbar-gutter: stable;
      }
      .dshsf-content {
        max-width: 760px;
        margin: 0 auto;
        padding: 28px clamp(24px, 4vw, 48px) 40px;
      }
      html[data-platform='darwin'] .dshsf-content {
        padding-top: calc(28px + var(--dsh-frame-top-clearance, 0px));
      }
      @media (max-width: 767px) { .dshsf-content { padding-inline: 20px; } }
      .dshsf-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 4px;
      }
      .dshsf-titleRow {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      .dshsf-title {
        min-width: 0;
        margin: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 20px;
        line-height: 28px;
        font-weight: 500;
      }
      .dshsf-count {
        flex: none;
        height: 22px;
        padding: 0 8px;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 11px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-tertiary);
        font-size: 11px;
        line-height: 21px;
        white-space: nowrap;
      }
      .dshsf-subtitle {
        margin: 0 0 18px;
        color: var(--dsw-alias-label-tertiary);
        font-size: 13px;
        line-height: 20px;
      }
      .dshsf-tabs {
        display: flex;
        align-items: center;
        gap: 26px;
        margin-bottom: 16px;
        border-bottom: 0.5px solid var(--dsw-alias-border-l4);
      }
      .dshsf-tab {
        position: relative;
        padding: 0 0 10px;
        border: 0;
        background: transparent;
        color: var(--dsw-alias-label-tertiary);
        font: inherit;
        font-size: 13px;
        font-weight: 500;
        line-height: 20px;
        cursor: pointer;
      }
      .dshsf-tab::after {
        content: '';
        position: absolute;
        right: 0;
        bottom: -1px;
        left: 0;
        height: 2px;
        border-radius: 2px;
        background: transparent;
      }
      .dshsf-tab[aria-selected='true'] { color: var(--dsw-alias-state-business-primary); }
      .dshsf-tab[aria-selected='true']::after { background: var(--dsw-alias-state-business-primary); }
      .dshsf-tab:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dshsf-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px 12px;
        margin-bottom: 14px;
      }
      .dshsf-toolbarLabel {
        color: var(--dsw-alias-label-tertiary);
        font-size: 12px;
        line-height: 20px;
      }
      .dshsf-tools { display: flex; align-items: center; gap: 8px; margin-left: auto; }
      .dshsf-toolBtn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 30px;
        padding: 0 10px;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 15px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 12.5px;
        line-height: 20px;
        white-space: nowrap;
        cursor: pointer;
      }
      .dshsf-toolBtn:hover {
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-primary);
      }
      .dshsf-toolBtn:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dshsf-toolBtn[disabled] { opacity: 0.55; cursor: default; }
      .dshsf-toolBtn svg { flex: none; }
      .dshsf-iconBtn { width: 30px; padding: 0; justify-content: center; }
      .dshsf-spin { display: inline-flex; animation: dshsf-spin 0.9s linear infinite; }
      .dshsf-sort { position: relative; }
      .dshsf-menu {
        position: absolute;
        top: calc(100% + 6px);
        right: 0;
        z-index: 20;
        min-width: 176px;
        padding: 5px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 12px;
        background: var(--dsw-alias-bg-overlay);
      }
      .dshsf-menuItem {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        width: 100%;
        height: 32px;
        padding: 0 8px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 13px;
        text-align: left;
        cursor: pointer;
      }
      .dshsf-menuItem:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dshsf-menuItem[data-active] { color: var(--dsw-alias-state-business-primary); }
      .dshsf-menuItem:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: -2px;
      }
      .dshsf-list {
        display: flex;
        flex-direction: column;
        gap: 2px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .dshsf-row {
        display: flex;
        align-items: stretch;
        border-radius: 14px;
        transition: background 120ms ease;
      }
      .dshsf-row:hover, .dshsf-row:focus-within { background: var(--dsw-alias-interactive-bg-hover); }
      .dshsf-rowMain {
        display: flex;
        flex: 1;
        align-items: flex-start;
        gap: 12px;
        min-width: 0;
        padding: 12px 8px 12px 10px;
        border: 0;
        border-radius: 14px 0 0 14px;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .dshsf-rowMain:disabled { cursor: default; }
      .dshsf-rowMain:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: -2px;
      }
      .dshsf-glyph {
        display: flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        margin-top: 1px;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-tertiary);
      }
      .dshsf-rowMain:hover .dshsf-glyph {
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 34%, var(--dsw-alias-border-l3));
        color: var(--dsw-alias-brand-primary);
      }
      .dshsf-rowBody { display: flex; flex: 1; flex-direction: column; gap: 3px; min-width: 0; }
      .dshsf-rowTitle {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-weight: 500;
        line-height: 22px;
      }
      .dshsf-rowSnippet {
        display: -webkit-box;
        overflow: hidden;
        color: var(--dsw-alias-label-secondary);
        font-size: 12.5px;
        line-height: 19px;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        overflow-wrap: anywhere;
      }
      .dshsf-rowMeta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 6px;
        min-width: 0;
        color: var(--dsw-alias-label-tertiary);
        font-size: 12px;
        line-height: 18px;
      }
      .dshsf-metaItem { display: inline-flex; align-items: center; gap: 4px; min-width: 0; }
      .dshsf-metaText {
        max-width: 260px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dshsf-dot { width: 2px; height: 2px; border-radius: 50%; background: currentColor; opacity: 0.6; }
      .dshsf-badge {
        flex: none;
        height: 18px;
        padding: 0 6px;
        border-radius: 9px;
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-tertiary);
        font-size: 10.5px;
        line-height: 18px;
        white-space: nowrap;
      }
      .dshsf-chevron { display: flex; flex: none; align-items: center; padding-top: 14px; color: var(--dsw-alias-label-quaternary); }
      .dshsf-rowAction {
        display: inline-flex;
        flex: none;
        align-self: center;
        align-items: center;
        justify-content: center;
        min-width: 30px;
        height: 30px;
        margin-right: 6px;
        padding: 0 8px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-label-tertiary);
        opacity: 0;
        cursor: pointer;
        transition: opacity 120ms ease, background 120ms ease, color 120ms ease;
      }
      .dshsf-row:hover .dshsf-rowAction, .dshsf-rowAction:focus-visible { opacity: 1; }
      @media (hover: none) { .dshsf-rowAction { opacity: 1; } }
      .dshsf-rowAction:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
      .dshsf-rowAction:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dshsf-rowAction[disabled] { cursor: default; opacity: 0.5; }
      .dshsf-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 64px 20px 52px;
        text-align: center;
      }
      .dshsf-emptyGlyph {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 64px;
        height: 64px;
        margin-bottom: 16px;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 20px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-tertiary);
      }
      .dshsf-emptyTitle { margin: 0 0 6px; font-size: 15px; font-weight: 500; line-height: 24px; }
      .dshsf-emptyBody {
        max-width: 420px;
        margin: 0 0 18px;
        color: var(--dsw-alias-label-tertiary);
        font-size: 13px;
        line-height: 20px;
      }
      .dshsf-primaryBtn {
        height: 32px;
        padding: 0 14px;
        border: 0;
        border-radius: 16px;
        background: var(--dsw-alias-button-primary-fill);
        color: var(--dsw-alias-label-primary-foreground);
        font: inherit;
        font-size: 13px;
        line-height: 20px;
        cursor: pointer;
      }
      .dshsf-primaryBtn:hover { background: var(--dsw-alias-button-primary-hover); }
      .dshsf-primaryBtn:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dshsf-notice {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
        margin: 0 0 14px;
        padding: 10px 12px;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-state-error-primary);
        font-size: 12.5px;
        line-height: 19px;
      }
      .dshsf-noticeText { min-width: 0; }
      .dshsf-noticeActions { display: flex; flex: none; align-items: center; gap: 6px; }
      .dshsf-noticeAction {
        height: 24px;
        padding: 0 9px;
        border: 0.5px solid currentColor;
        border-radius: 12px;
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: 12px;
        line-height: 18px;
        cursor: pointer;
      }
      .dshsf-noticeAction:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dshsf-noticeAction:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dshsf-noticeDismiss {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        padding: 0;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: inherit;
        cursor: pointer;
      }
      .dshsf-noticeDismiss:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dshsf-noticeDismiss:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dshsf-retry {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 28px;
        margin-top: 10px;
        padding: 0 10px;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 14px;
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 12.5px;
        cursor: pointer;
      }
      .dshsf-retry:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dshsf-retry:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dshsf-skeleton { display: flex; flex-direction: column; gap: 6px; padding-top: 4px; }
      .dshsf-skeletonRow { display: flex; gap: 12px; padding: 12px 10px; }
      .dshsf-skelGlyph {
        flex: none;
        width: 36px;
        height: 36px;
        border-radius: 10px;
        background: var(--dsw-alias-bg-skeleton);
        animation: dshsf-pulse 1.4s ease-in-out infinite;
      }
      .dshsf-skelBody { display: flex; flex: 1; flex-direction: column; gap: 8px; padding-top: 2px; }
      .dshsf-skelLine {
        height: 10px;
        border-radius: 5px;
        background: var(--dsw-alias-bg-skeleton);
        animation: dshsf-pulse 1.4s ease-in-out infinite;
      }
      .dshsf-skelLine:nth-child(1) { width: 46%; }
      .dshsf-skelLine:nth-child(2) { width: 72%; opacity: 0.72; }
      .dshsf-skelLine:nth-child(3) { width: 34%; opacity: 0.55; }
      .dshsf-note {
        margin: 0 0 14px;
        padding: 10px 12px;
        border-radius: 10px;
        background: var(--dsw-specific-sidebar-fill);
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 19px;
      }
      .dshsf-footer {
        margin-top: 28px;
        padding-top: 14px;
        border-top: 0.5px solid var(--dsw-alias-border-l4);
        color: var(--dsw-alias-label-quaternary);
        font-size: 11.5px;
        line-height: 18px;
      }
      .dshsf-sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
      .dshsf-menuRow {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: 32px;
        padding: 0 8px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-state-error-primary);
        font: inherit;
        font-size: 13px;
        text-align: left;
        cursor: pointer;
      }
      .dshsf-menuRow:hover { background: var(--dsw-alias-interactive-bg-hover-danger); }
      .dshsf-menuRow:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: -2px;
      }
      .dshsf-menuRow svg { flex: none; }
      .dshsf-modalBackdrop {
        position: fixed;
        inset: 0;
        z-index: 1200;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 28%, transparent);
        pointer-events: auto;
      }
      .dshsf-modal {
        width: min(440px, calc(100vw - 48px));
        padding: 22px 22px 18px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 16px;
        background: var(--dsw-alias-bg-overlay);
        box-shadow: 0 18px 48px color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent);
        color: var(--dsw-alias-label-primary);
      }
      .dshsf-modalTitle { margin: 0 0 10px; font-size: 16px; font-weight: 500; line-height: 24px; }
      .dshsf-modalBody { margin: 0 0 8px; color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 21px; }
      .dshsf-modalHint { margin: 0 0 16px; color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 19px; }
      .dshsf-modalError {
        margin: 0 0 12px;
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-state-error-primary);
        font-size: 12px;
        line-height: 18px;
      }
      .dshsf-modalActions { display: flex; justify-content: flex-end; gap: 8px; }
      .dshsf-secondaryBtn {
        height: 32px;
        padding: 0 14px;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 16px;
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 13px;
        cursor: pointer;
      }
      .dshsf-secondaryBtn:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dshsf-secondaryBtn:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dshsf-dangerBtn {
        height: 32px;
        padding: 0 14px;
        border: 0;
        border-radius: 16px;
        background: var(--dsw-alias-state-error-primary);
        color: var(--dsw-alias-label-primary-foreground);
        font: inherit;
        font-size: 13px;
        cursor: pointer;
      }
      .dshsf-dangerBtn:hover { filter: brightness(0.94); }
      .dshsf-dangerBtn:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dshsf-dangerBtn[disabled], .dshsf-secondaryBtn[disabled] { opacity: 0.55; cursor: default; }
      .dshsf-toastLayer {
        position: fixed;
        right: 0;
        bottom: 26px;
        left: 0;
        z-index: 1300;
        display: flex;
        justify-content: center;
        padding: 0 20px;
        pointer-events: none;
      }
      .dshsf-toast {
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: min(560px, calc(100vw - 40px));
        padding: 10px 12px 10px 14px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 12px;
        background: var(--dsw-alias-toast-bg);
        color: var(--dsw-alias-label-primary);
        box-shadow: 0 10px 30px color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent);
        font-size: 13px;
        line-height: 20px;
        pointer-events: auto;
      }
      .dshsf-toastText { min-width: 0; overflow-wrap: anywhere; }
      .dshsf-toastAction {
        flex: none;
        height: 26px;
        padding: 0 10px;
        border: 0.5px solid currentColor;
        border-radius: 13px;
        background: transparent;
        color: var(--dsw-alias-state-business-primary);
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }
      .dshsf-toastAction:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dshsf-toastAction:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dshsf-toastClose {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        padding: 0;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--dsw-alias-label-tertiary);
        cursor: pointer;
      }
      .dshsf-toastClose:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dshsf-toastClose:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      @keyframes dshsf-spin { to { transform: rotate(360deg); } }
      @keyframes dshsf-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 0.9; } }
      @media (prefers-reduced-motion: reduce) {
        .dshsf-spin, .dshsf-action[data-pending] svg, .dshsf-skelGlyph, .dshsf-skelLine { animation: none; }
        .dshsf-row { transition: none; }
      }
    `

    function Svg({ size = 18, strokeWidth = 1.6, children, ...rest }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        focusable: 'false',
        ...rest,
      }, children)
    }

    function IconBookmark({ size = 18, filled = false }) {
      return h(Svg, { size },
        h('path', {
          d: 'M6.5 4.5h11A1.5 1.5 0 0 1 19 6v14l-7-4.2L5 20V6a1.5 1.5 0 0 1 1.5-1.5Z',
          fill: filled ? 'currentColor' : 'none',
        }))
    }

    function IconQuote({ size = 16 }) {
      return h(Svg, { size, strokeWidth: 1.5 },
        h('path', { d: 'M9.5 6.5H5.8A1.8 1.8 0 0 0 4 8.3v4.2A1.8 1.8 0 0 0 5.8 14h3.7V8.3a1.8 1.8 0 0 0-1.8-1.8' }),
        h('path', { d: 'M19.5 6.5h-3.7a1.8 1.8 0 0 0-1.8 1.8v4.2a1.8 1.8 0 0 0 1.8 1.8h3.7V8.3a1.8 1.8 0 0 0-1.8-1.8' }))
    }

    function IconTrash({ size = 15 }) {
      return h(Svg, { size, strokeWidth: 1.5 },
        h('path', { d: 'M4.5 7h15' }),
        h('path', { d: 'M9.5 7V5.2A1.2 1.2 0 0 1 10.7 4h2.6a1.2 1.2 0 0 1 1.2 1.2V7' }),
        h('path', { d: 'M6.5 7l.8 11.1A1.9 1.9 0 0 0 9.2 20h5.6a1.9 1.9 0 0 0 1.9-1.9L17.5 7' }),
        h('path', { d: 'M10 11v5M14 11v5' }))
    }

    function IconEyeOff({ size = 16 }) {
      return h(Svg, { size, strokeWidth: 1.5 },
        h('path', { d: 'M4 4l16 16' }),
        h('path', { d: 'M10.6 6.3A9.8 9.8 0 0 1 12 6.2c4.6 0 8 4 9 5.8a10.6 10.6 0 0 1-2.2 2.8' }),
        h('path', { d: 'M6.3 8.2A11.6 11.6 0 0 0 3 12c1 1.8 4.4 5.8 9 5.8a9.6 9.6 0 0 0 3.2-.6' }),
        h('path', { d: 'M9.9 9.9a3 3 0 0 0 4.2 4.2' }))
    }

    function IconEye({ size = 15 }) {
      return h(Svg, { size, strokeWidth: 1.5 },
        h('path', { d: 'M3 12c1-1.8 4.4-5.8 9-5.8S20 10.2 21 12c-1 1.8-4.4 5.8-9 5.8S4 13.8 3 12Z' }),
        h('circle', { cx: 12, cy: 12, r: 2.8 }))
    }

    function IconFolder({ size = 13 }) {
      return h(Svg, { size, strokeWidth: 1.5 },
        h('path', { d: 'M3.5 7.5h6l1.7 2h9.3v8.2a1.8 1.8 0 0 1-1.8 1.8H5.3a1.8 1.8 0 0 1-1.8-1.8V7.5Z' }),
        h('path', { d: 'M3.5 9.5v-2a1 1 0 0 1 1-1h4l1.5 1.8' }))
    }

    function IconClock({ size = 13 }) {
      return h(Svg, { size, strokeWidth: 1.5 },
        h('circle', { cx: 12, cy: 12, r: 8.2 }),
        h('path', { d: 'M12 7.8V12l2.8 1.7' }))
    }

    function IconChevronRight({ size = 16 }) {
      return h(Svg, { size, strokeWidth: 1.6 }, h('path', { d: 'm9.5 6.5 5 5.5-5 5.5' }))
    }

    function IconChevronDown({ size = 13 }) {
      return h(Svg, { size, strokeWidth: 1.6 }, h('path', { d: 'm6.5 9.5 5.5 5 5.5-5' }))
    }

    function IconArrowUp({ size = 14 }) {
      return h(Svg, { size, strokeWidth: 1.6 }, h('path', { d: 'M12 18V6' }), h('path', { d: 'm7.5 10.5 4.5-4.5 4.5 4.5' }))
    }

    function IconArrowDown({ size = 14 }) {
      return h(Svg, { size, strokeWidth: 1.6 }, h('path', { d: 'M12 6v12' }), h('path', { d: 'm7.5 13.5 4.5 4.5 4.5-4.5' }))
    }

    function IconX({ size = 14 }) {
      return h(Svg, { size, strokeWidth: 1.6 }, h('path', { d: 'm7 7 10 10' }), h('path', { d: 'M17 7 7 17' }))
    }

    function IconCheck({ size = 14 }) {
      return h(Svg, { size, strokeWidth: 1.8 }, h('path', { d: 'm5.5 12.5 4 4 9-9' }))
    }

    function IconRefresh({ size = 14 }) {
      return h(Svg, { size, strokeWidth: 1.6 },
        h('path', { d: 'M19 12a7 7 0 1 1-2.1-5' }),
        h('path', { d: 'M19 4.5V10h-5.5' }))
    }

    function IconSort({ size = 13 }) {
      return h(Svg, { size, strokeWidth: 1.6 },
        h('path', { d: 'M4 7h16' }),
        h('path', { d: 'M7 12h10' }),
        h('path', { d: 'M10 17h4' }))
    }

    function PanelIcon(props) {
      const size = props?.size || 18
      return h(Svg, { size, strokeWidth: 1.5 },
        h('path', { d: 'M4.5 6.2A2.2 2.2 0 0 1 6.7 4h10.6a2.2 2.2 0 0 1 2.2 2.2v7.6a2.2 2.2 0 0 1-2.2 2.2h-5.5L7 20v-4H6.7a2.2 2.2 0 0 1-2.2-2.2Z' }),
        h('path', { d: 'M8.2 9h7.6M8.2 12h4.6' }))
    }

    function keyOf(sessionId, messageId) {
      return `${sessionId}\u0000${messageId}`
    }

    function baseName(path) {
      if (typeof path !== 'string') return undefined
      const parts = path.split(/[\\/]+/).filter(Boolean)
      return parts.length === 0 ? undefined : parts[parts.length - 1]
    }

    const stampFormatters = new Map()
    function formatterFor(locale) {
      const key = locale || 'default'
      let formatter = stampFormatters.get(key)
      if (formatter !== undefined) return formatter
      const tag = locale === 'zh' ? 'zh-CN' : locale === 'en' ? 'en-US' : undefined
      try {
        formatter = new Intl.DateTimeFormat(tag, { dateStyle: 'medium', timeStyle: 'short' })
      } catch {
        formatter = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })
      }
      stampFormatters.set(key, formatter)
      return formatter
    }

    function formatStamp(ms, locale) {
      if (!Number.isFinite(ms)) return ''
      try { return formatterFor(locale).format(new Date(ms)) } catch { return new Date(ms).toLocaleString() }
    }

    function readPref(key, fallback) {
      try {
        const value = window.localStorage.getItem(key)
        return value === null || value === '' ? fallback : value
      } catch { return fallback }
    }

    function writePref(key, value) {
      try { window.localStorage.setItem(key, value) } catch { /* storage is optional */ }
    }

    function normalizeRecord(input) {
      if (input === null || typeof input !== 'object') return null
      const { sessionId, messageId } = input
      if (typeof sessionId !== 'string' || sessionId === '') return null
      if (typeof messageId !== 'string' || messageId === '') return null
      const turn = Number.isSafeInteger(input.turn) && input.turn >= -1 ? input.turn : -1
      const savedAt = Number.isFinite(input.savedAt) ? input.savedAt : Date.now()
      return {
        sessionId,
        messageId,
        turn,
        savedAt,
        messageAt: Number.isFinite(input.messageAt) ? input.messageAt : undefined,
        updatedAt: Number.isFinite(input.updatedAt) ? input.updatedAt : undefined,
        title: typeof input.title === 'string' && input.title !== '' ? input.title : undefined,
        project: typeof input.project === 'string' && input.project !== '' ? input.project : undefined,
        cwd: typeof input.cwd === 'string' && input.cwd !== '' ? input.cwd : undefined,
        snippet: typeof input.snippet === 'string' && input.snippet !== '' ? input.snippet : undefined,
      }
    }

    function normalizeHiddenRecord(input) {
      if (input === null || typeof input !== 'object') return null
      const { sessionId, messageId } = input
      if (typeof sessionId !== 'string' || sessionId === '') return null
      if (typeof messageId !== 'string' || messageId === '') return null
      return {
        sessionId,
        messageId,
        turn: Number.isSafeInteger(input.turn) && input.turn >= -1 ? input.turn : -1,
        hiddenAt: Number.isFinite(input.hiddenAt) ? input.hiddenAt : Date.now(),
        nodeKey: typeof input.nodeKey === 'string' && input.nodeKey !== '' ? input.nodeKey : undefined,
        title: typeof input.title === 'string' && input.title !== '' ? input.title : undefined,
        project: typeof input.project === 'string' && input.project !== '' ? input.project : undefined,
      }
    }

    function createStore() {
      let snapshot = { phase: 'idle', items: [], hidden: [], error: null, refreshing: false }
      let favoriteKeys = new Set()
      let hiddenKeys = new Set()
      let listeners = new Set()
      let keyListeners = new Map()
      let inflight = null
      let mutation = 0
      let disposed = false

      function apply(next) {
        snapshot = next
        favoriteKeys = new Set(next.items.map(item => keyOf(item.sessionId, item.messageId)))
        hiddenKeys = new Set(next.hidden.map(item => keyOf(item.sessionId, item.messageId)))
        for (const listener of [...listeners]) {
          try { listener() } catch { /* one subscriber cannot block the rest */ }
        }
        for (const set of keyListeners.values()) {
          for (const listener of [...set]) {
            try { listener() } catch { /* one subscriber cannot block the rest */ }
          }
        }
      }

      async function request(path, options) {
        const controller = typeof AbortController === 'function' ? new AbortController() : null
        const timer = window.setTimeout(() => { try { controller?.abort() } catch { /* already settled */ } }, 12000)
        try {
          const response = await fetch(API + path, {
            cache: 'no-store',
            credentials: 'same-origin',
            ...options,
            ...(controller === null ? {} : { signal: controller.signal }),
          })
          let body = null
          try { body = await response.json() } catch { body = null }
          if (!response.ok || body === null || body.ok !== true) {
            return { ok: false, error: body?.error || `http_${response.status}` }
          }
          return body
        } finally {
          window.clearTimeout(timer)
        }
      }

      async function doLoad() {
        if (disposed) return
        const started = mutation
        const empty = snapshot.items.length === 0 && snapshot.hidden.length === 0
        apply({
          ...snapshot,
          ...(empty ? { phase: 'loading' } : {}),
          refreshing: !empty,
          error: null,
        })
        try {
          const [favoriteResult, hiddenResult] = await Promise.all([
            request('/list'),
            request('/hidden'),
          ])
          if (disposed || mutation !== started) return
          if (favoriteResult.ok !== true || hiddenResult.ok !== true) throw new Error('load')
          const items = Array.isArray(favoriteResult.favorites)
            ? favoriteResult.favorites.map(normalizeRecord).filter(item => item !== null)
            : []
          const hidden = Array.isArray(hiddenResult.hidden)
            ? hiddenResult.hidden.map(normalizeHiddenRecord).filter(item => item !== null)
            : []
          apply({ phase: 'ready', items, hidden, error: null, refreshing: false })
        } catch {
          if (disposed) return
          apply({
            ...snapshot,
            phase: snapshot.items.length > 0 || snapshot.hidden.length > 0 ? 'ready' : 'error',
            error: 'load',
            refreshing: false,
          })
        }
      }

      function startLoad() {
        if (inflight !== null) return inflight
        inflight = doLoad().finally(() => { inflight = null })
        return inflight
      }

      function load() { return startLoad() }
      function refresh() { return startLoad() }

      async function addFavorite(payload) {
        try {
          if (inflight !== null) await inflight.catch(() => {})
          const result = await request('/add', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(payload),
          })
          if (!result.ok) return result
          const record = normalizeRecord(result.favorite)
          if (record === null) return { ok: false, error: 'favorite_invalid' }
          if (disposed) return { ok: false, error: 'closed' }
          mutation += 1
          const key = keyOf(record.sessionId, record.messageId)
          const items = [record, ...snapshot.items.filter(item => keyOf(item.sessionId, item.messageId) !== key)]
          apply({ ...snapshot, phase: 'ready', items, error: null, refreshing: false })
          return { ok: true }
        } catch {
          return { ok: false, error: 'network' }
        }
      }

      async function removeFavorite(sessionId, messageId) {
        try {
          if (inflight !== null) await inflight.catch(() => {})
          const result = await request('/remove', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ sessionId, messageId }),
          })
          if (!result.ok) return result
          if (disposed) return { ok: false, error: 'closed' }
          mutation += 1
          const key = keyOf(sessionId, messageId)
          apply({
            ...snapshot,
            items: snapshot.items.filter(item => keyOf(item.sessionId, item.messageId) !== key),
          })
          return { ok: true }
        } catch {
          return { ok: false, error: 'network' }
        }
      }

      async function addHidden(payload) {
        try {
          if (inflight !== null) await inflight.catch(() => {})
          const result = await request('/hidden/add', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(payload),
          })
          if (!result.ok) return result
          const record = normalizeHiddenRecord(result.hidden)
          if (record === null) return { ok: false, error: 'hidden_invalid' }
          if (disposed) return { ok: false, error: 'closed' }
          mutation += 1
          const key = keyOf(record.sessionId, record.messageId)
          const hidden = [record, ...snapshot.hidden.filter(item => keyOf(item.sessionId, item.messageId) !== key)]
          apply({ ...snapshot, phase: 'ready', hidden, error: null, refreshing: false })
          return { ok: true }
        } catch {
          return { ok: false, error: 'network' }
        }
      }

      async function removeHidden(sessionId, messageId) {
        try {
          if (inflight !== null) await inflight.catch(() => {})
          const result = await request('/hidden/remove', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ sessionId, messageId }),
          })
          if (!result.ok) return result
          if (disposed) return { ok: false, error: 'closed' }
          mutation += 1
          const key = keyOf(sessionId, messageId)
          apply({
            ...snapshot,
            hidden: snapshot.hidden.filter(item => keyOf(item.sessionId, item.messageId) !== key),
          })
          return { ok: true }
        } catch {
          return { ok: false, error: 'network' }
        }
      }

      async function deleteSession(sessionId) {
        try {
          const result = await request('/delete-session', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ sessionId }),
          })
          return result
        } catch {
          return { ok: false, error: 'network' }
        }
      }

      function subscribe(listener) {
        listeners.add(listener)
        return () => { listeners.delete(listener) }
      }

      function subscribeKey(sessionId, messageId, listener) {
        const key = keyOf(sessionId, messageId)
        let set = keyListeners.get(key)
        if (set === undefined) {
          set = new Set()
          keyListeners.set(key, set)
        }
        set.add(listener)
        return () => {
          set.delete(listener)
          if (set.size === 0) keyListeners.delete(key)
        }
      }

      function getSnapshot() { return snapshot }
      function isFavorite(sessionId, messageId) { return favoriteKeys.has(keyOf(sessionId, messageId)) }
      function isHidden(sessionId, messageId) { return hiddenKeys.has(keyOf(sessionId, messageId)) }

      function close() {
        disposed = true
        listeners.clear()
        keyListeners.clear()
      }

      return {
        load, refresh, addFavorite, removeFavorite, addHidden, removeHidden, deleteSession,
        subscribe, subscribeKey, getSnapshot, isFavorite, isHidden, close,
      }
    }

    function readSessionMeta(ctx, sessionId) {
      const meta = {}
      try {
        const list = ctx.sessions.list.getSnapshot()
        const summary = list?.byId?.[sessionId]
        if (summary !== undefined && summary !== null) {
          if (typeof summary.displayTitle === 'string' && summary.displayTitle !== '') meta.title = summary.displayTitle
          else if (typeof summary.title === 'string' && summary.title !== '') meta.title = summary.title
          if (Number.isFinite(summary.updatedAt)) meta.updatedAt = summary.updatedAt
          if (typeof summary.cwd === 'string' && summary.cwd !== '') meta.cwd = summary.cwd
        }
      } catch { /* session list may still be loading */ }
      try {
        const snapshot = ctx.workspaces.list.getSnapshot()
        const workspace = snapshot?.items?.find(item =>
          Array.isArray(item.sessionIds) && item.sessionIds.includes(sessionId))
        if (workspace !== undefined && typeof workspace.title === 'string') meta.project = workspace.title
      } catch { /* workspace list may still be loading */ }
      if (meta.project === undefined) meta.project = baseName(meta.cwd)
      return meta
    }

    function replyNodeOf(snapshot, messageId) {
      if (snapshot === null || snapshot === undefined) return null
      const store = snapshot.nodes
      if (store === null || store === undefined || typeof store.values !== 'function') return null
      for (const node of store.values()) {
        if (node?.kind === 'assistant-step' && node.data?.finalNode?.messageId === messageId) return node
        if (node?.kind === 'turn-tail' && node.data?.closing?.finalNode?.messageId === messageId) return node
      }
      return null
    }

    function replyTextOf(snapshot, messageId) {
      const node = replyNodeOf(snapshot, messageId)
      if (node === null) return ''
      const blocks = node.kind === 'turn-tail'
        ? node.data?.closing?.blocks
        : node.data?.blocks
      if (!Array.isArray(blocks)) return ''
      return blocks
        .filter(block => block && block.kind === 'text' && typeof block.text === 'string')
        .map(block => block.text.trim())
        .filter(Boolean)
        .join('\n\n')
        .trim()
    }

    function replyTurnOf(snapshot, messageId) {
      const node = replyNodeOf(snapshot, messageId)
      if (node === null) return -1
      if (Number.isSafeInteger(node.data?.turn) && node.data.turn >= 0) return node.data.turn
      const location = node.location
      if (location?.kind === 'turn' || location?.kind === 'step') return location.turn.turn
      return -1
    }

    function escapeSelector(value) {
      if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') return CSS.escape(value)
      return String(value).replace(/["\\]/g, '\\$&')
    }

    function flows() {
      return [...document.querySelectorAll('[data-chat-flow]')]
    }

    function findMainFlow() {
      const candidates = flows()
      return candidates.find(flow =>
        flow.closest('[data-rightbar-col]') === null
        && flow.closest('[data-shell-overlay]') === null
        && flow.closest('[data-global-panel]') === null)
        ?? candidates[0]
        ?? null
    }

    function markHidden(sessionId, messageId, turn, nodeKey, hide, owningFlow) {
      const toggle = (element) => {
        if (element === null || element === undefined) return
        if (hide) element.setAttribute('data-bc-hidden', '')
        else element.removeAttribute('data-bc-hidden')
      }
      const scope = owningFlow ?? findMainFlow()
      const scopeFlows = scope === null ? flows() : [scope]
      for (const flow of scopeFlows) {
        if (typeof nodeKey === 'string' && nodeKey !== '') {
          toggle(flow.querySelector(`[data-chat-node-key="${escapeSelector(nodeKey)}"]`))
        }
        if (Number.isSafeInteger(turn) && turn >= 0) {
          toggle(flow.querySelector(`[data-chat-flow-kind="turn-tail"][data-chat-turn="${turn}"]`))
        }
      }
    }

    function revealRow(row) {
      if (row === null || row === undefined) return
      const reduce = typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      try {
        row.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' })
      } catch {
        try { row.scrollIntoView() } catch { /* detached row */ }
      }
      try {
        row.animate([
          { boxShadow: '0 0 0 0 transparent' },
          { boxShadow: '0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary) 55%, transparent)' },
          { boxShadow: '0 0 0 0 transparent' },
        ], { duration: 1800, easing: 'ease-out' })
      } catch { /* Web Animations is optional */ }
    }

    let jumpGeneration = 0

    function jumpToTurn(clientCtx, sessionId, turn, previousFlow) {
      if (!Number.isSafeInteger(turn) || turn < 0) return
      const generation = ++jumpGeneration
      const startedAt = Date.now()
      let waited = 0
      const waitForFlow = () => {
        if (generation !== jumpGeneration) return
        let bound = false
        try { bound = clientCtx.sessions.binding(sessionId) !== undefined } catch { bound = false }
        const flow = findMainFlow()
        const changed = previousFlow === null || flow !== previousFlow || Date.now() - startedAt > 1500
        if (flow !== null && bound && changed) {
          window.setTimeout(() => {
            if (generation === jumpGeneration) scrollToTurn(flow, turn, generation)
          }, 160)
          return
        }
        if (waited >= 90) return
        waited += 1
        window.setTimeout(waitForFlow, 60)
      }
      window.setTimeout(waitForFlow, 40)
    }

    function scrollToTurn(initialFlow, turn, generation) {
      let attempts = 0
      let idle = 0
      const step = () => {
        if (generation !== jumpGeneration) return
        const flow = findMainFlow() ?? initialFlow
        if (flow === null) return
        const tail = flow.querySelector(`[data-chat-flow-kind="turn-tail"][data-chat-turn="${turn}"]`)
        const replies = [...flow.querySelectorAll(
          `[data-chat-flow-kind="assistant-step"][data-chat-turn="${turn}"]`,
        )].filter(element => element.getClientRects().length > 0)
        const target = replies.at(-1) ?? tail
          ?? flow.querySelector(`[data-chat-turn="${turn}"]`)
        if (target !== null) {
          revealRow(target)
          return
        }
        const button = flow.parentElement?.querySelector('[data-chat-history] button')
        if (button === null || button === undefined) {
          idle += 1
          if (idle >= 12) return
        } else {
          idle = 0
          const history = button.closest('[data-chat-history]')
          const status = history?.getAttribute('data-chat-history')
          if (button.disabled && status === 'idle') return
          if (!button.disabled && status !== 'loading' && status !== 'pendingConsumption') {
            try { button.click() } catch { /* the control can disappear while paging */ }
          }
        }
        if (attempts >= 80) return
        attempts += 1
        window.setTimeout(step, 260)
      }
      step()
    }

    function MessageActions(props) {
      const t = props.t || translate
      const { messageId, sessionId, clientCtx, inputActions } = props
      const [pending, setPending] = React.useState(null)
      const [failed, setFailed] = React.useState(null)
      const [favorite, setFavorite] = React.useState(() => store.isFavorite(sessionId, messageId))
      const [hidden, setHidden] = React.useState(() => store.isHidden(sessionId, messageId))
      const chatRef = React.useRef(null)
      const anchorRef = React.useRef(null)
      const failureTimer = React.useRef(null)
      const appliedHidden = React.useRef(null)
      props.useChat((snapshot) => {
        chatRef.current = snapshot
        return 0
      })

      const sync = React.useCallback(() => {
        setFavorite(store.isFavorite(sessionId, messageId))
        const nextHidden = store.isHidden(sessionId, messageId)
        setHidden(nextHidden)
        if (appliedHidden.current === nextHidden) return
        appliedHidden.current = nextHidden
        const node = replyNodeOf(chatRef.current, messageId)
        const owningFlow = anchorRef.current?.closest?.('[data-chat-flow]') ?? null
        markHidden(
          sessionId,
          messageId,
          replyTurnOf(chatRef.current, messageId),
          node?.key,
          nextHidden,
          owningFlow,
        )
      }, [messageId, sessionId])

      React.useEffect(() => {
        sync()
        return store.subscribeKey(sessionId, messageId, sync)
      }, [messageId, sessionId, sync])

      React.useEffect(() => () => {
        if (failureTimer.current !== null) window.clearTimeout(failureTimer.current)
      }, [])

      const fail = React.useCallback((kind) => {
        setFailed(kind)
        if (failureTimer.current !== null) window.clearTimeout(failureTimer.current)
        failureTimer.current = window.setTimeout(() => setFailed(null), 5000)
      }, [])

      const toggleFavorite = React.useCallback(async () => {
        if (pending !== null) return
        setPending('favorite')
        setFailed(null)
        try {
          if (store.isFavorite(sessionId, messageId)) {
            const result = await store.removeFavorite(sessionId, messageId)
            if (!result.ok) fail('favorite')
            return
          }
          const turn = replyTurnOf(chatRef.current, messageId)
          const meta = clientCtx === undefined ? {} : readSessionMeta(clientCtx, sessionId)
          const result = await store.addFavorite({
            sessionId,
            messageId,
            turn,
            savedAt: Date.now(),
            ...meta,
          })
          if (!result.ok) fail('favorite')
        } catch {
          fail('favorite')
        } finally {
          setPending(null)
        }
      }, [clientCtx, fail, messageId, pending, sessionId])

      const quote = React.useCallback(() => {
        if (pending !== null) return
        if (typeof inputActions?.insertQuote !== 'function') {
          fail('quote')
          return
        }
        const text = replyTextOf(chatRef.current, messageId)
        if (text === '') {
          fail('quote')
          return
        }
        const meta = clientCtx === undefined ? {} : readSessionMeta(clientCtx, sessionId)
        const summary = {
          label: t('quote.label'),
          title: meta.title || t('row.untitled'),
          detail: Number.isFinite(meta.updatedAt) ? formatStamp(meta.updatedAt, getLocale()) : '',
          body: text,
        }
        let inserted = false
        try { inserted = inputActions.insertQuote(text, summary) } catch { inserted = false }
        if (!inserted) {
          fail('quote')
          return
        }
        toast.show(t('action.quoteDone'))
      }, [clientCtx, fail, inputActions, messageId, pending, sessionId, t])

      const hide = React.useCallback(async () => {
        if (pending !== null) return
        setPending('hide')
        setFailed(null)
        try {
          const node = replyNodeOf(chatRef.current, messageId)
          const turn = replyTurnOf(chatRef.current, messageId)
          const meta = clientCtx === undefined ? {} : readSessionMeta(clientCtx, sessionId)
          const result = await store.addHidden({
            sessionId,
            messageId,
            turn,
            hiddenAt: Date.now(),
            ...(node?.key === undefined ? {} : { nodeKey: node.key }),
            title: meta.title,
            project: meta.project,
          })
          if (!result.ok) {
            fail('hide')
            return
          }
          toast.show(t('toast.hide'), {
            actionLabel: t('toast.undo'),
            onAction: async () => {
              const undone = await store.removeHidden(sessionId, messageId)
              if (!undone.ok) toast.show(t('action.hideFailed'))
            },
          })
        } catch {
          fail('hide')
        } finally {
          setPending(null)
        }
      }, [clientCtx, fail, messageId, pending, sessionId, t])

      const favoriteLabel = failed === 'favorite'
        ? t('action.failed')
        : pending === 'favorite'
          ? t('action.saving')
          : favorite
            ? t('action.saved')
            : t('action.save')
      const quoteLabel = failed === 'quote' ? t('action.quoteFailed') : t('action.quote')
      const hideLabel = failed === 'hide'
        ? t('action.hideFailed')
        : pending === 'hide'
          ? t('action.hiding')
          : t('action.hide')

      return h(React.Fragment, null,
        h('button', {
          type: 'button',
          ref: anchorRef,
          className: 'dshsf-action',
          'aria-label': favoriteLabel,
          'aria-pressed': favorite,
          title: favoriteLabel,
          'data-active': favorite ? '' : undefined,
          'data-pending': pending === 'favorite' ? '' : undefined,
          'data-failed': failed === 'favorite' ? '' : undefined,
          'data-dsh-better-action': 'favorite',
          disabled: pending !== null,
          onClick: toggleFavorite,
        }, h(IconBookmark, { size: 17, filled: favorite })),
        h('button', {
          type: 'button',
          className: 'dshsf-action',
          'aria-label': quoteLabel,
          title: quoteLabel,
          'data-failed': failed === 'quote' ? '' : undefined,
          'data-dsh-better-action': 'quote',
          disabled: pending !== null,
          onClick: quote,
        }, h(IconQuote, { size: 16 })),
        h('button', {
          type: 'button',
          className: 'dshsf-action',
          'aria-label': hideLabel,
          title: hideLabel,
          'data-active': hidden ? '' : undefined,
          'data-pending': pending === 'hide' ? '' : undefined,
          'data-failed': failed === 'hide' ? '' : undefined,
          'data-dsh-better-action': 'hide',
          disabled: pending !== null,
          onClick: hide,
        }, h(IconEyeOff, { size: 17 })),
        failed === null ? null : h('span', { className: 'dshsf-sr-only', role: 'status' }, t('action.failed')))
    }

    function SortMenu({ value, onChange, t }) {
      const [open, setOpen] = React.useState(false)
      const rootRef = React.useRef(null)
      const triggerRef = React.useRef(null)
      React.useEffect(() => {
        if (!open) return undefined
        const onPointer = (event) => {
          if (rootRef.current !== null && !rootRef.current.contains(event.target)) setOpen(false)
        }
        const onKey = (event) => {
          if (event.key !== 'Escape') return
          setOpen(false)
          triggerRef.current?.focus()
        }
        document.addEventListener('pointerdown', onPointer, true)
        document.addEventListener('keydown', onKey)
        return () => {
          document.removeEventListener('pointerdown', onPointer, true)
          document.removeEventListener('keydown', onKey)
        }
      }, [open])
      return h('div', { className: 'dshsf-sort', ref: rootRef },
        h('button', {
          type: 'button',
          ref: triggerRef,
          className: 'dshsf-toolBtn',
          'aria-expanded': open,
          onClick: () => { setOpen(current => !current) },
        },
        h(IconSort, { size: 12 }),
        h('span', null, `${t('sort.label')} · ${t(`sort.${value}`)}`),
        h(IconChevronDown, { size: 12 })),
        open ? h('div', { className: 'dshsf-menu', role: 'group', 'aria-label': t('sort.label') },
          SORT_KEYS.map(option => h('button', {
            key: option,
            type: 'button',
            'aria-pressed': option === value,
            className: 'dshsf-menuItem',
            'data-active': option === value ? '' : undefined,
            onClick: () => {
              onChange(option)
              setOpen(false)
              triggerRef.current?.focus()
            },
          },
          h('span', null, t(`sort.${option}`)),
          option === value ? h(IconCheck, { size: 14 }) : null))) : null)
    }

    function Notice({ text, onDismiss, actionLabel, onAction, role = 'alert', t }) {
      return h('div', { className: 'dshsf-notice', role },
        h('span', { className: 'dshsf-noticeText' }, text),
        h('span', { className: 'dshsf-noticeActions' },
          actionLabel === undefined || onAction === undefined ? null : h('button', {
            type: 'button',
            className: 'dshsf-noticeAction',
            onClick: onAction,
          }, actionLabel),
          onDismiss === undefined ? null : h('button', {
            type: 'button',
            className: 'dshsf-noticeDismiss',
            'aria-label': t('notice.dismiss'),
            title: t('notice.dismiss'),
            onClick: onDismiss,
          }, h(IconX, { size: 13 }))))
    }

    function Skeleton({ t }) {
      return h('div', { className: 'dshsf-skeleton', role: 'status', 'aria-label': t('page.loading') },
        [0, 1, 2].map(index => h('div', { className: 'dshsf-skeletonRow', key: index },
          h('div', { className: 'dshsf-skelGlyph' }),
          h('div', { className: 'dshsf-skelBody' },
            h('div', { className: 'dshsf-skelLine' }),
            h('div', { className: 'dshsf-skelLine' }),
            h('div', { className: 'dshsf-skelLine' })))))
    }

    function PanelPage(props) {
      const t = props.t || translate
      const { clientCtx } = props
      const [list, setList] = React.useState(() => store.getSnapshot())
      React.useEffect(() => {
        const sync = () => setList(store.getSnapshot())
        sync()
        return store.subscribe(sync)
      }, [])
      const sessions = props.useSessions(state => state.byId) || {}
      const sessionPhase = props.useSessions(state => state.phase)
      const workspaces = props.useWorkspaces(state => state.items) || []
      const archivedIds = props.useWorkspaces(state => state.archivedSessionIds) || []
      const [tab, setTab] = React.useState('favorites')
      const [sortKey, setSortKey] = React.useState(() => {
        const saved = readPref(SORT_PREF, 'savedAt')
        return SORT_KEYS.includes(saved) ? saved : 'savedAt'
      })
      const [direction, setDirection] = React.useState(() => readPref(DIR_PREF, 'desc') === 'asc' ? 'asc' : 'desc')
      const [jumping, setJumping] = React.useState(null)
      const [removing, setRemoving] = React.useState(null)
      const [restoring, setRestoring] = React.useState(null)
      const [notice, setNotice] = React.useState(null)
      const headingRef = React.useRef(null)
      const locale = getLocale()

      React.useEffect(() => { void store.refresh() }, [])

      const workspaceBySession = React.useMemo(() => {
        const map = new Map()
        for (const workspace of workspaces) {
          for (const sessionId of workspace.sessionIds || []) map.set(sessionId, workspace)
        }
        return map
      }, [workspaces])

      const archivedSet = React.useMemo(() => new Set(archivedIds), [archivedIds])

      const resolve = React.useCallback((item) => {
        const session = sessions[item.sessionId]
        const workspace = workspaceBySession.get(item.sessionId)
        const title = session?.displayTitle || session?.title || item.title || t('row.untitled')
        const project = workspace?.title || baseName(session?.cwd) || item.project || t('row.unknownProject')
        const time = Number.isFinite(item.messageAt)
          ? item.messageAt
          : Number.isFinite(session?.updatedAt)
            ? session.updatedAt
            : Number.isFinite(item.updatedAt)
              ? item.updatedAt
              : (item.savedAt || item.hiddenAt || 0)
        return {
          ...item,
          key: keyOf(item.sessionId, item.messageId),
          title,
          project,
          time,
          archived: archivedSet.has(item.sessionId),
          missing: sessionPhase === 'ready' && session === undefined,
        }
      }, [sessions, sessionPhase, workspaceBySession, archivedSet, t])

      const rows = React.useMemo(() => {
        const resolved = list.items.map(resolve)
        const factor = direction === 'asc' ? 1 : -1
        const valueOf = (row) => {
          switch (sortKey) {
            case 'conversationAt': return row.time
            case 'project': return row.project
            case 'title': return row.title
            default: return row.savedAt
          }
        }
        const collatorLocale = locale === 'zh' ? 'zh' : locale === 'en' ? 'en' : undefined
        resolved.sort((left, right) => {
          const leftValue = valueOf(left)
          const rightValue = valueOf(right)
          let compared
          if (typeof leftValue === 'string' || typeof rightValue === 'string') {
            compared = String(leftValue).localeCompare(String(rightValue), collatorLocale)
          } else {
            compared = (leftValue || 0) - (rightValue || 0)
          }
          if (compared === 0) compared = left.savedAt - right.savedAt
          return compared * factor
        })
        return resolved
      }, [list.items, resolve, sortKey, direction, locale])

      const hiddenRows = React.useMemo(() => list.hidden.map(resolve)
        .sort((left, right) => right.hiddenAt - left.hiddenAt), [list.hidden, resolve])

      const changeSort = (next) => {
        setSortKey(next)
        writePref(SORT_PREF, next)
      }
      const toggleDirection = () => {
        const next = direction === 'asc' ? 'desc' : 'asc'
        setDirection(next)
        writePref(DIR_PREF, next)
      }
      const removeFavorite = async (row) => {
        if (removing !== null) return
        setRemoving(row.key)
        setNotice(null)
        const result = await store.removeFavorite(row.sessionId, row.messageId)
        setRemoving(null)
        if (!result.ok) {
          setNotice(t('row.removeFailed'))
          return
        }
        toast.show(t('row.removed', { title: row.title }), {
          actionLabel: t('row.undo'),
          onAction: async () => {
            const undone = await store.addFavorite({
              sessionId: row.sessionId,
              messageId: row.messageId,
              turn: row.turn,
              savedAt: row.savedAt,
              title: row.title,
              project: row.project,
              ...(row.cwd === undefined ? {} : { cwd: row.cwd }),
            })
            if (!undone.ok) toast.show(t('row.undoFailed'))
          },
        })
        window.setTimeout(() => { headingRef.current?.focus?.() }, 0)
      }
      const restoreHidden = async (row) => {
        if (restoring !== null) return
        setRestoring(row.key)
        setNotice(null)
        const result = await store.removeHidden(row.sessionId, row.messageId)
        setRestoring(null)
        if (!result.ok) {
          setNotice(t('hidden.restoreFailed'))
          return
        }
        toast.show(t('hidden.restored', { title: row.title }))
      }
      const open = (row) => {
        if (jumping !== null) return
        if (clientCtx === undefined) {
          setNotice(t('row.jumpFailed'))
          return
        }
        setNotice(null)
        setJumping(row.key)
        const previousFlow = findMainFlow()
        try {
          clientCtx.uiWorkspace.openSession(row.sessionId)
        } catch {
          setJumping(null)
          setNotice(t('row.jumpFailed'))
          return
        }
        jumpToTurn(clientCtx, row.sessionId, row.turn, previousFlow)
      }

      const favoritesEmpty = rows.length === 0 && list.hidden.length === 0
      const showSkeleton = (list.phase === 'idle' || list.phase === 'loading') && favoritesEmpty
      const showError = list.phase === 'error' && favoritesEmpty
      const showEmpty = !showSkeleton && !showError && rows.length === 0 && tab === 'favorites'
      const total = tab === 'favorites' ? rows.length : hiddenRows.length

      return h('div', { className: 'dshsf-root', 'data-dsh-better-conversations': '' },
        h('div', { className: 'dshsf-scroll' },
          h('div', { className: 'dshsf-content' },
            h('div', { className: 'dshsf-header' },
              h('div', { className: 'dshsf-titleRow' },
                h('h1', { className: 'dshsf-title', ref: headingRef, tabIndex: -1 }, t('page.title')),
                list.phase === 'ready' || total > 0
                  ? h('span', { className: 'dshsf-count' }, tab === 'favorites'
                    ? t('page.count', { count: rows.length })
                    : t('hidden.count', { count: hiddenRows.length }))
                  : null)),
            h('p', { className: 'dshsf-subtitle' }, t('page.subtitle')),
            h('div', { className: 'dshsf-tabs', role: 'tablist' },
              h('button', {
                type: 'button',
                role: 'tab',
                className: 'dshsf-tab',
                'aria-selected': tab === 'favorites',
                onClick: () => { setTab('favorites') },
              }, t('tabs.favorites')),
              h('button', {
                type: 'button',
                role: 'tab',
                className: 'dshsf-tab',
                'aria-selected': tab === 'hidden',
                onClick: () => { setTab('hidden') },
              }, t('tabs.hidden'))),
            notice === null ? null : h(Notice, {
              text: notice,
              onDismiss: () => { setNotice(null) },
              t,
            }),
            list.error !== null && !favoritesEmpty ? h(Notice, {
              text: t('page.stale'),
              t,
            }) : null,
            tab === 'favorites' ? h(React.Fragment, null,
              h('div', { className: 'dshsf-toolbar' },
                h('span', { className: 'dshsf-toolbarLabel' }, t(`sort.${sortKey}`)),
                h('div', { className: 'dshsf-tools' },
                  h(SortMenu, { value: sortKey, onChange: changeSort, t }),
                  h('button', {
                    type: 'button',
                    className: 'dshsf-toolBtn dshsf-iconBtn',
                    'aria-label': direction === 'asc' ? t('sort.switchDesc') : t('sort.switchAsc'),
                    title: direction === 'asc' ? t('sort.switchDesc') : t('sort.switchAsc'),
                    onClick: toggleDirection,
                  }, direction === 'asc' ? h(IconArrowUp) : h(IconArrowDown)),
                  h('button', {
                    type: 'button',
                    className: 'dshsf-toolBtn dshsf-iconBtn',
                    'aria-label': list.refreshing ? t('refreshing') : t('refresh'),
                    title: list.refreshing ? t('refreshing') : t('refresh'),
                    disabled: list.refreshing,
                    onClick: () => { void store.refresh() },
                  }, h('span', { className: list.refreshing ? 'dshsf-spin' : undefined }, h(IconRefresh))))),
              showSkeleton ? h(Skeleton, { t }) : null,
              showError ? h('div', { className: 'dshsf-empty', role: 'alert' },
                h('div', { className: 'dshsf-emptyGlyph' }, h(IconBookmark, { size: 28 })),
                h('h2', { className: 'dshsf-emptyTitle' }, t('page.errorTitle')),
                h('p', { className: 'dshsf-emptyBody' }, t('page.errorBody')),
                h('button', {
                  type: 'button',
                  className: 'dshsf-retry',
                  onClick: () => { void store.load() },
                }, h(IconRefresh, { size: 13 }), t('page.retry'))) : null,
              showEmpty ? h('div', { className: 'dshsf-empty' },
                h('div', { className: 'dshsf-emptyGlyph' }, h(IconBookmark, { size: 28 })),
                h('h2', { className: 'dshsf-emptyTitle' }, t('page.emptyTitle')),
                h('p', { className: 'dshsf-emptyBody' }, t('page.emptyBody')),
                h('button', {
                  type: 'button',
                  className: 'dshsf-primaryBtn',
                  onClick: () => { clientCtx?.layout?.selectPanel?.(null) },
                }, t('page.emptyAction'))) : null,
              !showSkeleton && !showError && rows.length > 0 ? h('ul', { className: 'dshsf-list' },
                rows.map(row => h('li', {
                  key: row.key,
                  className: 'dshsf-row',
                  'data-dsh-better-row': row.sessionId,
                },
                h('button', {
                  type: 'button',
                  className: 'dshsf-rowMain',
                  disabled: jumping !== null,
                  onClick: () => { open(row) },
                },
                h('span', { className: 'dshsf-glyph' }, h(IconBookmark, { size: 18, filled: true })),
                h('span', { className: 'dshsf-rowBody' },
                  h('span', { className: 'dshsf-rowTitle' }, row.title),
                  h('span', { className: 'dshsf-rowMeta' },
                    h('span', { className: 'dshsf-metaItem' },
                      h(IconFolder, { size: 12 }),
                      h('span', { className: 'dshsf-metaText' }, row.project)),
                    h('span', { className: 'dshsf-dot' }),
                    h('span', { className: 'dshsf-metaItem' },
                      h(IconClock, { size: 12 }),
                      h('span', { className: 'dshsf-metaText' }, formatStamp(row.time, locale) || t('row.unknownTime'))),
                    row.archived ? h('span', { className: 'dshsf-badge' }, t('row.archived')) : null,
                    row.missing ? h('span', { className: 'dshsf-badge' }, t('row.missingSession')) : null)),
                h('span', { className: 'dshsf-chevron' }, h(IconChevronRight, { size: 15 }))),
                h('button', {
                  type: 'button',
                  className: 'dshsf-rowAction',
                  'aria-label': removing === row.key ? t('row.removing') : t('row.remove'),
                  title: removing === row.key ? t('row.removing') : t('row.remove'),
                  disabled: removing !== null,
                  onClick: () => { void removeFavorite(row) },
                }, removing === row.key
                  ? h('span', { className: 'dshsf-spin' }, h(IconRefresh, { size: 14 }))
                  : h(IconX, { size: 14 }))))) : null) : null,
            tab === 'hidden' ? h(React.Fragment, null,
              h('p', { className: 'dshsf-note' }, t('hidden.note')),
              h('div', { className: 'dshsf-toolbar' },
                h('span', { className: 'dshsf-toolbarLabel' }, t('hidden.eyebrow')),
                h('div', { className: 'dshsf-tools' },
                  h('button', {
                    type: 'button',
                    className: 'dshsf-toolBtn dshsf-iconBtn',
                    'aria-label': list.refreshing ? t('refreshing') : t('refresh'),
                    title: list.refreshing ? t('refreshing') : t('refresh'),
                    disabled: list.refreshing,
                    onClick: () => { void store.refresh() },
                  }, h('span', { className: list.refreshing ? 'dshsf-spin' : undefined }, h(IconRefresh))))),
              hiddenRows.length === 0 ? h('div', { className: 'dshsf-empty' },
                h('div', { className: 'dshsf-emptyGlyph' }, h(IconEyeOff, { size: 28 })),
                h('h2', { className: 'dshsf-emptyTitle' }, t('hidden.emptyTitle')),
                h('p', { className: 'dshsf-emptyBody' }, t('hidden.emptyBody'))) : null,
              hiddenRows.length > 0 ? h('ul', { className: 'dshsf-list' },
                hiddenRows.map(row => h('li', {
                  key: row.key,
                  className: 'dshsf-row',
                  'data-dsh-better-hidden-row': row.sessionId,
                },
                h('span', { className: 'dshsf-rowMain', role: 'group' },
                  h('span', { className: 'dshsf-glyph' }, h(IconEyeOff, { size: 18 })),
                  h('span', { className: 'dshsf-rowBody' },
                    h('span', { className: 'dshsf-rowTitle' }, row.title),
                    h('span', { className: 'dshsf-rowMeta' },
                      h('span', { className: 'dshsf-metaItem' },
                        h(IconFolder, { size: 12 }),
                        h('span', { className: 'dshsf-metaText' }, row.project)),
                      h('span', { className: 'dshsf-dot' }),
                      h('span', { className: 'dshsf-metaItem' },
                        h(IconClock, { size: 12 }),
                        h('span', { className: 'dshsf-metaText' },
                          t('hidden.when', { time: formatStamp(row.hiddenAt, locale) })))))),
                h('button', {
                  type: 'button',
                  className: 'dshsf-rowAction',
                  'aria-label': restoring === row.key ? t('hidden.restoring') : t('hidden.restore'),
                  title: restoring === row.key ? t('hidden.restoring') : t('hidden.restore'),
                  disabled: restoring !== null,
                  onClick: () => { void restoreHidden(row) },
                }, restoring === row.key
                  ? h('span', { className: 'dshsf-spin' }, h(IconRefresh, { size: 14 }))
                  : h(IconEye, { size: 15 }))))) : null) : null,
            h('div', { className: 'dshsf-footer' }, t('page.footer')))))
    }

    function SessionDeleteMenuItem(props) {
      const t = props.t || translate
      const menuState = typeof props.useMenuOpenState === 'function'
        ? props.useMenuOpenState()
        : [false, () => {}]
      const setMenuOpen = menuState[1]
      return h('button', {
        type: 'button',
        role: 'menuitem',
        className: 'dshsf-menuRow',
        title: t('menu.deleteHint'),
        onClick: () => {
          setMenuOpen(false)
          dialog.open({ sessionId: props.sessionId, title: props.displayTitle || t('row.untitled') })
        },
      },
      h(IconTrash, { size: 14 }),
      h('span', null, t('menu.delete')))
    }

    function DeleteSessionDialog() {
      const t = translate
      const [state, setState] = React.useState(() => dialog.getSnapshot())
      React.useEffect(() => dialog.subscribe(() => setState(dialog.getSnapshot())), [])
      const [busy, setBusy] = React.useState(false)
      const [failure, setFailure] = React.useState(null)
      if (state === null) return null
      const close = () => {
        if (busy) return
        dialog.close()
        setFailure(null)
      }
      const confirm = async () => {
        if (busy) return
        setBusy(true)
        setFailure(null)
        try {
          const ctx = clientCtxRef.current
          if (ctx === undefined) throw new Error('missing context')
          const result = await store.deleteSession(state.sessionId)
          if (result.ok !== true) {
            const code = result.error
            setFailure(
              code === 'session_running' ? t('dialog.deleteActive')
                : code === 'session_locked' ? t('dialog.deleteLocked')
                  : code === 'session_not_found' ? t('dialog.deleteMissing')
                    : code === 'session_not_deletable' || code === 'session_persistence_unavailable'
                      ? t('dialog.deleteUnsupported')
                      : t('dialog.deleteFailed'),
            )
            return
          }
          try { await ctx.sessions.refresh?.() } catch { /* the next refresh reconciles */ }
          let retained = true
          try {
            const list = ctx.sessions.list.getSnapshot()
            retained = list?.byId?.[state.sessionId] !== undefined
          } catch { retained = true }
          toast.show(t('dialog.deleted', { title: state.title }))
          dialog.close()
          if (retained) {
            window.setTimeout(() => { window.location.reload() }, 650)
          }
        } catch {
          setFailure(t('dialog.deleteFailed'))
        } finally {
          setBusy(false)
        }
      }
      return h('div', {
        className: 'dshsf-modalBackdrop',
        role: 'presentation',
        onPointerDown: (event) => { if (event.target === event.currentTarget) close() },
        onKeyDown: (event) => { if (event.key === 'Escape') close() },
      },
      h('div', {
        className: 'dshsf-modal',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'dshsf-delete-title',
        tabIndex: -1,
        ref: (element) => { if (element !== null && element.dataset.ready !== '1') { element.dataset.ready = '1'; element.focus() } },
      },
      h('h2', { className: 'dshsf-modalTitle', id: 'dshsf-delete-title' }, t('dialog.deleteTitle')),
      h('p', { className: 'dshsf-modalBody' }, t('dialog.deleteBody', { title: state.title })),
      h('p', { className: 'dshsf-modalHint' }, t('dialog.deleteHint')),
      failure === null ? null : h('p', { className: 'dshsf-modalError', role: 'alert' }, failure),
      h('div', { className: 'dshsf-modalActions' },
        h('button', {
          type: 'button',
          className: 'dshsf-secondaryBtn',
          disabled: busy,
          onClick: close,
        }, t('dialog.cancel')),
        h('button', {
          type: 'button',
          className: 'dshsf-dangerBtn',
          disabled: busy,
          onClick: () => { void confirm() },
        }, busy ? t('dialog.deleting') : t('dialog.deleteConfirm')))))
    }

    function ToastLayer() {
      const [state, setState] = React.useState(() => toast.getSnapshot())
      React.useEffect(() => toast.subscribe(() => setState(toast.getSnapshot())), [])
      if (state === null) return null
      return h('div', { className: 'dshsf-toastLayer' },
        h('div', { className: 'dshsf-toast', role: 'status' },
          h('span', { className: 'dshsf-toastText' }, state.text),
          state.actionLabel === undefined || state.onAction === undefined ? null : h('button', {
            type: 'button',
            className: 'dshsf-toastAction',
            onClick: () => {
              const action = state.onAction
              toast.close()
              void action()
            },
          }, state.actionLabel),
          h('button', {
            type: 'button',
            className: 'dshsf-toastClose',
            'aria-label': translate('notice.dismiss'),
            title: translate('notice.dismiss'),
            onClick: () => toast.close(),
          }, h(IconX, { size: 13 }))))
    }

    function createToast() {
      let snapshot = null
      let listeners = new Set()
      let timer = null
      const notify = () => {
        for (const listener of [...listeners]) {
          try { listener() } catch { /* ignore */ }
        }
      }
      return {
        getSnapshot: () => snapshot,
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        show(text, options = {}) {
          snapshot = {
            id: Date.now() + Math.random(),
            text,
            actionLabel: options.actionLabel,
            onAction: options.onAction,
          }
          notify()
          if (timer !== null) window.clearTimeout(timer)
          timer = window.setTimeout(() => { snapshot = null; timer = null; notify() }, options.duration ?? 6500)
        },
        close() {
          if (timer !== null) window.clearTimeout(timer)
          timer = null
          snapshot = null
          notify()
        },
      }
    }

    function createDialog() {
      let snapshot = null
      let listeners = new Set()
      const notify = () => {
        for (const listener of [...listeners]) {
          try { listener() } catch { /* ignore */ }
        }
      }
      return {
        getSnapshot: () => snapshot,
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        open(next) { snapshot = next; notify() },
        close() { snapshot = null; notify() },
      }
    }

    const store = createStore()
    const toast = createToast()
    const dialog = createDialog()
    let clientCtxRef = {}
    let translate = null
    let getLocale = () => undefined

    function apply(ctx) {
      clientCtxRef.current = ctx
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'better-conversations: locale')
      translate = ctx.locale.bind(NS)
      getLocale = () => {
        try { return ctx.locale.getSnapshot().active } catch { return undefined }
      }

      if (typeof document !== 'undefined') {
        const style = document.createElement('style')
        style.setAttribute('data-dsh-better-conversations', '')
        style.textContent = CSS
        document.head.appendChild(style)
        ctx.effect(() => () => { style.remove() }, 'better-conversations: styles')
      }

      ctx.effect(() => () => { store.close() }, 'better-conversations: store')

      ctx.slots.inject('conversation.chat.assistant-actions', () => ctx.slots.register({
        name: 'conversation.chat.assistant-actions',
        id: 'better-conversations',
        order: 4,
        locale: NS,
        inject: () => ({ clientCtx: ctx }),
      }, MessageActions))

      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: PANEL,
        order: 12,
        locale: NS,
        label: () => translate('panel'),
      }, PanelIcon))

      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: PANEL,
        locale: NS,
        inject: () => ({ clientCtx: ctx }),
      }, PanelPage))

      ctx.slots.inject('sidebar.workspaces.session.menu.item', () => ctx.slots.register({
        name: 'sidebar.workspaces.session.menu.item',
        id: 'better-conversations-delete',
        order: 500,
        locale: NS,
        inject: () => ({ clientCtx: ctx }),
      }, SessionDeleteMenuItem))

      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'better-conversations-dialog',
        order: 40,
        locale: NS,
      }, DeleteSessionDialog))

      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'better-conversations-toast',
        order: 41,
        locale: NS,
      }, ToastLayer))

      void store.load()
    }

    return {
      inject: ['slots', 'locale', 'uiWorkspace', 'layout', 'sessions', 'workspaces'],
      apply,
    }
  },
})