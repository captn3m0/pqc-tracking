---
title: Certificate Transparency
description: Where post-quantum signatures fit into Certificate Transparency logs and SCTs, and what Chrome's log policy says about them.
alternate_urls: /ct, /sct
---

Certificate Transparency (CT) is a set of public, append-only logs of issued certificates, so that mis-issuance can be found. A log answers each submitted certificate with a Signed Certificate Timestamp (SCT), a promise to include it that is signed with the log's key, and the SCT travels with the certificate. [RFC 6962](https://www.rfc-editor.org/rfc/rfc6962.html) has logs sign with ECDSA P-256 or RSA. CT is part of the [Web PKI](/web-pki/).

No post-quantum log signature exists. Chrome's [log policy](https://googlechrome.github.io/CertificateTransparency/log_policy.html) says that logs must not accept roots with post-quantum or composite keys such as [ML-DSA](/ml-dsa/) or [SLH-DSA](/slh-dsa/), and that from 2026-12-15 they must reject submissions whose chain uses them. [Merkle Tree Certificates](/merkle-tree-certificates/) are the planned route: Chrome says in its [post](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/) that "transparency is a fundamental property of issuance".

## Standardisation

| Document | Status | What it adds |
|---|---|---|
| [RFC 6962](https://www.rfc-editor.org/rfc/rfc6962.html) | {green}RFC, 2013-06; Experimental | Logs, SCTs and the HTTP API |
| [RFC 9162](https://www.rfc-editor.org/rfc/rfc9162.html) | {green}RFC, 2021-12; Experimental | Version 2.0, obsoletes RFC 6962; algorithm agility, `transparency_info` TLS extension |
| [static-ct-api](https://c2sp.org/static-ct-api) | {grey}status not stated, C2SP specification | Logs served as static tiles over HTTP; formerly the Sunlight API |
| Post-quantum log keys | {grey}nothing published | |

## Logs and Merkle Tree Certificates

- Chrome requires new log applicants to follow [static-ct-api v1.1.0](https://googlechrome.github.io/CertificateTransparency/log_policy.html), and accepts RFC 6962 logs only from applicants before 2027-01-01. [Let's Encrypt](/lets-encrypt/) is [retiring its RFC 6962 logs](https://letsencrypt.org/2025/08/14/rfc-6962-logs-eol) for static ones.
- Two SCTs add to the authentication size: with ML-DSA-44 they and a leaf signature [come to 7,260 bytes](https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/09/), which Merkle Tree Certificates avoid by building logging into issuance.
- The [Chrome post](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/) says MTC "shares significant architectural similarities with CT", and its Phase 2 invites CT log operators to help bootstrap public MTCs.
