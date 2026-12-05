---
title: Apple Secure Enclave
description: Key types the Secure Enclave can generate and use through the Security framework and CryptoKit, with ML-KEM and ML-DSA from OS version 26.0.
vendor: Apple
website: https://developer.apple.com/documentation/cryptokit/secureenclave
---

The [Secure Enclave](https://developer.apple.com/documentation/cryptokit/secureenclave) is the separate processor in Apple devices that generates and holds private keys so that apps can use them without reading them.

Through the Security framework it documents only NIST P-256 keys, for [signatures and ECDH key agreement](https://developer.apple.com/documentation/security/protecting-keys-with-the-secure-enclave). CryptoKit's `SecureEnclave` has `P256` since iOS 13.0 and macOS 10.15, and `MLKEM768`, `MLKEM1024`, `MLDSA65` and `MLDSA87` since 26.0 on every platform. These are pure [ML-KEM](/algorithms/ml-kem/) and [ML-DSA](/algorithms/ml-dsa/) types with no hybrid type, though Apple says the ML-DSA API ["can be used to build post-quantum hybrid signatures at the application code level"](https://developer.apple.com/documentation/cryptokit/secureenclave). No Apple document found ties these key types to passkeys, SSH or Apple Pay, and App Attest keys are in the [Secure Enclave with no algorithm named](https://developer.apple.com/documentation/authenticationservices/supporting-passkeys). No setting to disable P-256 Secure Enclave keys is documented, because the app chooses the type.

{: .blocked }
> The Security framework article says the Secure Enclave "works only with NIST P-256 elliptic curve keys"; no [ML-KEM or ML-DSA `SecKey` type is documented](https://developer.apple.com/documentation/security/item-attribute-keys-and-values).

## Key types

| API | Type | Job | Kind | Since |
|---|---|---|---|---|
| `SecKey`, `kSecAttrTokenIDSecureEnclave` | `kSecAttrKeyTypeECSECPrimeRandom`, 256 bits | signature, ECDH | classical, [ECDSA P-256](/algorithms/ecdsa-p256/) | iOS 9.0, iPadOS 9.0, macOS 10.12, tvOS 9.0, watchOS 2.0, [visionOS 1.0](https://developer.apple.com/documentation/security/ksecattrtokenidsecureenclave) |
| CryptoKit `SecureEnclave.P256` | `Signing`, `KeyAgreement` | signature, ECDH | classical | iOS 13.0, macOS 10.15, tvOS 13.0, watchOS 6.0, [visionOS 1.0](https://developer.apple.com/documentation/cryptokit/secureenclave) |
| CryptoKit `SecureEnclave.MLKEM768` | `PrivateKey` | key encapsulation | pure | [26.0](https://developer.apple.com/documentation/cryptokit/secureenclave/mlkem768) |
| CryptoKit `SecureEnclave.MLKEM1024` | `PrivateKey` | key encapsulation | pure | [26.0](https://developer.apple.com/documentation/cryptokit/secureenclave/mlkem768) |
| CryptoKit `SecureEnclave.MLDSA65` | `PrivateKey` | signature | pure | [26.0](https://developer.apple.com/documentation/cryptokit/secureenclave/mldsa65) |
| CryptoKit `SecureEnclave.MLDSA87` | `PrivateKey` | signature | pure | [26.0](https://developer.apple.com/documentation/cryptokit/secureenclave/mldsa65) |

- "26.0" applies to iOS, iPadOS, Mac Catalyst, macOS, tvOS, visionOS and [watchOS as listed in the documentation](https://developer.apple.com/documentation/cryptokit/secureenclave/mlkem768).
- `MLKEM768.PrivateKey` has `generate()`, `publicKey`, `dataRepresentation` and `decapsulate(_:)`; `MLDSA65.PrivateKey` has `publicKey` and `signature(for:)`, also with a [`context:` argument](https://developer.apple.com/documentation/cryptokit/secureenclave/mldsa65).
- The `SecureEnclave` namespace lists no ML-DSA-44, no X-Wing type, no [P-384 and no Curve25519 type](https://developer.apple.com/documentation/cryptokit/secureenclave).
- `SecureEnclave.isAvailable` reports whether the device supports Secure Enclave access.

### Security framework restrictions

- Hardware: ["Only iOS devices with an A7 or later processor, or a Mac with the Touch Bar and Touch ID or with an M1 or later processor support this feature."](https://developer.apple.com/documentation/security/protecting-keys-with-the-secure-enclave)
- "Can't encode preexisting keys. You must use the Secure Enclave to create the keys."
- The `privateKeyUsage` access control flag is needed for signing; without it key generation succeeds but signing fails.

## Uses built on it

| Use | What Apple documents | State |
|---|---|---|
| Passkeys | The [`supporting-passkeys`](https://developer.apple.com/documentation/authenticationservices/supporting-passkeys) page names no algorithm or Secure Enclave; see [WebAuthn](/protocols/webauthn/) | not documented |
| SSH keys | No Apple developer page on Secure Enclave SSH keys found; see [SSH](/protocols/ssh/) | not documented |
| App Attest | "The device automatically stores the associated private key in the Secure Enclave"; [algorithm not named](https://developer.apple.com/documentation/devicecheck/establishing-your-app-s-integrity) | not documented |
| Apple Pay | No first-party page was fetched | not documented |

## Hybrid use

- WWDC25 session 314: ["The ML-DSA API can be used to build post-quantum hybrid signatures at the application code level."](https://developer.apple.com/videos/play/wwdc2025/314/)
- The same session says X-Wing and ML-DSA "both ... have Secure Enclave support", but the [`SecureEnclave` namespace documents no X-Wing type](https://developer.apple.com/documentation/cryptokit/secureenclave).
- See [Apple platforms](/apple/platforms/) for the non-Secure-Enclave CryptoKit types `XWingMLKEM768X25519`, `MLKEM768` and `MLDSA65`.

## Vendor commitments

- None dated for the Secure Enclave or keychain; see [Apple](/apple/).
