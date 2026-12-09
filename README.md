# DENTALUX — Vanilla static website

A responsive premium dental clinic portfolio website built with plain **HTML, CSS and JavaScript**. No React, build step, package manager or framework is required.

## Run locally

Open `index.html` in a modern browser. Or run a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files
- `index.html` — semantic page structure and SEO metadata
- `styles.css` — responsive visual system and layout
- `script.js` — menu, service/doctor cards, testimonials, FAQ and demo appointment form
- `_headers` — security headers for Netlify deployments
- `.htaccess` — security headers for Apache deployments
- `SECURITY.md` — security review, limitations and production checklist

## Photography and privacy
Photography has been curated from Unsplash and is loaded from `images.unsplash.com`. Google Fonts and other third-party scripts were removed; the design falls back to local system fonts. The browser still makes requests to Unsplash to load photos. See `SECURITY.md` for licensing and self-hosting recommendations.

## Important
The appointment form is a front-end demonstration only. It validates input in the browser, then displays a demo confirmation; it does not transmit or store information. Do not use it to collect real patient information until a secure backend and privacy process are in place. Clinic details, doctors, statistics and testimonials are fictional placeholders.
