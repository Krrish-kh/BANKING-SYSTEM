# Dashboard using image.png

This is a minimal static dashboard that uses `assets/image.png` as the page background.

Quick start

1. Place your background image at `assets/image.png` relative to the project root. Create the folder if needed.
2. Install dependencies and start the server:

```bash
npm install
npm start
```

3. Open http://localhost:3000 in your browser.

Files added
- [index.html](index.html) — dashboard UI
- [styles.css](styles.css) — styling (uses `assets/image.png` as background)
- [script.js](script.js) — demo metrics
- [server.js](server.js) — small express static server
- [package.json](package.json) — install and start scripts

Notes
- If you prefer to host this statically (no server), you can open `index.html` directly in a browser, but some browsers block local resources—using the included server avoids that.
- Customize the layout, colors and widgets in `styles.css` and `script.js`.
