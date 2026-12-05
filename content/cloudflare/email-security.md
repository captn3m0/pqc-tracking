---
title: Cloudflare Email Security
description: SMTP connections made and received by Cloudflare Email Security in MX deployments.
vendor: Cloudflare
website: https://developers.cloudflare.com/cloudflare-one/email-security/
reviewed: 2026-12-05
---

Cloudflare Email Security can sit in front of a mail provider as the MX for a domain. It then receives mail from senders and delivers it onward, acting as SMTP server on one side and SMTP client on the other.

Email Routing is a separate Cloudflare product and is not covered by the statements below.

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) on inbound and outbound SMTP connections, by default, when the other mail server supports it. Since 2026-08-17.[^1]
- Applies to all Email Security packages: Advantage, Enterprise, and Enterprise + PhishGuard.[^1]
- Authentication: classical. Cloudflare lists signatures as "Not yet".[^2]
- Classical key agreement cannot be disabled. Peers without support "continue to connect with classical key exchange".[^1]

## Cryptographic operations

### SMTP connections in MX deployments

"Inbound MX connections and outbound delivery connections now negotiate the X25519MLKEM768 hybrid key agreement when the peer supports it".[^1] The connections use [TLS 1.3](/protocols/tls-1.3/) for this.[^2]

Cloudflare gives Google Workspace as an example of a provider that supports the hybrid group.[^1]

### Certificates on SMTP connections

The status table for Email Security lists signatures as "Not yet".[^2]

### Email Routing

Nothing first-party was found that states the key agreement or DKIM signing algorithm used by Email Routing (checked 2026-12-05).

## Versions

| Change | Date | Source |
|---|---|---|
| Hybrid key agreement on inbound and outbound SMTP in MX deployments | 2026-08-17 |[^1] |

## Configuration

### Enabling PQC

Nothing to enable: "Support is backwards compatible and enabled automatically for all customers."[^1]

### Disabling classical algorithms

Not possible. No setting is documented that refuses mail servers without the hybrid group (checked 2026-12-05). "Senders and receivers that do not yet advertise post-quantum key agreement continue to connect with classical key exchange."[^1]

## Vendor commitments

Cloudflare's company-wide target, made 2026-12-03, is for all products to be "fully post-quantum" in 2027.[^3] There is no commitment specific to Email Security.

## References

[^1]: Cloudflare Docs changelog, "Post-quantum key exchange for MX deployments", 2026-08-17. https://developers.cloudflare.com/changelog/post/2026-08-17-post-quantum-key-exchange-mx/ (accessed 2026-12-05).
[^2]: Cloudflare Docs, "PQC in Cloudflare products", Cloudflare Email Security. https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/ (accessed 2026-12-05).
[^3]: Cloudflare Blog, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027", 2026-12-03. https://blog.cloudflare.com/project-quantum-leap/ (accessed 2026-12-05).
