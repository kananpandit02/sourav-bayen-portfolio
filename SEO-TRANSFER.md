# SEO and ownership transfer

The six HTML pages contain unique page titles, descriptions, canonical links, Open Graph and Twitter metadata. The homepage contains ProfilePage and Person structured data, with the supplied LinkedIn profile.

## After transferring this repository
1. Accept the transfer in the new owner's account and confirm GitHub Pages publishes main from / (root).
2. Open the new website and verify all six pages and CV.pdf.
3. Replace the current base URL (https://kananpandit02.github.io/sourav-bayen-portfolio/) in the six HTML files and sitemap.xml with the actual new Pages URL. The trailing slash is required. All navigation and local image/PDF links remain relative. Check any portfolio hyperlink embedded in CV.pdf separately; it may need updating if present.
4. Confirm the canonical links, structured-data IDs and social image URLs point to the new address.
5. Verify the new URL-prefix property in Google Search Console using its supplied HTML verification file or meta tag. Do not remove verification after setup.
6. Submit the new sitemap.xml and request indexing of the homepage. Add the new website link to Sourav's LinkedIn and YouTube profiles where appropriate.
7. Check indexing using Search Console. Indexing and name-search rankings are not guaranteed.

The project sitemap works under the repository path. A robots.txt inside a project subdirectory is not the host-root robots.txt, so no misleading project-level robots configuration has been added. The HTML pages explicitly permit indexing. No verification token is fabricated.
