# DENTALUX security review

## Changes made
- Removed third-party JavaScript and third-party font loading. The page now uses system font fallbacks.
- Added a restrictive Content Security Policy. The only remote origin currently permitted is `images.unsplash.com` for photography.
- Added `no-referrer` to image requests and lazy-loading/async decoding to non-hero images.
- Replaced dynamic `innerHTML` rendering with DOM element creation and `textContent`, preventing user-provided strings from becoming executable markup.
- Added form length/type constraints and kept the demo form client-side only. It does not send, log, or persist personal data.
- Added deployment header templates for Netlify (`_headers`) and Apache (`.htaccess`).
- Added focus-visible states and Escape-to-close behavior for the mobile menu.

## Important limitations
- This is a static portfolio demo, not a production appointment system. No backend, database, email delivery, spam protection, or server-side validation is configured. Do not collect real patient details until a secure backend and privacy process are implemented.
- Security headers must be delivered by the hosting server. The CSP meta tag is a fallback; deploy `_headers` on Netlify or configure `.htaccess` on Apache. Verify the final headers with your hosting provider.
- Images are loaded from Unsplash at runtime. Visitors' browsers contact `images.unsplash.com`; image availability and image licensing/attribution requirements should be checked before commercial launch. For stronger privacy and availability, download properly licensed image files and serve them from your own domain.
- The displayed clinic address, phone, doctors, statistics and testimonials are fictional portfolio placeholders. Replace them before publication.

## Before production
1. Connect a secure booking backend with server-side validation, CSRF protection, rate limiting and spam controls.
2. Publish a privacy notice and define retention/access controls before collecting any health-related or contact data.
3. Confirm image licenses and use real clinic-approved photography.
4. Test deployed security headers and the full site on the actual hosting environment.
