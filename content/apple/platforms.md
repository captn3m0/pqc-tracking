---
title: Apple platforms
description: TLS hybrid key agreement via URLSession and Network framework, CryptoKit ML-KEM, X-Wing and ML-DSA, and Safari, from OS version 26.
vendor: Apple
website: https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web
---

[Apple's platform cryptography](https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web) covers the TLS stack that apps get through URLSession and the Network framework, and the CryptoKit library that developers call directly.

Hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default in TLS 1.3 from iOS 26, iPadOS 26, macOS Tahoe 26 and visionOS 26 for apps using URLSession or the Network framework. The Platform Security guide gives the same for tvOS 26 and watchOS 26.[^1][^2][^3] CryptoKit from 26.0 has [ML-KEM](/algorithms/ml-kem/) 768 and 1024, X-Wing (ML-KEM-768 with X25519), ML-DSA-65 and ML-DSA-87, which an application has to call itself.[^3][^4] Safari "and other built-in apps" are "rolling out" support, with no version given, and custom networking stacks do not get it automatically.[^2] No setting to disable classical key agreement is documented (checked 2026-12-05).

{: .guidance }
> Apps need nothing beyond URLSession or Network framework; servers must support X25519MLKEM768.[^2]

## Cryptographic operations

- TLS client ([TLS 1.3](/protocols/tls-1.3/)): "The ClientHello message from iOS 26, iPadOS 26, macOS Tahoe 26, and visionOS 26 devices will include X25519MLKEM768 in the supported_groups extension ... along with a corresponding key share in the key_share extension. Servers can select X25519MLKEM768 if they support it, or use another group advertised in the ClientHello message."[^1]
- Platform Security guide: enabled by default in URLSession and Network frameworks "for all systems services and apps that use them"; "Systems support quantum encryption only when they connect to supporting servers."[^3]
- WWDC25: enabled by default "for the recommended networking APIs, URLSession, and Network.framework"; "Custom networking stacks can be more challenging to upgrade."[^2]
- Apple warns devices "may fail to connect to some legacy servers due to an incorrect TLS implementation that fails to read large ClientHello messages."[^1]
- Test from macOS Tahoe 26; a supporting server returns `Negotiated TLS key exchange group (name): X25519MLKEM768`:[^1]

```
nscurl --tls-diagnostics https://test.example
```

- No post-quantum certificate verification in TLS is documented; certificate authentication is classical as far as the sources say (checked 2026-12-05).[^1][^3]
- Safari: WWDC25 says built-in apps such as "Safari, Weather, and Maps, are also rolling out support"; Safari release notes were not checked (checked 2026-12-05).[^2]
- CryptoKit types, each introduced at 26.0 on iOS, iPadOS, Mac Catalyst, macOS, tvOS, visionOS and watchOS:[^4]

| Type | Job | Kind |
|---|---|---|
| `MLKEM768`, `MLKEM1024` | key encapsulation | pure |
| `XWingMLKEM768X25519` | key encapsulation | hybrid |
| `MLDSA65`, `MLDSA87` ([ML-DSA](/algorithms/ml-dsa/)) | signature | pure |

- Apple recommends hybrid: "For quantum-secure signing, you should use Post-quantum Hybrid Signatures"; the ML-DSA API "can be used to build post-quantum hybrid signatures at the application code level", so the app builds the hybrid; ML-KEM and ML-DSA have Secure Enclave support.[^2] ML-DSA-44 is not listed (checked 2026-12-05).[^4]

## Versions

| Change | Version | Source |
|---|---|---|
| X25519MLKEM768 advertised in TLS 1.3 | iOS 26, iPadOS 26, macOS Tahoe 26, visionOS 26 (tvOS 26 and watchOS 26 per the Platform Security guide) |[^1][^3] |
| CryptoKit ML-KEM, X-Wing, ML-DSA | 26.0 |[^4] |
| `nscurl --tls-diagnostics` group check | macOS Tahoe 26 |[^1] |
| Quantum-secure VPN, IKEv2 APIs | iOS 26 and the other 26 releases |[^3] |
| SSH key exchange upgrade | macOS 26 |[^3] |

## Disabling classical algorithms

- No setting removes classical groups or requires hybrid key agreement (checked 2026-12-05); servers without support continue to work.[^1][^3]

## Vendor commitments

- None dated beyond the shipped versions (checked 2026-12-05); see [Apple](/apple/) for the 2026-12-03 joint statement.

## References

[^1]: Apple Support, "Prepare your network for quantum-secure encryption in TLS", published 2026-06-18. https://support.apple.com/en-us/122756 (accessed 2026-12-05)
[^2]: Apple Developer, WWDC25 session 314, "Get ahead with quantum-secure cryptography". https://developer.apple.com/videos/play/wwdc2025/314/ (accessed 2026-12-05)
[^3]: Apple Platform Security, "Quantum-secure cryptography in Apple operating systems", published 2026-01-28. https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web (accessed 2026-12-05)
[^4]: Apple Developer Documentation, CryptoKit types. https://developer.apple.com/documentation/cryptokit/mlkem768 and https://developer.apple.com/documentation/cryptokit/mldsa65 (accessed 2026-12-05; platform availability read from https://developer.apple.com/tutorials/data/documentation/cryptokit/mlkem768.json and the matching mlkem1024, mldsa65, mldsa87 and xwingmlkem768x25519 files)
