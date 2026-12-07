/**
 * @name Hide Blocked and Ignored Messages
 * @author Achu
 * @description CSS-only hiding of blocked and ignored message rows and their wrappers.
 * @version 1.0.3
 */

const STYLE_ID = "HideBlockedAndIgnoredMessages";

module.exports = class HideBlockedAndIgnoredMessages {
  start() {
    BdApi.DOM.addStyle(
      STYLE_ID,
      `
            [class*="groupStart_"]:has([class*="blockedSystemMessage_"]),
            [class*="messageListItem_"]:has([class*="blockedSystemMessage_"]),

            [class*="groupStart_"]:has([class*="repliedTextPlaceholder_"]),
            [class*="messageListItem_"]:has([class*="repliedTextPlaceholder_"]) {
                display: none !important;
            }
               [class*="repliedMessage_"]:has([class*="repliedTextPlaceholder_"]) {
                   display: none !important;
               }
        `,
    );
  }

  stop() {
    BdApi.DOM.removeStyle(STYLE_ID);
  }
};