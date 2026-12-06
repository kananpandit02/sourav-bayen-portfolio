# Developer handover — Portfolio V1.0

## Architecture

| File | Responsibility |
|---|---|
| index.html | Homepage, Academy marketing, preview, contact information |
| education.html, teaching.html, awards.html, research.html, gallery.html, cv.html | Academic pages |
| style.css | Shared responsive styles and animations |
| math.js | Navigation enhancement, math visuals and shared script loader |
| announcements.json / announcements.js | Announcement content / ticker, panel, bell and dismissal |
| academy-preview.js | Trailer, audio, demo dashboard, quiz, sharing and poster |
| portfolio-tools.js | Contact card, QR, translation, visitor counter |
| ask-sourav.js | Academic assistant and UI |
| sourav-offline.js, sourav-semantic.js | Assistant support |
| sourav-semantic-worker.js, sourav-generative-worker.js | Optional browser model workers |
| assets/ | Images, CV, logo and soundtrack |
| tests/*.cjs | Existing assistant regression tests |
| sitemap.xml, robots.txt | Search discovery |

No package installation or build is required. See README for local HTTP server setup.

## Maintenance

- Use a separate branch; obtain owner approval, review, test and merge into main.
- Keep all seven static navigation menus consistent; math.js guards against duplicate Academy injection.
- CSS is cumulative: inspect later overrides, mobile breakpoints and reduced-motion rules.
- Edit academic text in the relevant HTML page. Maintain headings, image alt text, titles, canonical URLs, structured data and approved personal information.
- For announcements, edit announcements.json. Unique id, title and active boolean are required. Optional fields: message, category, link, linkLabel, featured, floating, startsAt, endsAt. Use ISO dates with timezone. Only approved HTTP(S) links. Active items rotate about every 14 seconds; reserve floating for a featured item.
- Academy preview markup is in index.html under #sb-academy and #sba-experience. It is a concept, not a live student portal; early access is email-based. The Play Store link is a store preview.
- Trailer has ten five-second scenes in academy-preview.js. Changing duration requires updating scene indices, progress maximum, clock and announcement description. Current soundtrack is assets/sb-academy-trailer.mp3, starting 15 seconds in; intended excerpt ends at 65 seconds. Default volume 80%, with autoplay subject to browser restrictions and pause offscreen. Verify audio alignment, duration and license before replacing.
- Preserve the separate Academy application project; do not add student accounts or secrets to this static portfolio.
- When updating shared CSS/JS, increment cache query versions on every affected HTML page and the relevant dynamic script loader.
- For a new domain, update canonical URLs, metadata, sitemap, robots, portfolio-tools.js, Academy sharing/QR URLs and search console verification. See SEO-TRANSFER.md.
- Existing AI notes in SOURAV-AI-2.md describe optional model dependencies; inspect current implementation before changing models. Preserve grounded CV responses and explicit consent for optional model downloads.

## Release checklist

1. Run the local server and test all seven pages at 360, 390, 768, 1024 and 1440 px widths.
2. Run all existing regression files with Node: for each tests/*.cjs run node followed by its filename. Review failures, not just exit status.
3. Test navigation, announcement rotation and links, bell, close and pause controls, mobile menu, QR, CV, poster, quiz, dashboard, chatbot, scroll buttons and keyboard focus.
4. Test trailer playback, audio unlock, pause, replay, volume, fullscreen and offscreen pause; test reduced motion.
5. Inspect browser console and network failures on Chrome, Firefox and Safari/mobile equivalents. Test slow connection and optional CDN failures.
6. Verify production HTTPS and security headers; see SECURITY.md.
7. Netlify deploys main with publish directory "." and no build command. Verify deployment; use a previous known-good deploy or revert the relevant commit if necessary.
8. Preserve approvals and licenses. Do not publish credentials, private CV data or unrelated personal files.

## Known limitations

No backend, user authentication, payment system or registration database. External QR, visitor counter, translation and optional AI model services can fail independently. Static frontend and source documentation do not prove zero runtime errors or security vulnerabilities. Browser and deployment smoke tests remain required. V1.0 is a feature freeze, not a branch protection rule.
