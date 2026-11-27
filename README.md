# LumiCore v19

Update focused on the LED strip selection guide.

## Added
- COB strip reference image for visual comparison.
- SMD strip reference image for visual comparison.
- Responsive side-by-side comparison on desktop and stacked layout on mobile.
- Optimized WebP guide images.

## Website
https://lumicore.fyi

## Analytics: Production only

`src/analytics.js` loads Cloudflare Web Analytics only when the hostname is `lumicore.fyi` or `www.lumicore.fyi`. Preview (`workers.dev` / `pages.dev`) and localhost do not load the analytics beacon.

For Cloudflare Web Analytics, configure the site with **Enable with JS Snippet installation** rather than automatic injection, then replace `REPLACE_WITH_CLOUDFLARE_WEB_ANALYTICS_SITE_TOKEN` in `src/analytics.js` with the Site Token from **Web Analytics > Manage site**.

Do not use Cloudflare's automatic Pages injection if the goal is zero analytics code on Preview deployments; the manual production-only loader must be the only beacon source.
