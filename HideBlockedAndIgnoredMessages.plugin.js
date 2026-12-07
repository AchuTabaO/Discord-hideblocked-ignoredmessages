/**
 * @name Hide Blocked and Ignored Messages
 * @author Achu
 * @description Hide blocked system rows and messages replying to ignored messages.
 * @version 1.0.4
 */

const STYLE_ID = "HideBlockedAndIgnoredMessages";
const IGNORED_TEXTS = new Set(["忽略訊息"]); // 若有需要可補充其他語系文字

module.exports = class HideBlockedAndIgnoredMessages {
  constructor() {
    this._observer = null;
  }

  _processNode(node) {
    if (!(node instanceof HTMLElement)) return;

    // 找出所有回覆占位文字元素
    const placeholders = node.matches?.('[class*="repliedTextPlaceholder_"]')
      ? [node]
      : Array.from(node.querySelectorAll?.('[class*="repliedTextPlaceholder_"]') || []);

    for (const el of placeholders) {
      const text = el.textContent?.trim();
      const row = el.closest('[class*="messageListItem_"], [class*="groupStart_"]');
      if (!row) continue;

      if (text && IGNORED_TEXTS.has(text)) {
        row.setAttribute("data-hidden-ignored-reply", "true");
      } else {
        row.removeAttribute("data-hidden-ignored-reply");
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
            /* 1. 封鎖 / 系統提示訊息列 */
            [class*="groupStart_"]:has([class*="blockedSystemMessage_"]),
            [class*="messageListItem_"]:has([class*="blockedSystemMessage_"]),

            /* 2. 僅隱藏回覆對象為「忽略訊息」的訊息列 */
            [data-hidden-ignored-reply="true"] {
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