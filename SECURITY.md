# Security and maintenance

## Scope
This is a public static portfolio, not a private student platform. Do not store API keys, access tokens, passwords, payment details, student records or private documents in the repository or browser scripts.

## Hosting protections
The root _headers file configures Netlify response headers:
- nosniff prevents MIME-type guessing.
- SAMEORIGIN and CSP frame-ancestors 'self' restrict cross-origin framing.
- CSP base-uri 'self' restricts injected base URLs.
- strict-origin-when-cross-origin limits cross-site referrer details.
- Permissions-Policy disables camera, geolocation, payments and USB while allowing same-origin microphone and fullscreen for existing features.

The CSP is intentionally limited; it does not yet restrict all scripts or network requests. Existing inline scripts, third-party services, optional AI workers and the embedded CV require compatibility testing before deploying a strict policy. Verify HTTPS redirects and actual HSTS behavior in Netlify; do not assume repository headers are live until checked.

## Operational security
Enable MFA/passkeys for GitHub and Netlify accounts, use least-privilege access and restrict production deploy permissions. Require review before merging changes where account settings allow. Keep recovery codes private. Review dependency/CDN updates and pinned versions, monitor deploys, retain backups and rotate any exposed secrets. Do not treat the public repository as private storage. Review consent and licensing of published media.

## Further hardening
Inventory scripts, styles, worker and network destinations. Move inline scripts into reviewed external files and test a stricter CSP in report-only mode before enforcement. Preserve PDF viewing, voice, soundtrack, QR, translation and optional AI features. Consider platform rate limiting and abuse monitoring where appropriate. Review DOM HTML insertion sinks and ensure untrusted input is rendered as text or sanitized. Perform authorized vulnerability testing on a staging deployment, not disruptive production scans.

## Verification
After deploying, inspect response headers for the homepage and other HTML pages, e.g. curl -I https://souravbayen.netlify.app/. Verify HTTPS, navigation, CV, chatbot voice, fullscreen, external tools and optional workers. Run existing regression tests. A source review and security headers do not guarantee absence of vulnerabilities.

## Reporting
Report suspected vulnerabilities privately to the repository owner via GitHub private vulnerability reporting if enabled, or an established private contact channel. Include affected URL, impact and safe reproduction steps. Do not post credentials or sensitive personal data in public issues. Do not perform denial-of-service tests or access other users' data.

References:
- https://docs.netlify.com/manage/routing/headers/
- https://secure-headers-project.owasp.org/best-practices/
