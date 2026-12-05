---
title: Cloudflare Email Security
description: SMTP connections made and received by Cloudflare Email Security in MX deployments.
vendor: Cloudflare
website: https://developers.cloudflare.com/cloudflare-one/email-security/
reviewed: 2026-12-05
---

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) on inbound and outbound SMTP connections, by default, when the other mail server supports it. Since 2026-08-17.[^1]
- Applies to all Email Security packages: Advantage, Enterprise, and Enterprise + PhishGuard.[^1]
- Authentication: classical. Cloudflare lists signatures as "Not yet".[^2]
- Classical key agreement cannot be disabled. Peers without support "continue to connect with classical key exchange".[^1]

{: .target }
> All Cloudflare products are to be "fully post-quantum" in 2027; nothing specific to Email Security.[^3]

## Cryptographic operations

- **SMTP in MX deployments:** [TLS 1.3](/protocols/tls-1.3/); Google Workspace is Cloudflare's example of a supporting provider.[^1][^2]
- **Email Routing:** separate product, not covered; no first-party statement of its key agreement or DKIM algorithm (checked 2026-12-05).

## Versions

| Change | Date | Source |
|---|---|---|
| Hybrid key agreement on inbound and outbound SMTP in MX deployments | 2026-08-17 |[^1] |

## Configuration

- Enabling: nothing to do; "enabled automatically for all customers".[^1]
- Disabling classical: no setting refuses servers without the hybrid group (checked 2026-12-05).[^1]

## References

[^1]: Cloudflare Docs changelog, "Post-quantum key exchange for MX deployments", 2026-08-17. https://developers.cloudflare.com/changelog/post/2026-08-17-post-quantum-key-exchange-mx/ (accessed 2026-12-05).
[^2]: Cloudflare Docs, "PQC in Cloudflare products", Cloudflare Email Security. https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/ (accessed 2026-12-05).
[^3]: Cloudflare Blog, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027", 2026-12-03. https://blog.cloudflare.com/project-quantum-leap/ (accessed 2026-12-05).
