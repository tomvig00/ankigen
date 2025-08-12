## Ankigen Firefox WebExtension Template (MV3)

Quick-start template for a Firefox WebExtension (Manifest V3) with:

- popup UI (`extension/popup/*`)
- background service worker (`extension/background.js`)
- content script (`extension/content/content.js`)
- options page (`extension/options/*`)
- SVG icons (`extension/icons/*`)
- dev tooling via `web-ext`

### Prerequisites

- Node.js 18+
- Firefox installed (set `FIREFOX_BINARY` env var if not on PATH or to use Developer Edition)

### Install

```bash
npm install
```

### Develop (runs Firefox with the extension loaded)

```bash
npm run dev
```

Optional: specify a Firefox binary

```bash
FIREFOX_BINARY="/Applications/Firefox Developer Edition.app/Contents/MacOS/firefox" npm run dev
```

### Build (produces a signed bundle in `web-ext-artifacts/`)

```bash
npm run build
```

### Lint

```bash
npm run lint
```

### Project structure

```text
extension/
  manifest.json
  background.js
  content/
    content.js
  popup/
    popup.html
    popup.css
    popup.js
  options/
    options.html
    options.js
  icons/
    icon-16.svg
    icon-32.svg
    icon-48.svg
    icon-128.svg
```

### Notes

- Uses the `browser.*` WebExtension API namespace.
- Keeps permissions minimal: `storage`, `activeTab`, `tabs`, and `<all_urls>` for the content script.
- The example action highlights the current text selection using the color set on the options page.