---
title: Web PKI
description: Certificates for public websites, and how post-quantum authentication is planned to reach them.
---

The Web PKI is the system of certification authorities (CAs) and browser root stores that lets a browser authenticate a public website. It covers authentication only, while key agreement is negotiated in [TLS](/protocols/tls-1.3/). The statements here are about Chrome, because its documents were the ones read, and are drawn from the [Chrome Root Program](https://blog.google/security/keeping-https-connections-safe-in-chrome/) page.

No publicly trusted post-quantum certificates are in production use in Chrome. [Chrome will not add](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/) traditional X.509 certificates containing post-quantum algorithms to its root store, and will use [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/) instead. For private PKIs, [ML-DSA in X.509](https://www.rfc-editor.org/rfc/rfc9881.html) is standardised and Chrome supports it for private hierarchies [from Chrome 150](https://googlechrome.github.io/chromerootprogram/cqrp/testing/). Other root programmes are not yet covered here.

{: .target }
> 2027: Chrome's plan puts public Merkle Tree Certificates in 2027.

{: .target }
> 2027-03-15: Chrome intends to stop trusting CA keys that use [ECDSA P-256](/algorithms/ecdsa-p256/).

## Post-quantum options

- **Chain**: one connection has several signatures, each with its own algorithm: the handshake signature, the CA signature, any intermediate CA signatures and the Certificate Transparency log signatures.
- **Standardised**: [RFC 9881](https://www.rfc-editor.org/rfc/rfc9881.html) defines [ML-DSA](/algorithms/ml-dsa/) in X.509 certificates, and [RFC 9909](https://www.rfc-editor.org/rfc/rfc9909.html) defines [SLH-DSA](/algorithms/slh-dsa/).
- **Public web**: Chrome "has [no immediate plan](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/) to add traditional X.509 certificates containing post-quantum cryptography to the Chrome Root Store". The route is Merkle Tree Certificates, an [Internet-Draft at revision -09](https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/09/) dated 2026-12-02.
- **Private PKI**: "[Beginning in Chrome 150](https://googlechrome.github.io/chromerootprogram/cqrp/testing/), Chrome supports ML-DSA in private PKI hierarchies."
- **Site keys**: [draft-ietf-tls-mldsa-06](https://datatracker.ietf.org/doc/draft-ietf-tls-mldsa/06/) defines ML-DSA for the TLS handshake signature. Chrome's testing page says there is no key restriction on test subscriber certificates.
- [The Chromium roadmap](https://www.chromium.org/Home/chromium-security/post-quantum-auth-roadmap/) treats CA signature and site key as separate steps: Stage 3 "does not trust any classical CAs" but "still allows classical TLS keys (in certificates signed by PQ CAs)".

## Downgrade and enforcement

{: .blocked }
> [A site cannot enforce post-quantum authentication](https://www.chromium.org/Home/chromium-security/post-quantum-auth-roadmap/) for itself today, because a CRQC can still compromise a trusted classical CA's key and forge a certificate for the site.

The roadmap says this is true "no matter what CA https://example.com actually uses". It describes four stages, without dates, as "not a precise specification but a rough outline":

1. Add post-quantum options without removing classical ones.
2. Let individual sites opt in, with an HSTS-like `Require-Post-Quantum` response header, "as a stopgap measure until Stage 3".
3. Require a post-quantum PKI: trust only post-quantum CAs, for all sites.
4. Require post-quantum TLS keys, "a far-future stage".

[Chrome's February 2026 post](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/) says its Phase 3 "will also introduce the ability for sites to opt in to downgrade protections".
