---
title: Kerberos
description: Where post-quantum algorithms fit into Kerberos, the network authentication protocol behind Active Directory.
alternate_urls: /krb5, /pkinit
---

Kerberos is mostly symmetric: tickets and session keys come from a key distribution centre (KDC) that shares a secret with every user and service. Public-key cryptography appears in two places. [PKINIT](https://www.rfc-editor.org/rfc/rfc4556.html) (RFC 4556) lets a user log in with a certificate, for example on a smart card, and the reply key comes from Diffie-Hellman or RSA. SPAKE pre-authentication, [RFC 9588](https://datatracker.ietf.org/doc/rfc9588/), runs a password-based exchange in an elliptic-curve group, with `edwards25519` as the baseline.

No post-quantum Kerberos standard exists. The working group draft [draft-ietf-kitten-pkinit-pqc](https://datatracker.ietf.org/doc/draft-ietf-kitten-pkinit-pqc/) adds [ML-KEM](/ml-kem/) key establishment to PKINIT. Neither MIT krb5 nor Heimdal has a published issue or pull request for it, and Microsoft has not said when Windows will get it.

## Standardisation

| Document | Status | What it adds |
|---|---|---|
| [RFC 4556](https://www.rfc-editor.org/rfc/rfc4556.html) | {red}classical, 2006-06 | PKINIT with Diffie-Hellman and RSA |
| [RFC 9588](https://datatracker.ietf.org/doc/rfc9588/) | {red}classical, 2024-08 | SPAKE pre-authentication |
| [draft-ietf-kitten-pkinit-pqc](https://datatracker.ietf.org/doc/draft-ietf-kitten-pkinit-pqc/) | {orange}draft 00, 2026-11-30; working group draft | ML-KEM key establishment for PKINIT, with ML-DSA or composite signatures recommended for the KDC |
| [draft-ietf-kitten-pkinit-crypto-deprec](https://datatracker.ietf.org/doc/draft-ietf-kitten-pkinit-crypto-deprec/) | {orange}draft 00, 2026-11-17; working group draft | Deprecates RSA key transport, 1024-bit Diffie-Hellman and SHA-1 in PKINIT |

The first version of the post-quantum draft, [draft-bokovoy-kitten-pkinit-pqc-02](https://datatracker.ietf.org/doc/draft-bokovoy-kitten-pkinit-pqc/), is dated 2026-09-30.

## Implementations

| Software | Post-quantum PKINIT |
|---|---|
| MIT krb5 | {grey}nothing published |
| Heimdal | {grey}nothing published |
| Windows and Active Directory | {grey}not stated; Microsoft's [post-quantum Windows post](https://techcommunity.microsoft.com/blog/microsoft-security-blog/new-windows-features-to-secure-today%E2%80%99s-data-in-a-post-quantum-world/4523370) says the roadmap extends to "authentication scenarios including TLS and Kerberos" and gives no detail |

On Active Directory, certificate issuance has moved first: [ML-DSA](/ml-dsa/) certificates from AD CS on Windows Server 2025 were generally available as of 2026-05, and ML-KEM is planned later. See [Microsoft](/microsoft/).
