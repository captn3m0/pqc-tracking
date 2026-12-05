---
title: Apple
description: Hybrid TLS key agreement on Apple operating systems since version 26, iMessage PQ3 since 2024, and CryptoKit ML-KEM and ML-DSA APIs.
vendor: Apple
website: https://support.apple.com/guide/security/welcome/web
---

Apple's [platform security documentation](https://support.apple.com/guide/security/welcome/web) describes how iOS, iPadOS, macOS, watchOS, tvOS and visionOS protect data, including their network connections, messaging and developer cryptography APIs.

Apps using URLSession or the Network framework advertise hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) by default in [TLS 1.3](https://support.apple.com/en-us/122756) from iOS 26, iPadOS 26, macOS Tahoe 26 and visionOS 26; see [Platforms](/apple/platforms/). iMessage uses [PQ3](https://security.apple.com/blog/imessage-pq3/), a hybrid of P-256 and ML-KEM, since iOS 17.4 and macOS 14.4, with classical [ECDSA P-256](/algorithms/ecdsa-p256/) signatures; see [iMessage](/apple/imessage/). [Apple's summary](https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web) says "Apple is adopting hybrid cryptography" and also covers IKEv2 VPN, SSH on macOS 26 and iPhone to Apple Watch connections. [CryptoKit](https://developer.apple.com/documentation/cryptokit/mlkem768) offers [ML-DSA](/algorithms/ml-dsa/) APIs to developers, but no post-quantum certificates in TLS are documented. No setting to turn off classical key agreement and no dated Apple commitment on further migration were found.

## Cryptographic operations

- TLS: Apple devices are clients; "TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3", with [X25519MLKEM768 in `supported_groups` and a key share](https://support.apple.com/en-us/122756).
- CryptoKit exposes ML-KEM-768, ML-KEM-1024, X-Wing, [ML-DSA-65 and ML-DSA-87 from OS version 26.0](https://developer.apple.com/documentation/cryptokit/mlkem768). Secure Enclave key types: see [Secure Enclave](/apple/secure-enclave/).
- The Platform Security guide: quantum-secure encryption in the native VPN client and IKEv2 APIs in iOS 26 and the other 26 releases; upgraded SSH key exchange in macOS 26; ML-KEM key exchanges between iPhone and Apple Watch in iOS 26 and watchOS 26; no [algorithms named](https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web). See [IKEv2](/protocols/ikev2/) and [SSH](/protocols/ssh/).

## Vendor commitments

- 2026-12-03, joint statement: Google's post lists Apple among signatories (see [US joint statement](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)): ["We strongly support the guidance issued by the U.S. government urging organizations to move to the algorithms in the National Institute of Standards and Technology (NIST) Post-Quantum Cryptography (PQC) standards and to accelerate the migration as soon as possible."](https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/)
- 2024-02-21, iMessage: PQ3 ["will fully replace the existing protocol within all supported conversations this year."](https://security.apple.com/blog/imessage-pq3/)
- 2024-02-21, authentication: "we will continue to assess the need for post-quantum authentication"; no date.

## Proofs

```proof
apple-https
```
