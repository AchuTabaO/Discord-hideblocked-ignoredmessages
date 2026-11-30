# Hide Blocked and Ignored Messages

一個只做 CSS 隱藏的 BetterDiscord plugin，用來把「已封鎖 / 已忽略」的訊息列、系統提示列，以及回覆預覽欄一併隱藏。

## Features

- 隱藏 `messageGroupBlocked` / `messageGroupIgnored` 這類訊息容器
- 隱藏 `blockedSystemMessage` / `ignoredSystemMessage` 這類系統訊息
- 隱藏回覆到「已被封鎖或忽略的訊息」時所顯示的 reply preview
- 連同整個訊息外層容器一併隱藏，避免只消失文字、留下一塊空白

## How it works

這個 plugin 只使用 BetterDiscord 的 `DOM.addStyle()` 注入 CSS。  
它**不會**修改 `MessageStore`、`MutationObserver` 或任何 Discord 內部資料，因此不會影響歷史訊息載入。

## Install

1. 安裝 [BetterDiscord](https://betterdiscord.com/).
2. 下載 [`HideBlockedAndIgnoredMessages.plugin.js`](./HideBlockedAndIgnoredMessages.plugin.js).
3. 將檔案放到：
   - Windows: `%APPDATA%\BetterDiscord\plugins`
4. 重新載入 Discord（`Ctrl + R`）。
5. 在 **BetterDiscord → Plugins** 中啟用 **`Hide Blocked and Ignored Messages`**。

## Usage

啟用後不需要額外設定。  
只要訊息或回覆 preview 符合已封鎖／已忽略的 class，就會被自動隱藏。

## Limitations

- 依賴 Discord 目前使用的 CSS class 名稱與 `:has()` selector。
- 如果 Discord 未來更改這些 class 或 DOM 結構，plugin 可能需要更新 selector。
- 這個 plugin 只隱藏 UI，不會刪除訊息內容。

## Compatibility

- BetterDiscord
- Discord desktop / web client
