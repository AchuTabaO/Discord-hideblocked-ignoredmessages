# Hide Blocked and Ignored Messages

A BetterDiscord plugin that hides message rows, system notices, and reply previews for blocked and ignored users.

## Features

- Hides `messageGroupBlocked` and `messageGroupIgnored` message containers
- Hides `blockedSystemMessage` and `ignoredSystemMessage` system messages
- Hides reply previews when the original message belongs to a blocked or ignored user
- Hides the entire message wrapper, preventing text-only hiding that leaves an empty space
- Uses CSS only, without modifying Discord's data layer

## How it works

This plugin injects CSS through BetterDiscord's `DOM.addStyle()`.
It does **not** patch `MessageStore`, use `MutationObserver`, or modify any Discord internal data, so it does not affect loading historical messages.

## Install

1. Install [BetterDiscord](https://betterdiscord.com/).
2. Download [`HideBlockedAndIgnoredMessages.plugin.js`](./HideBlockedAndIgnoredMessages.plugin.js).
3. Place the file in:
   - Windows: `%APPDATA%\BetterDiscord\plugins`
4. Reload Discord (`Ctrl + R`).
5. Enable **`Hide Blocked and Ignored Messages`** in **BetterDiscord → Plugins**.

## Usage

No additional configuration is required.
Any message row or reply preview that matches the blocked or ignored selectors is hidden automatically.

## Limitations

- Relies on the current CSS class names and the `:has()` selector.
- Future Discord updates may require the selectors to be updated.
- This plugin hides UI elements only; it does not delete messages or modify Discord data.

## Compatibility

- BetterDiscord
- Discord desktop client
- Discord web client
