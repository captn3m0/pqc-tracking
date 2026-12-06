---
title: S/MIME and CMS
description: Where post-quantum encryption and signatures fit into S/MIME email and the Cryptographic Message Syntax.
alternate_urls: /cms, /s-mime
---

[S/MIME](https://www.rfc-editor.org/rfc/rfc8551.html) signs and encrypts email using the Cryptographic Message Syntax (CMS), which is also used for signed files and documents. Senders sign with a private key and encrypt to the recipient's public key, both certified by an [X.509](/x509/) certificate, today with [RSA](/rsa/) or [ECDSA](/ecdsa-p256/).

The IETF has standards for all the pieces: [ML-KEM](/ml-kem/) encryption, [ML-DSA](/ml-dsa/) and [SLH-DSA](/slh-dsa/) signatures, and composite ML-DSA, which pairs ML-DSA with a classical signature. Composite ML-KEM is in the RFC Editor queue. Library support has started, but no mail client has said it supports any of them.

## Standardisation

| Document | Status | What it adds |
|---|---|---|
| [RFC 9629](https://www.rfc-editor.org/rfc/rfc9629.html) | {green}RFC, 2024-08 | `KEMRecipientInfo`, the way CMS carries any KEM |
| [RFC 9936](https://www.rfc-editor.org/rfc/rfc9936.html) | {green}RFC, 2026-03 | ML-KEM-512, -768 and -1024 encryption |
| [RFC 9882](https://www.rfc-editor.org/rfc/rfc9882.html) | {green}RFC, 2025-10 | ML-DSA-44, -65 and -87 signatures |
| [RFC 9814](https://www.rfc-editor.org/rfc/rfc9814.html) | {green}RFC, 2025-07 | SLH-DSA signatures |
| [RFC 10082](https://www.rfc-editor.org/rfc/rfc10082.html) | {green}RFC, 2026-11 | Composite ML-DSA with RSA, ECDSA and EdDSA |
| [draft-ietf-lamps-cms-composite-kem](https://datatracker.ietf.org/doc/draft-ietf-lamps-cms-composite-kem/) | {orange}Draft 04, 2026-10-15; RFC Editor queue | ML-KEM combined with RSA-OAEP, ECDH, X25519 or X448 |
| [CA/Browser Forum SMC013](https://cabforum.org/2025/07/02/ballot-smc-013/) | {green}Adopted 2025-08-22 | Lets public CAs issue ML-DSA and ML-KEM S/MIME certificates, not hybrid |

## Implementations

| Software | State | Detail |
|---|---|---|
| [OpenSSL](/openssl/) `cms` | {green}Supported | Signing with ML-DSA since 3.5.0 (2025-04-08); `KEMRecipientInfo` and ML-KEM since [3.6.0](https://github.com/openssl/openssl/blob/master/CHANGES.md) (2025-10-01) |
| [Bouncy Castle](/bouncy-castle/) | {green}Supported | KEMs in CMS since [Java 1.79](https://bouncycastle.org/resources/latest-nist-pqc-standards-and-more-bouncy-castle-java-1-79/) (2024-10-31); ML-DSA and SLH-DSA in CMS since [Java 1.81 and .NET 2.6.1](https://www.bouncycastle.org/resources/bouncy-castle-releases-java-1-81-and-c-net-2-6-1/) (2025-06-09) |
| [GnuPG](/gnupg/) `gpgsm` | {orange}In progress | ML-DSA signing and verification ([T8517](https://dev.gnupg.org/T8517)) and ML-KEM with ECC encryption ([T8541](https://dev.gnupg.org/T8541)) are listed for [2.5.25](https://github.com/gpg/gnupg/blob/master/NEWS), which is not released |
| Outlook, Apple Mail, Thunderbird | {grey}Nothing published | No post-quantum S/MIME support is stated |
