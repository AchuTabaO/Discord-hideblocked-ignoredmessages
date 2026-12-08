/**
 * @name Hide Blocked and Ignored Messages
 * @displayName Hide Blocked and Ignored Messages
 * @author Achu
 * @description Hide blocked system rows and the reply context bar for ignored or blocked messages across multiple languages.
 * @version 1.0.6
 * @source https://github.com/AchuTabaO/Discord-hideblocked-ignoredmessages
 */

const STYLE_ID = "HideBlockedAndIgnoredMessages";

// Discord i18n message keys. These are stable identifiers, not visible text.
const IGNORED_MESSAGE_KEY = "G7p6v/";
const BLOCKED_MESSAGE_KEY = "XAkOo2";

// Only used when Discord's i18n module is not available yet.
const FALLBACK_PLACEHOLDER_TEXTS = new Set([
  "忽略訊息",
  "封鎖訊息",
  "已忽略的訊息",
  "已封鎖的訊息",
  "Ignored message",
  "Blocked message",
  "無視したメッセージ",
  "メッセージがブロックされました",
  "무시된 메시지",
  "차단된 메시지",
]);

function isMessageValue(value) {
  if (typeof value === "string") return true;
  if (!Array.isArray(value)) return false;

  return value.some((part) => typeof part === "string");
}

module.exports = class HideBlockedAndIgnoredMessages {
  constructor() {
    this._observer = null;
    this._isStarted = false;
    this._placeholderTexts = new Set(FALLBACK_PLACEHOLDER_TEXTS);
  }

  _getMessageText(messages, key) {
    const value = messages?.[key];
    if (typeof value === "string") return value;
    if (!Array.isArray(value)) return null;

    return value.find((part) => typeof part === "string") ?? null;
  }

  _addPlaceholderTexts(messages) {
    const ignoredText = this._getMessageText(messages, IGNORED_MESSAGE_KEY);
    const blockedText = this._getMessageText(messages, BLOCKED_MESSAGE_KEY);

    if (ignoredText) this._placeholderTexts.add(ignoredText);
    if (blockedText) this._placeholderTexts.add(blockedText);
  }

  _findCurrentLocaleMessages() {
    if (typeof BdApi?.Webpack?.getModule !== "function") return null;

    try {
      // Most locale modules export their messages directly. Prefer this so
      // we get the active locale rather than the English fallback module.
      const direct = BdApi.Webpack.getModule((module) => (
        isMessageValue(module?.[IGNORED_MESSAGE_KEY]) &&
        isMessageValue(module?.[BLOCKED_MESSAGE_KEY])
      ));

      if (direct) return direct;

      // English and a few other modules can wrap messages in `default`.
      const wrapped = BdApi.Webpack.getModule((module) => (
        isMessageValue(module?.default?.[IGNORED_MESSAGE_KEY]) &&
        isMessageValue(module?.default?.[BLOCKED_MESSAGE_KEY])
      ));

      return wrapped?.default ?? null;
    } catch (_) {
      // The fallback text lets the plugin keep working if Discord's module
      // layout changes or the i18n module is temporarily unavailable.
      return null;
    }
  }

  _refreshPlaceholderTexts() {
    const messages = this._findCurrentLocaleMessages();
    if (!messages) return;

    this._addPlaceholderTexts(messages);
  }

  _waitForPlaceholderTexts() {
    if (typeof BdApi?.Webpack?.waitForModule !== "function") return;

    const waitForMessages = (filter, unwrap = false) => (
      BdApi.Webpack.waitForModule(filter)
        .then((module) => {
          if (!this._isStarted) return;
          this._addPlaceholderTexts(unwrap ? module?.default : module);
          this._scanAll();
        })
        .catch(() => {})
    );

    waitForMessages((module) => (
      isMessageValue(module?.[IGNORED_MESSAGE_KEY]) &&
      isMessageValue(module?.[BLOCKED_MESSAGE_KEY])
    ));

    waitForMessages((module) => (
      isMessageValue(module?.default?.[IGNORED_MESSAGE_KEY]) &&
      isMessageValue(module?.default?.[BLOCKED_MESSAGE_KEY])
    ), true);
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

      if (text && this._placeholderTexts.has(text)) {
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
    this._isStarted = true;
    this._refreshPlaceholderTexts();
    this._waitForPlaceholderTexts();

    BdApi.DOM.addStyle(
      STYLE_ID,
      `
            /* 1. 封鎖 / 系統提示訊息列（這部分是靠 class 判斷，本來就支援全語言） */
            [class*="groupStart_"]:has([class*="blockedSystemMessage_"]),
            [class*="messageListItem_"]:has([class*="blockedSystemMessage_"]) {
                display: none !important;
            }

            /* 2. 只隱藏「回覆：忽略／封鎖訊息」那條引用列，保留回覆者本人的訊息 */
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
    this._isStarted = false;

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
