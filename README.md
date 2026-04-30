# Claude Prompt Auto-Confirmer

![Claude](https://img.shields.io/badge/Built_With-Claude-D97757?style=flat&logo=claude&logoColor=D97757) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A Chrome extension that auto-confirms Claude prompts entered in your browser's address bar — no manual confirmation click needed.

![alt text](screenshots/options-dark.png)
<!-- ![alt text](screenshots/options-light.png) -->

## How it works

When a prompt arrives via a URL parameter (e.g. from a browser address bar shortcut), Claude shows a security warning and requires you to manually reconfirm the prompt before it runs. This extension detects that warning and automatically reconfirms it, so your prompt goes straight through.

## Setup

### 1. Install the extension
Install from the [Chrome Web Store](#) _(link coming soon)_ or load it manually in developer mode.

### 2. Add Claude as a search engine
1. Go to `chrome://settings/searchEngines`
2. Add a new search engine with this URL:
   ```
   https://claude.ai/new?q=%s
   ```
3. Assign it a keyword (e.g. `c`) so you can trigger it from the address bar

### 3. Enable PIN protection (recommended)
Open the extension settings, check **Require a PIN**, and update your search engine URL to include the generated PIN:
```
https://claude.ai/new?q=%s&pin=YOUR_PIN
```
This ensures only prompts from your own address bar shortcut are auto-confirmed.

## Why PIN protection matters

Without a PIN, any website you visit could silently redirect you to Claude with a crafted prompt — and the extension would auto-confirm it before you notice. This type of attack is called [prompt injection](https://en.wikipedia.org/wiki/Prompt_injection). If you use Claude with integrations, a malicious prompt could trigger real actions like deleting files. The PIN prevents this by ensuring only URLs containing the correct PIN are auto-confirmed.

## If the extension stops working

Claude occasionally updates their interface. If auto-confirmation stops working:

1. Open the extension settings (click the icon in your toolbar)
2. Expand **Extension not working?**
3. Right-click Claude's send button → Inspect → copy the updated `aria-label` value
4. Update the CSS selector field and save

## Privacy

No personal data is collected or transmitted. The PIN, selector, and theme preference are stored locally in your browser via Chrome's built-in sync storage. See [policy.md](policy.md) for the full privacy policy.
