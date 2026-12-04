/**
 * @name Hide Blocked and Ignored Messages
 * @author Achu
 * @description CSS-only hiding of blocked and ignored message rows and their wrappers.
 * @version 1.0.1
 */

const STYLE_ID = "HideBlockedAndIgnoredMessages";

module.exports = class HideBlockedAndIgnoredMessages {
  start() {
    BdApi.DOM.addStyle(
      STYLE_ID,
      `
            [class*="messageGroupBlocked"],
            [class*="messageGroupIgnored"],
            [class*="blockedSystemMessage"],
            [class*="ignoredSystemMessage"],
            li[class^="messageListItem_"]:has([class^="repliedTextPlaceholder_"]):not(:has([class^="repliedTextContentIcon_"])),
            [role="article"]:has([class*="blockedSystemMessage_"]),
            [role="article"]:has([class*="ignoredSystemMessage_"]),
            [role="article"]:has([class*="blockedMessageText_"]),
            [role="article"]:has([class*="ignoredMessageText_"]),
            li[class*="messageListItem_"]:has([class*="blockedSystemMessage_"]),
            li[class*="messageListItem_"]:has([class*="ignoredSystemMessage_"]),
            [class*="groupStart"]:has([class*="messageGroupBlocked"]),
            [class*="groupStart"]:has([class*="messageGroupIgnored"]),
            li[class*="messageListItem_"]:has([class*="messageGroupBlocked"]),
            li[class*="messageListItem_"]:has([class*="messageGroupIgnored"]),
            li[class*="messageListItem"]:has([class*="blockedSystemMessage"]),
            li[class*="messageListItem"]:has([class*="ignoredSystemMessage"]) {
                display: none !important;
                height: 0 !important;
                min-height: 0 !important;
                margin: 0 !important;
                padding: 0 !important;
                border: 0 !important;
                overflow: hidden !important;
                pointer-events: none !important;
            }
        `,
    );
  }

  stop() {
    BdApi.DOM.removeStyle(STYLE_ID);
  }
};
