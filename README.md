# Claude Prompt Auto-Confirmer

![Claude](https://img.shields.io/badge/Built_With-Claude-D97757?style=flat&logo=claude&logoColor=D97757) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A browser extension (Chrome, Brave, and Firefox) that auto-confirms Claude prompts entered in your browser's address bar — no manual confirmation click needed.

![alt text](screenshots/options-dark.png)
<!-- ![alt text](screenshots/options-light.png) -->

## How it works

When a prompt is entered in the browser address bar via a search engine shortcut, Claude does not execute the prompt but shows a security warning and requires you to manually reconfirm the prompt. This extension detects that warning and automatically reconfirms it, so your prompt is sent immediately.

## Setup

### 1. Install the extension

**Option A: From the store (coming soon)**

Install from the Chrome Web Store or Firefox Add-ons. Brave can also install extensions directly from the Chrome Web Store, so no separate Brave listing is needed.

**Option B: Developer mode**

On this repository's GitHub page, click the green **Code** button → **Download ZIP**, then unzip it. The unzipped folder is what you'll select below.

**Loading manually in developer mode (Chrome / Brave):**
1. Go to `chrome://extensions` (or `brave://extensions` in Brave)
2. Enable **Developer mode** (toggle in the top-right corner)
3. Click **Load unpacked** and select the unzipped project folder

**Loading manually in developer mode (Firefox):**
1. Go to `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on…**
3. Select the `manifest.json` file inside the unzipped project folder

Note: Firefox temporary add-ons are removed when the browser restarts, so you'll need to reload it each session.

### 2. Add Claude as a search engine

**Chrome / Brave:**
1. Go to `chrome://settings/searchEngines` (or `brave://settings/searchEngines` in Brave)
2. Add a new search engine with this URL:
   ```
   https://claude.ai/new?q=%s
   ```
3. Assign it a keyword (e.g. `c`) so you can trigger it from the address bar

**Firefox:**
1. Visit [claude.ai](https://claude.ai), right-click the address bar, and choose **Add "Claude" search engine** (or go to `about:preferences#search` and add one manually using the URL above)
2. In `about:preferences#search`, set a keyword (e.g. `c`) for the Claude search shortcut so you can trigger it from the address bar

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

No personal data is collected or transmitted. The PIN, selector, and theme preference are stored locally in your browser via its built-in sync storage. See [policy.md](policy.md) for the full privacy policy.
