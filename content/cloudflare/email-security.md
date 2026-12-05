---
title: Cloudflare Email Security
description: SMTP connections made and received by Cloudflare Email Security in MX deployments.
vendor: Cloudflare
website: https://developers.cloudflare.com/cloudflare-one/email-security/
---

[Cloudflare Email Security](https://developers.cloudflare.com/cloudflare-one/email-security/) filters inbound and outbound mail for phishing and other threats, and connects to other mail servers over SMTP.

Since 2026-08-17 it uses hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) key agreement by default on inbound and outbound SMTP connections when the other mail server supports it, in all packages: Advantage, Enterprise, and [Enterprise + PhishGuard](https://developers.cloudflare.com/changelog/post/2026-08-17-post-quantum-key-exchange-mx/). Classical key agreement cannot be disabled, and peers without support "continue to connect with classical key exchange". Authentication is classical, and Cloudflare lists signatures as ["Not yet"](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/).

{: .target }
> All Cloudflare products are to be "fully post-quantum" in 2027; [nothing specific to Email Security](https://blog.cloudflare.com/project-quantum-leap/).

## Cryptographic operations

- **SMTP in MX deployments:** [TLS 1.3](/protocols/tls-1.3/); Google Workspace is [Cloudflare's example of a supporting provider](https://developers.cloudflare.com/changelog/post/2026-08-17-post-quantum-key-exchange-mx/).
- **Email Routing:** separate product, not covered; no first-party statement of its key agreement or DKIM algorithm.

## Versions

| Change | Date | Source |
|---|---|---|
| Hybrid key agreement on inbound and outbound SMTP in MX deployments | 2026-08-17 | [release notes](https://developers.cloudflare.com/changelog/post/2026-08-17-post-quantum-key-exchange-mx/) |

## Configuration

- Enabling: nothing to do; ["enabled automatically for all customers"](https://developers.cloudflare.com/changelog/post/2026-08-17-post-quantum-key-exchange-mx/).
- Disabling classical: no setting refuses servers without the hybrid group.
