# Discord Linux VPN Fix

A small Chromium extension for Linux users who see Discord’s **Temporary Network Error** while connected to a VPN. It lets you keep Discord on the VPN without changing how your browser identifies itself to other sites.

This workaround has been tested in Helium on Linux. A good clue that it might help you is that Discord works in Firefox or LibreWolf on the same VPN connection.

## Install

1. Clone this repository or download and extract it somewhere you’ll keep it.
2. Open `helium://extensions` in Helium or `chrome://extensions` in Chromium.
3. Enable **Developer mode**, click **Load unpacked**, and select the [`extension/`](extension/) folder containing `manifest.json`.
4. Close DevTools if you were testing a user-agent override, then reload Discord with your VPN connected.

The extension appears as **Discord UA for Helium**. To undo the change, disable or remove it on the extensions page and reload Discord.

## How it works

In testing, switching VPN servers made no difference, but reporting Windows Chrome in the same browser made Discord load. Changing just two request headers was enough to reproduce that result.

For HTTPS requests to `discord.com` and its subdomains, the extension uses Chromium’s `declarativeNetRequest` API to change the following headers.

| Header | What Discord receives |
| --- | --- |
| `User-Agent` | The browser’s usual string with the platform replaced by `Windows NT 10.0; Win64; x64`. The Chromium version stays intact. |
| `Sec-CH-UA-Platform` | `"Windows"` |

The [service worker](extension/worker.js) refreshes the rule on installation, updates, and browser startup. The rule stays active whether the VPN is connected or disconnected.

The [manifest](extension/manifest.json) limits host access to `https://*.discord.com/*`. The extension injects no page scripts, leaves JavaScript properties such as `navigator.userAgent` alone, and makes no network requests of its own.
