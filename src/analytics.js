/*
  LumiCore analytics: production-only.
  - Production: lumicore.fyi / www.lumicore.fyi
  - Preview/local: no analytics beacon is loaded.
  IMPORTANT: In Cloudflare Web Analytics, use "Enable with JS Snippet installation"
  so Cloudflare does not auto-inject the beacon into preview deployments.
  Then replace the token below with the Site Token from Web Analytics > Manage site.
*/
(function () {
  'use strict';

  var host = window.location.hostname;
  var isProduction = host === 'lumicore.fyi' || host === 'www.lumicore.fyi';

  // Keep preview/local builds out of analytics and discourage indexing if preview is customized.
  if (!isProduction) {
    if (host.endsWith('.workers.dev') || host.endsWith('.pages.dev')) {
      var meta = document.querySelector('meta[name="robots"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'robots';
        document.head.appendChild(meta);
      }
      if (!meta.content || !meta.content.includes('noindex')) {
        meta.content = 'noindex,nofollow,noarchive';
      }
    }
    return;
  }

  // Replace with the public Cloudflare Web Analytics Site Token.
  var token = 'REPLACE_WITH_CLOUDFLARE_WEB_ANALYTICS_SITE_TOKEN';
  if (!token || token.indexOf('REPLACE_WITH_') === 0) return;

  if (document.querySelector('script[data-lumicore-analytics="cloudflare"]')) return;

  var script = document.createElement('script');
  script.type = 'module';
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  script.setAttribute('data-cf-beacon', JSON.stringify({ token: token }));
  script.setAttribute('data-lumicore-analytics', 'cloudflare');
  document.head.appendChild(script);
})();
