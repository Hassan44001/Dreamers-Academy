# Dreamers Academy — Admissions Form

Admissions registration form, program guide, and local application manager for Dreamers Academy.

## Run Anywhere

- **Open directly in a browser:** Open `docs/index.html` (or `dist/index.html` after running `npm run build`). CSS and JavaScript are inlined with relative image paths so it works directly over `file://` without a local server.
- **GitHub Pages (no build step):** In your repository settings, go to **Pages** and select **Deploy from a branch → `main` → `/docs`**.
- **GitHub Pages (automatic):** Select **GitHub Actions** in **Settings → Pages**; `.github/workflows/deploy.yml` builds and publishes `./dist` on every push to `main`.
- **Live site / development:**
  ```bash
  npm install
  npm run dev     # local dev server on port 3000
  npm run build   # builds portable dist/ and refreshes docs/
  ```
