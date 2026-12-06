# SEO and hosting

Primary public URL: https://souravbayen.netlify.app/

All seven pages use unique titles and descriptions, self-referencing canonical URLs on the primary host, Open Graph and Twitter metadata, and consistent Person structured-data identifiers. The homepage uses ProfilePage structured data. The sitemap lists all seven canonical URLs. robots.txt permits crawling and declares the primary sitemap.

## Google Search Console
1. Add a URL-prefix property for https://souravbayen.netlify.app/.
2. Verify with Google's actual HTML verification file or meta tag. Never fabricate a token.
3. Submit https://souravbayen.netlify.app/sitemap.xml.
4. Inspect the homepage and other canonical pages, then request indexing where appropriate. Indexing and rankings are not guaranteed.

## Hosting and migration
Netlify builds from main; publish directory is the repository root (.). No build command is needed. Keep the existing GitHub Pages site accessible with canonical links pointing to Netlify, or configure a permanent redirect if the old host supports one. A canonical link is a signal, not a redirect. Do not block the old pages from crawling merely to force migration.

The share link, QR code, vCard and language translation links use the primary Netlify URL. The original CV.pdf is preserved; inspect any embedded PDF links separately if needed. If the primary host changes again, update all seven pages, sitemap.xml, robots.txt, and portfolio-tools.js, then verify the new Search Console property.

The developer's own portfolio URL is independent and is intentionally preserved.
