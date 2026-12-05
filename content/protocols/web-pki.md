---
title: Web PKI
description: Certificates for public websites, and how post-quantum authentication is planned to reach them.
reviewed: 2026-12-05
---

## Summary

- The Web PKI is the system of certification authorities (CAs) and browser root stores that lets a browser authenticate a public website; it concerns authentication only, while key agreement is negotiated in [TLS](/protocols/tls-1.3/).
- No publicly trusted post-quantum certificates are in production use in Chrome, which will not add traditional X.509 certificates containing post-quantum algorithms to its root store and will use [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/) instead.[^1][^2]
- For private PKIs, ML-DSA in X.509 is standardised and Chrome supports it for private hierarchies from Chrome 150.[^2][^4]
- Statements here are about Chrome because its documents were the ones read; other root programmes are not yet covered. Dates and quotations are on the [Chrome Root Program](https://blog.google/security/keeping-https-connections-safe-in-chrome/) page.

{: .target }
> 2027: Chrome's plan puts public Merkle Tree Certificates in 2027.[^1][^2]

{: .target }
> 2027-03-15: Chrome intends to stop trusting CA keys that use [ECDSA P-256](/algorithms/ecdsa-p256/).[^3]

## Post-quantum options

- **Chain**: one connection has several signatures, each with its own algorithm: the handshake signature, the CA signature, any intermediate CA signatures and the Certificate Transparency log signatures.
- **Standardised**: RFC 9881 defines [ML-DSA](/algorithms/ml-dsa/) in X.509 certificates, and RFC 9909 defines [SLH-DSA](/algorithms/slh-dsa/).[^4][^5]
- **Public web**: Chrome "has no immediate plan to add traditional X.509 certificates containing post-quantum cryptography to the Chrome Root Store".[^1] The route is Merkle Tree Certificates, an Internet-Draft at revision -09 dated 2026-12-02.[^6]
- **Private PKI**: "Beginning in Chrome 150, Chrome supports ML-DSA in private PKI hierarchies."[^2]
- **Site keys**: draft-ietf-tls-mldsa-06 defines ML-DSA for the TLS handshake signature.[^7] Chrome's testing page says there is no key restriction on test subscriber certificates.[^2]
- The Chromium roadmap treats CA signature and site key as separate steps: Stage 3 "does not trust any classical CAs" but "still allows classical TLS keys (in certificates signed by PQ CAs)".[^8]

## Downgrade and enforcement

{: .blocked }
> A site cannot enforce post-quantum authentication for itself today, because a CRQC can still compromise a trusted classical CA's key and forge a certificate for the site.[^8]

The roadmap says this is true "no matter what CA https://example.com actually uses". It describes four stages, without dates, as "not a precise specification but a rough outline":[^8]

1. Add post-quantum options without removing classical ones.
2. Let individual sites opt in, with an HSTS-like `Require-Post-Quantum` response header, "as a stopgap measure until Stage 3".
3. Require a post-quantum PKI: trust only post-quantum CAs, for all sites.
4. Require post-quantum TLS keys, "a far-future stage".

Chrome's February 2026 post says its Phase 3 "will also introduce the ability for sites to opt in to downgrade protections".[^1]

## References

[^1]: Google, [Cultivating a robust and efficient quantum-safe HTTPS](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/), 2026-02-27. Accessed 2026-12-05.
[^2]: Chrome Root Program, [Chrome Quantum-resistant Root Program: Testing Instructions](https://googlechrome.github.io/chromerootprogram/cqrp/testing/), last updated 2026-12-04. Accessed 2026-12-05.
[^3]: Google, [Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/), 2026-12-03. Accessed 2026-12-05.
[^4]: [RFC 9881](https://www.rfc-editor.org/rfc/rfc9881.html), Algorithm Identifiers for ML-DSA in the Internet X.509 PKI, October 2025. Accessed 2026-12-05.
[^5]: [RFC 9909](https://www.rfc-editor.org/rfc/rfc9909.html), Algorithm Identifiers for SLH-DSA in the Internet X.509 PKI, December 2025. Accessed 2026-12-05.
[^6]: [draft-ietf-plants-merkle-tree-certs-09](https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/09/), Merkle Tree Certificates, 2026-12-02. Accessed 2026-12-05.
[^7]: [draft-ietf-tls-mldsa-06](https://datatracker.ietf.org/doc/draft-ietf-tls-mldsa/06/), Use of ML-DSA in TLS 1.3, 2026-09-11. Accessed 2026-12-05.
[^8]: Chromium, [Post-Quantum HTTPS Authentication Roadmap](https://www.chromium.org/Home/chromium-security/post-quantum-auth-roadmap/), David Benjamin and Joe DeBlasio, 2026-02-27. Accessed 2026-12-05.
