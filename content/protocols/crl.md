---
title: Certificate revocation lists
description: Where post-quantum signatures fit into X.509 certificate revocation lists, and how browsers avoid fetching them.
alternate_urls: /crls
---

A certificate revocation list (CRL), defined in [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html), is a list of revoked certificate serial numbers. It is signed by the CA, or by a CRL issuer the CA has delegated to, and the certificate points to where it is published. It replaces [OCSP](/ocsp/) for CAs that no longer run responders, such as [Let's Encrypt](/lets-encrypt/).

CRLs can already be signed with post-quantum algorithms. [RFC 9881](https://www.rfc-editor.org/rfc/rfc9881.html) defines [ML-DSA](/ml-dsa/) for X.509 certificates and CRLs, and [RFC 9909](https://www.rfc-editor.org/rfc/rfc9909.html) does the same for [SLH-DSA](/slh-dsa/). See [X.509](/x509/) for which software supports them. Public CAs are not affected yet, because Chrome has [no immediate plan](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/) to add post-quantum X.509 certificates to its root store; see [Web PKI](/web-pki/).

## Standardisation

| Document | Status | What it adds |
|---|---|---|
| [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) | {green}RFC, 2008-05 | The CRL profile, signed by the CA or a CRL issuer |
| [RFC 9881](https://www.rfc-editor.org/rfc/rfc9881.html) | {green}RFC, 2025-10 | ML-DSA identifiers for certificates and CRLs |
| [RFC 9909](https://www.rfc-editor.org/rfc/rfc9909.html) | {green}RFC, 2025-12 | SLH-DSA identifiers for certificates and CRLs |

RFC 9909 warns that "Large CRLs might also exceed the size limits of HSM signing operations when using Pure SLH-DSA."

## Browsers and short-lived certificates

- Chrome [does not generally fetch CRLs](https://www.chromium.org/Home/chromium-security/crlsets/). It ships CRLSets, built from CRLs the CAs disclose, and these block revoked certificates in emergencies.
- Firefox has used [CRLite](https://hacks.mozilla.org/2025/08/crlite-fast-private-and-comprehensive-certificate-revocation-checking-in-firefox/) by default on desktop since version 137. It downloads a compact set of every revoked certificate found in [Certificate Transparency](/certificate-transparency/) logs.
- Let's Encrypt's [six-day certificates](https://letsencrypt.org/2025/01/16/6-day-and-ip-certs), generally available since 2026-01-15, carry no OCSP or CRL URLs, so there is nothing to sign or fetch.
- The [Merkle Tree Certificates draft](https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/09/) lets a CA's cosigner key sign a CRL directly.
