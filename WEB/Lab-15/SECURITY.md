# Lab 15 Written Tasks

## Lab Task 2: Security headers added by helmet

| Header | What it protects against |
| --- | --- |
| Content-Security-Policy | Restricts where scripts/styles may load from, reducing XSS impact. |
| X-Content-Type-Options: nosniff | Stops browsers guessing a file type, preventing MIME-sniffing attacks. |
| X-Frame-Options / frame-ancestors | Prevents the page being framed by other sites (clickjacking). |
| Strict-Transport-Security | Forces HTTPS so traffic cannot be downgraded to plain HTTP. |
| Referrer-Policy | Limits how much URL information leaks to other sites. |
| X-DNS-Prefetch-Control | Controls DNS prefetching to reduce information leakage. |
| Cross-Origin-Opener-Policy | Isolates the browsing context from cross-origin windows. |
| Cross-Origin-Resource-Policy | Limits which origins may embed this resource. |

Verify them in browser DevTools: Network tab, select a response, read Response Headers.

## Lab Task 3: OWASP Top 10 mapping

| Vulnerability covered in this lab | OWASP Top 10 category |
| --- | --- |
| Weak password storage (plain text) | A02: Cryptographic Failures |
| NoSQL injection | A03: Injection |
| Cross-site scripting (XSS) | A03: Injection |
| CORS misconfiguration | A05: Security Misconfiguration |
| Missing rate limiting on login | A07: Identification and Authentication Failures |

One category not covered here to research: **A01: Broken Access Control** -
for example, a staff user calling an admin-only delete endpoint (Lab 12
already guards this with a role check, which is exactly this category).
