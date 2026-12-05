---
title: Apple
description: Hybrid TLS key agreement on Apple operating systems since version 26, iMessage PQ3 since 2024, and CryptoKit ML-KEM and ML-DSA APIs.
vendor: Apple
website: https://support.apple.com/guide/security/welcome/web
reviewed: 2026-12-05
---

Apple makes iOS, iPadOS, macOS, watchOS, tvOS and visionOS, plus services such as iMessage. This page is the overview. Details are on [Platforms](/apple/platforms/) and [iMessage](/apple/imessage/).

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is advertised by default in TLS 1.3 from iOS 26, iPadOS 26, macOS Tahoe 26 and visionOS 26, for apps using URLSession or Network framework.[^1][^2]
- iMessage uses PQ3, a hybrid of P-256 elliptic curve keys and ML-KEM (Apple calls it Kyber), since iOS 17.4 and macOS 14.4. Message signatures stay classical [ECDSA P-256](/algorithms/ecdsa-p256/).[^3]
- Apple's own summary: "Apple is adopting hybrid cryptography". It also covers VPN (IKEv2), SSH on macOS 26 and iPhone to Apple Watch connections.[^2]
- Authentication: CryptoKit offers [ML-DSA](/algorithms/ml-dsa/) APIs for developers; Apple does not document post-quantum certificates in TLS (checked 2026-12-05).[^2][^4]
- No setting to disable classical key agreement is documented (checked 2026-12-05).
- No dated Apple commitment on further migration was found (checked 2026-12-05).

## Cryptographic operations

### TLS and HTTPS

Apple devices are TLS clients. Apple says "TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3", and the ClientHello includes X25519MLKEM768 in `supported_groups` with a key share.[^1] See [Platforms](/apple/platforms/).

### Messaging

iMessage PQ3 combines classical and post-quantum keys for key establishment and rekeying; see [iMessage](/apple/imessage/).

### Developer APIs

CryptoKit exposes ML-KEM-768, ML-KEM-1024, X-Wing, ML-DSA-65 and ML-DSA-87 from OS version 26.0.[^4]

### Other protocols

The Platform Security guide says Apple added quantum-secure encryption to the native VPN client and the IKEv2 APIs in iOS 26 and the 26 releases of the other platforms; upgraded SSH key exchange in macOS 26; and added ML-KEM key exchanges between iPhone and Apple Watch in iOS 26 and watchOS 26. It names no algorithms for these.[^2] See [IKEv2](/protocols/ikev2/) and [SSH](/protocols/ssh/).

## Vendor commitments

- **2026-12-03, joint statement.** Google's post lists Apple among the signatories of a statement, quoted on [US joint statement](/guidance/us-joint-statement-2026-12/): "We strongly support the guidance issued by the U.S. government urging organizations to move to the algorithms in the National Institute of Standards and Technology (NIST) Post-Quantum Cryptography (PQC) standards and to accelerate the migration as soon as possible."[^5]
- **2024-02-21, iMessage.** "As we gain operational experience with PQ3 at the massive global scale of iMessage, it will fully replace the existing protocol within all supported conversations this year."[^3]
- **2024-02-21, authentication.** "we will continue to assess the need for post-quantum authentication". No date.[^3]

## Proofs

```proof
apple-https
```

## References

[^1]: Apple Support, "Prepare your network for quantum-secure encryption in TLS", published 2026-06-18. https://support.apple.com/en-us/122756 (accessed 2026-12-05)
[^2]: Apple Platform Security, "Quantum-secure cryptography in Apple operating systems", published 2026-01-28. https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web (accessed 2026-12-05)
[^3]: Apple Security Research, "iMessage with PQ3: The new state of the art in quantum-secure messaging at scale", 2024-02-21. https://security.apple.com/blog/imessage-pq3/ (accessed 2026-12-05)
[^4]: Apple Developer Documentation, CryptoKit: `MLKEM768`, `MLKEM1024`, `MLDSA65`, `MLDSA87`, `XWingMLKEM768X25519`. https://developer.apple.com/documentation/cryptokit/mlkem768 (accessed 2026-12-05; platform availability read from the documentation's JSON at https://developer.apple.com/tutorials/data/documentation/cryptokit/mlkem768.json)
[^5]: Google, "Supporting the U.S. government's guidance on post-quantum cryptography", 2026-12-03, listing Apple among signatories. https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/ (accessed 2026-12-05)
