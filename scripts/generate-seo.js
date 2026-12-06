/* Post-build SEO step: injects the production domain into build/index.html and
   generates build/sitemap.xml and build/robots.txt.
   Usage: SITE_URL=https://your-domain.com npm run build */
const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, '..', 'build');
const siteUrl = (process.env.SITE_URL || process.env.REACT_APP_SITE_URL || '').trim().replace(/\/+$/, '');
const indexPath = path.join(buildDir, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

if (!siteUrl) {
  console.warn('\n[seo] SITE_URL is not set. Canonical, hreflang and og:url tags were removed and no sitemap was generated.');
  console.warn('[seo] Rebuild with: SITE_URL=https://your-domain.com npm run build\n');
  html = html
    .replace(/<link rel="canonical"[^>]*>/g, '')
    .replace(/<link rel="alternate" hreflang[^>]*>/g, '')
    .replace(/<meta property="og:url"[^>]*>/g, '')
    .replace(/<meta (property="og:image"|name="twitter:image") content="__SITE_URL__[^>]*>/g, '')
    .replace(/__SITE_URL__/g, '');
  fs.writeFileSync(indexPath, html);
  process.exit(0);
}

if (!/^https:\/\/[^/\s]+$/.test(siteUrl)) {
  console.error(`[seo] SITE_URL must be an https origin such as https://example.com (received "${siteUrl}").`);
  process.exit(1);
}

fs.writeFileSync(indexPath, html.replace(/__SITE_URL__/g, siteUrl));

const lastmod = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(buildDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`
);
fs.writeFileSync(
  path.join(buildDir, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
);
console.log(`[seo] Injected ${siteUrl} and generated sitemap.xml and robots.txt.`);
