---
title: OCSP
description: Where post-quantum signatures fit into the Online Certificate Status Protocol, and why OCSP is being phased out on the public web.
alternate_urls: /ocsp-stapling
---

The Online Certificate Status Protocol ([OCSP](https://www.rfc-editor.org/rfc/rfc6960.html)) lets a client ask whether a certificate has been revoked. The reply is signed, either by the CA that issued the certificate or by a responder it has delegated to, and the client checks that signature. A server can fetch its own response and send it in the [TLS](/tls-1.3/) handshake, which is called stapling ([RFC 6066](https://www.rfc-editor.org/rfc/rfc6066.html)).

OCSP responses are signed with classical algorithms such as [RSA](/rsa/) or [ECDSA](/ecdsa-p256/). No OCSP-specific post-quantum document is published. [RFC 9881](https://www.rfc-editor.org/rfc/rfc9881.html) and [RFC 9909](https://www.rfc-editor.org/rfc/rfc9909.html) set the [ML-DSA](/ml-dsa/) and [SLH-DSA](/slh-dsa/) identifiers for certificates and [CRLs](/crl/), and the draft for [Merkle Tree Certificates](/merkle-tree-certificates/) lets a CA's cosigner key sign OCSP responses directly. OCSP itself is on its way out on the public web.

## Phase-out

- The CA/Browser Forum ballot [SC-063](https://cabforum.org/2023/07/14/ballot-sc063v4-make-ocsp-optional-require-crls-and-incentivize-automation/) made OCSP optional for CAs and required [CRLs](/crl/).
- [Let's Encrypt](/lets-encrypt/) switched off its OCSP responders on [2025-08-06](https://letsencrypt.org/2024/12/05/ending-ocsp) and serves revocation data only as CRLs.
- Chrome [does not generally make online OCSP or CRL checks](https://www.chromium.org/Home/chromium-security/crlsets/). Firefox replaced OCSP with CRLite [in version 137](https://hacks.mozilla.org/2025/08/crlite-fast-private-and-comprehensive-certificate-revocation-checking-in-firefox/).

## Standardisation

| Document | Status | What it adds |
|---|---|---|
| [RFC 6960](https://www.rfc-editor.org/rfc/rfc6960.html) | {green}RFC, 2013-06 | OCSP; responses signed by the CA or a delegated responder |
| [RFC 9881](https://www.rfc-editor.org/rfc/rfc9881.html) | {green}RFC, 2025-10 | ML-DSA in certificates and CRLs |
| [draft-ietf-plants-merkle-tree-certs-09](https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/09/) | {orange}draft, 2026-12-02 | CA cosigner key may sign OCSP `ResponseData` |
| Post-quantum OCSP profile | {grey}nothing published | |

## Response size

The [Merkle Tree Certificates draft](https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/09/) gives an ML-DSA-44 signature as 2,420 bytes. A response signed with ML-DSA carries that much signature, and a stapled response adds it to every handshake.
