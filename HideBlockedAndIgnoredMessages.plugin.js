/**
 * @name Hide Blocked and Ignored Messages
 * @author Achu
 * @description Hide blocked system rows and the reply context bar for ignored messages across multiple languages.
 * @version 1.0.5
 */

const STYLE_ID = "HideBlockedAndIgnoredMessages";


const IGNORED_TEXTS = new Set([
  "忽略訊息",
  "已封鎖的訊息",
  "Ignored message",
  "Blocked message",
  "無視したメッセージ",
  "メッセージがブロックされました",
  "무시된 메시지",
  "차단된 메시지",
]);

module.exports = class HideBlockedAndIgnoredMessages {
  constructor() {
    this._observer = null;
  }

  _processNode(node) {
    if (!(node instanceof HTMLElement)) return;

    const placeholders = node.matches?.('[class*="repliedTextPlaceholder_"]')
      ? [node]
      : Array.from(node.querySelectorAll?.('[class*="repliedTextPlaceholder_"]') || []);

    for (const el of placeholders) {
      const text = el.textContent?.trim();
      const replyBox = el.closest('[class*="repliedMessage_"]');
      if (!replyBox) continue;

      if (text && IGNORED_TEXTS.has(text)) {
        replyBox.setAttribute("data-hidden-ignored-reply", "true");
      } else {
        replyBox.removeAttribute("data-hidden-ignored-reply");
      }
    }
  }

  _scanAll() {
    document
      .querySelectorAll('[class*="repliedTextPlaceholder_"]')
      .forEach((el) => this._processNode(el));
  }

  start() {
    BdApi.DOM.addStyle(
      STYLE_ID,
      `
            /* 1. 封鎖 / 系統提示訊息列（這部分是靠 class 判斷，本來就支援全語言） */
            [class*="groupStart_"]:has([class*="blockedSystemMessage_"]),
            [class*="messageListItem_"]:has([class*="blockedSystemMessage_"]) {
                display: none !important;
            }

            /* 2. 只隱藏「回覆：忽略訊息」那條引用列，保留回覆者本人的訊息 */
            [class*="repliedMessage_"][data-hidden-ignored-reply="true"] {
                display: none !important;
            }
        `,
    );

    this._scanAll();

    this._observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "characterData") {
          this._processNode(mutation.target.parentElement);
        } else if (mutation.type === "childList") {
          for (const added of mutation.addedNodes) {
            this._processNode(added);
          }
        }
      }
    });

    this._observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  stop() {
    if (this._observer) {
      this._observer.disconnect();
      this._observer = null;
    }

    document
      .querySelectorAll('[data-hidden-ignored-reply="true"]')
      .forEach((el) => el.removeAttribute("data-hidden-ignored-reply"));

    BdApi.DOM.removeStyle(STYLE_ID);
  }
};