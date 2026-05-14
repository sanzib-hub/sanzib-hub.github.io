# Sanjib XP — Portfolio

A Windows XP themed portfolio for **Sanjib Nirola** (Backend Engineer). Built with plain HTML, CSS, and JavaScript — no frameworks, no build step.

## Run locally

Just open `index.html` in a browser, or serve it with any static file server:

```bash
# Python
python3 -m http.server 8080

# Node (if you have it)
npx serve .
```

Then open http://localhost:8080.

## Features

- 🟢 XP boot screen with skip button
- 🖥️ Draggable, resizable-feel, focusable windows with title bar buttons
- 📝 Notepad (About_Me.txt), WordPad (Resume.doc)
- 📁 My Computer with sub-folders: Experience, Projects, Skills, Education
- 📧 Outlook Express contact form (opens default mail client)
- 🌐 Internet Explorer launcher for GitHub / LinkedIn / Kibi Sports
- 💣 Working Minesweeper
- 🗑️ Recycle Bin easter egg
- 🟢 Start menu with avatar, programs, log off, shut down
- 🕐 Live taskbar clock
- 📄 "Quick Resume View" escape hatch for recruiters in a hurry

## Project structure

```
xp-portfolio/
├── index.html    # Markup: boot screen, desktop, taskbar, start menu
├── styles.css    # XP Luna Blue theme
├── app.js        # Window manager + content data + interactions
└── README.md
```

All window content lives in the `WINDOWS` object inside `app.js` — edit there to update copy.

## Deploy to GitHub Pages

1. Create a new repo on GitHub (e.g. `sanzib-hub/portfolio`).
2. Push this directory:
   ```bash
   cd xp-portfolio
   git init
   git add .
   git commit -m "Initial XP portfolio"
   git branch -M main
   git remote add origin git@github.com:sanzib-hub/portfolio.git
   git push -u origin main
   ```
3. On GitHub → repo Settings → **Pages** → Source: `Deploy from a branch` → Branch: `main` → folder: `/ (root)` → Save.
4. Your site will be live at `https://sanzib-hub.github.io/portfolio/` in ~1 minute.

### Custom domain (optional)

Add a `CNAME` file at the project root with your domain (e.g. `sanjib.dev`), then point your DNS:
- A records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- or CNAME → `sanzib-hub.github.io`

## Customizing

- **Copy / content** → edit the `WINDOWS` object in `app.js`
- **Colors / theme** → tweak `styles.css` (search for `#2786e3` for taskbar blue, `#3ab44a` for Start green)
- **Add a new window** → add an entry to `WINDOWS` and a `<div class="desktop-icon" data-window="key">` to `index.html`
- **Wallpaper** → replace the `.desktop` background in `styles.css` (either keep the CSS gradient or swap in `background-image: url(...)`)

## Notes

- Pure client-side. No analytics, no tracking.
- Resume content lives in HTML — `window.print()` produces a clean PDF via the browser's print dialog.
- Tested in Chrome, Firefox, Safari. Mobile-responsive (touch-drag works).
