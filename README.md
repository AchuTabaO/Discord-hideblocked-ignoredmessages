# Hide Blocked and Ignored Messages

A BetterDiscord plugin that hides blocked message system rows and the reply context bar for replies to ignored or blocked messages.

## Features

- Hides blocked-message system rows from the message list.
- Hides the reply context bar when its referenced message is displayed as **Ignored message** or **Blocked message**.
- Avoids hiding normal replies from people who are not blocked or ignored.
- Detects the current Discord language through Discord's i18n module using the keys `G7p6v/` and `XAkOo2`.
- Includes a small fallback set for common languages when Discord's i18n module is unavailable.
- Hides entire message rows instead of only removing their text, preventing leftover blank blocks.

## How it works

Blocked-message rows are matched with the `blockedSystemMessage` class and hidden with a CSS `:has()` selector.

For reply previews, a `MutationObserver` watches rendered message rows. When a reply placeholder exactly matches the localized **Ignored message** or **Blocked message** string, the plugin tags the reply context bar and CSS hides that bar. Discord's current translations are read from the message module using the i18n keys `G7p6v/` and `XAkOo2`; fallback text is used if that module is unavailable.

The plugin only changes the rendered UI. It does not patch `MessageStore` or alter Discord's message data.

## Install

1. Install [BetterDiscord](https://betterdiscord.app/).
2. Download [`HideBlockedAndIgnoredMessages.plugin.js`](./HideBlockedAndIgnoredMessages.plugin.js).
3. Place the file in:
   - Windows: `%APPDATA%\BetterDiscord\plugins`
4. Reload Discord (`Ctrl + R`).
5. Enable **Hide Blocked and Ignored Messages** in **BetterDiscord → Plugins**.

## Usage

No additional configuration is required. Blocked system rows and replies to ignored messages are hidden automatically.

## Limitations

- Depends on Discord's current CSS class names and `:has()` support.
- Depends on Discord's current i18n keys for **Ignored message** and **Blocked message**.
- If a normal reply preview contains exactly the same text as an ignored- or blocked-message placeholder, that reply context bar can be hidden incorrectly. This is rare because those placeholders are normally rendered only for inaccessible messages.
- Future Discord updates may require selector or i18n-key updates.

## Compatibility

- BetterDiscord
- Discord desktop client
- Discord web client
