---
title: Android
description: Post-quantum signatures in the Android platform, including the Android 17 ML-DSA statement, Keystore and Play app signing.
vendor: Google
website: https://developer.android.com/
---

[Android](https://developer.android.com/) is Google's mobile operating system, and this page covers its platform signing and key storage and the TLS stack that apps use.

Announced on 2026-03-25, Android 17 integrates [ML-DSA](/algorithms/ml-dsa/) in Android Verified Boot, KeyMint certificate chains and Android Keystore, which exposes ML-DSA-65 and ML-DSA-87. Google Play will generate hybrid signature blocks that combine classical and ML-DSA keys, and key encapsulation is on the roadmap for KeyMint, Key Attestation and [Remote Key Provisioning with no algorithm named](https://blog.google/security/security-for-the-quantum-era-implementing-post-quantum-cryptography-in-android/). For TLS from apps, upstream Conscrypt supports hybrid X25519MLKEM768 and pure MLKEM1024 as named groups but enables only X25519, P-256 and P-384 by default, and Android's documentation does not [say which platform release offers them](https://github.com/google/conscrypt/blob/dbd45d1b1d69eaacaa2027660ea857a43b230e28/README.md). An app can set the named-group list, but no [platform-wide setting is documented](https://github.com/google/conscrypt/blob/dbd45d1b1d69eaacaa2027660ea857a43b230e28/CAPABILITIES.md).

{: .progress }
> "Android 17 marks the first phase of Android's post-quantum transition."

## Cryptographic operations

- Verified boot and attestation: "The AVB library is integrating the Module-Lattice-Based Digital Signature Algorithm (ML-DSA)."; KeyMint chains let devices "securely prove their state to relying parties"; the Trusted Execution Environment work ["can now generate and verify post-quantum signatures"](https://blog.google/security/security-for-the-quantum-era-implementing-post-quantum-cryptography-in-android/). Parameter sets for boot and attestation are not named.
- Keystore: "Android 17 updates Android Keystore to natively support ML-DSA ... The SDK exposes both ML-DSA-65, and ML-DSA-87" via `KeyPairGenerator`, with signatures created "entirely within the device's secure hardware".
- App signing: the platform "will verify PQC signatures over APKs"; Play App Signing "will let developers automatically generate 'hybrid' signature blocks that combine classical and PQC keys". During the Android 17 cycle Play generates ML-DSA keys for new apps and opted-in existing apps; later developers choose their own keys; Play will prompt upgrades "at least every two years". Play App Signing keys are held in Cloud KMS; see [Google Cloud](/google/cloud/).
- TLS from apps: Conscrypt is ["a Java Security Provider"](https://github.com/google/conscrypt/blob/dbd45d1b1d69eaacaa2027660ea857a43b230e28/README.md) using BoringSSL ([BoringSSL](/software/boringssl/)). Its capabilities file lists settable named groups (`SSLParameters::setNamedGroups` or `jdk.tls.namedGroups`): `X25519`, `P-256`, `P-384`, `P-521`, `X25519MLKEM768`, `X25519Kyber768Draft00`, `MLKEM1024`; ["`X25519`, `P-256` and `P-384` are enabled by default."](https://github.com/google/conscrypt/blob/dbd45d1b1d69eaacaa2027660ea857a43b230e28/CAPABILITIES.md)
- So upstream [X25519MLKEM768](/algorithms/x25519mlkem768/) (hybrid) is available and needs configuration; `MLKEM1024` is pure. Android ships Conscrypt via [Mainline and may differ from that commit](https://github.com/google/conscrypt/blob/dbd45d1b1d69eaacaa2027660ea857a43b230e28/README.md).
- The Android cryptography and Android 17 behavior-changes pages [do not mention ML-KEM or post-quantum TLS](https://developer.android.com/privacy-and-security/cryptography). Google Cloud's 2026-12-04 post lists "devices (Android)" among places protected in transit, [without algorithms or versions](https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now). The release that added each group is not stated.
- Whether TLS refuses servers without a hybrid group when an app restricts itself to hybrid groups is not documented.

## Versions

| Change | Version | Source |
|---|---|---|
| ML-DSA in Verified Boot, KeyMint chains, Keystore | Android 17; testing "starting in the next Android 17 beta", general availability "in the Android 17 production release" (as stated 2026-03-25) | [announcement](https://blog.google/security/security-for-the-quantum-era-implementing-post-quantum-cryptography-in-android/) |
| Play-generated ML-DSA signing keys | "during the Android 17 release cycle" | [announcement](https://blog.google/security/security-for-the-quantum-era-implementing-post-quantum-cryptography-in-android/) |

- Not checked: whether Android 17 has shipped or each item reached production.

## Vendor commitments

- 2026-03-25, no date: ["Our roadmap further integrates post-quantum key encapsulation into KeyMint, Key Attestation and Remote Key Provisioning."](https://blog.google/security/security-for-the-quantum-era-implementing-post-quantum-cryptography-in-android/)
- 2026-03-25: Google's 2029 target is on the [Google](/google/) page; its example of ongoing commitments: ["Android 17 is integrating PQC digital signature protection using ML-DSA"](https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/).
