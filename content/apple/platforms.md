---
title: Apple platforms
description: TLS hybrid key agreement via URLSession and Network framework, CryptoKit ML-KEM, X-Wing and ML-DSA, and Safari, from OS version 26.
vendor: Apple
website: https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web
reviewed: 2026-12-05
---

This page covers the operating systems as TLS clients and as a source of cryptographic APIs. iMessage is on [iMessage](/apple/imessage/). Overview: [Apple](/apple/).

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is default in TLS 1.3 from iOS 26, iPadOS 26, macOS Tahoe 26 and visionOS 26, for connections made through URLSession or Network framework.[^1][^2]
- Apple's Platform Security guide gives the same for tvOS 26 and watchOS 26.[^3]
- CryptoKit from 26.0: [ML-KEM](/algorithms/ml-kem/) 768 and 1024, X-Wing (hybrid ML-KEM-768 with X25519), ML-DSA-65 and ML-DSA-87. All need the application to call them.[^3][^4]
- Safari "and other built-in apps" are described as "rolling out" support; no version is given.[^2]
- Classical key agreement: no setting to disable it is documented (checked 2026-12-05).
- Custom networking stacks that do not use URLSession or Network framework do not get it automatically.[^2]

## Cryptographic operations

### TLS client

Apple is the client in [TLS 1.3](/protocols/tls-1.3/). Key agreement is hybrid. "The ClientHello message from iOS 26, iPadOS 26, macOS Tahoe 26, and visionOS 26 devices will include X25519MLKEM768 in the supported_groups extension ... along with a corresponding key share in the key_share extension. Servers can select X25519MLKEM768 if they support it, or use another group advertised in the ClientHello message."[^1]

The Platform Security guide: "Apple supports quantum-secure encryption in TLS in the developer networking APIs URLSession and Network frameworks in iOS 26, iPadOS 26, macOS 26, tvOS 26, and watchOS 26. These APIs enable it by default for all systems services and apps that use them." It adds: "Systems support quantum encryption only when they connect to supporting servers."[^3]

WWDC25 session "Get ahead with quantum-secure cryptography": "Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems, for the recommended networking APIs, URLSession, and Network.framework." Of apps that use their own stack: "Custom networking stacks can be more challenging to upgrade."[^2]

Compatibility: Apple warns that devices "may fail to connect to some legacy servers due to an incorrect TLS implementation that fails to read large ClientHello messages."[^1]

To test a server from macOS Tahoe 26:[^1]

```
nscurl --tls-diagnostics https://test.example
```

A server with support returns `Negotiated TLS key exchange group (name): X25519MLKEM768`.[^1]

No post-quantum certificate verification in TLS is documented, so certificate authentication is classical as far as the sources say (checked 2026-12-05).[^1][^3]

### Safari

WWDC25: "Apple built-in apps that handle sensitive user data, such as Safari, Weather, and Maps, are also rolling out support for quantum-secure encryption in TLS."[^2] The Safari release notes were not checked, so no Safari version is stated (checked 2026-12-05).

### CryptoKit

The CryptoKit documentation lists these types, each introduced at 26.0 on iOS, iPadOS, Mac Catalyst, macOS, tvOS, visionOS and watchOS: `MLKEM768`, `MLKEM1024`, `XWingMLKEM768X25519`, `MLDSA65` and `MLDSA87`.[^4]

| Type | Job | Kind |
|---|---|---|
| `MLKEM768`, `MLKEM1024` | key encapsulation | pure |
| `XWingMLKEM768X25519` | key encapsulation | hybrid |
| `MLDSA65`, `MLDSA87` ([ML-DSA](/algorithms/ml-dsa/)) | signature | pure |

Apple's recommendation is hybrid: "For quantum-secure signing, you should use Post-quantum Hybrid Signatures." The session says the ML-DSA API "can be used to build post-quantum hybrid signatures at the application code level", so the hybrid is built by the app, and that both ML-KEM and ML-DSA have Secure Enclave support.[^2] CryptoKit's ML-DSA-44 type is not listed (checked 2026-12-05).[^4]

## Versions

| Change | Version | Source |
|---|---|---|
| X25519MLKEM768 advertised in TLS 1.3 | iOS 26, iPadOS 26, macOS Tahoe 26, visionOS 26 (tvOS 26 and watchOS 26 per the Platform Security guide) |[^1][^3] |
| CryptoKit ML-KEM, X-Wing, ML-DSA | 26.0 |[^4] |
| `nscurl --tls-diagnostics` group check | macOS Tahoe 26 |[^1] |
| Quantum-secure VPN, IKEv2 APIs | iOS 26 and the other 26 releases |[^3] |
| SSH key exchange upgrade | macOS 26 |[^3] |

## Configuration

### Enabling PQC

None for apps using URLSession or Network framework. Servers must support it.[^2]

### Disabling classical algorithms

No setting is documented that removes classical groups or requires hybrid key agreement (checked 2026-12-05).[^1][^3] Apple's article says servers without support continue to work.[^1]

## Vendor commitments

None dated beyond the shipped versions (checked 2026-12-05). See [Apple](/apple/) for the 2026-12-03 joint statement.

## References

[^1]: Apple Support, "Prepare your network for quantum-secure encryption in TLS", published 2026-06-18. https://support.apple.com/en-us/122756 (accessed 2026-12-05)
[^2]: Apple Developer, WWDC25 session 314, "Get ahead with quantum-secure cryptography". https://developer.apple.com/videos/play/wwdc2025/314/ (accessed 2026-12-05)
[^3]: Apple Platform Security, "Quantum-secure cryptography in Apple operating systems", published 2026-01-28. https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web (accessed 2026-12-05)
[^4]: Apple Developer Documentation, CryptoKit types. https://developer.apple.com/documentation/cryptokit/mlkem768 and https://developer.apple.com/documentation/cryptokit/mldsa65 (accessed 2026-12-05; platform availability read from https://developer.apple.com/tutorials/data/documentation/cryptokit/mlkem768.json and the matching mlkem1024, mldsa65, mldsa87 and xwingmlkem768x25519 files)
