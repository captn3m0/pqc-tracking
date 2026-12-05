---
title: Android
description: Post-quantum signatures in the Android platform, including the Android 17 ML-DSA statement, Keystore and Play app signing.
vendor: Google
website: https://developer.android.com/
reviewed: 2026-12-05
---

This page covers the Android platform: boot, attestation, Keystore and app signing. Chrome on Android is on the [Chrome](/google/chrome/) page. Company-wide dates are on [Google](/google/).

## Summary

- Signatures: Google announced on 2026-03-25 that Android 17 integrates [ML-DSA](/algorithms/ml-dsa/) in Android Verified Boot, in KeyMint certificate chains and in Android Keystore, which exposes ML-DSA-65 and ML-DSA-87.[^1]
- App signing: Google Play will generate hybrid signature blocks combining classical and ML-DSA keys.[^1]
- Key encapsulation is on the roadmap for KeyMint, Key Attestation and Remote Key Provisioning; no algorithm is named.[^1]
- TLS from apps: the upstream Conscrypt library, Android's default security provider, supports hybrid X25519MLKEM768 and pure MLKEM1024 as named groups but enables only X25519, P-256 and P-384 by default.[^6][^7] Android's own documentation does not say which platform release offers them (checked 2026-12-05).[^2][^3]
- Classical algorithms: the named-group list can be set by an app (see below); no platform-wide setting is documented (checked 2026-12-05). The APK signature scheme is described as hybrid.[^1]

## Cryptographic operations

### Verified boot and attestation

Android is the verifier at boot. "The AVB library is integrating the Module-Lattice-Based Digital Signature Algorithm (ML-DSA)." Remote Attestation: "By updating KeyMint's certificate chains to support quantum-resistant algorithms, devices can securely prove their state to relying parties".[^1] The post says the Trusted Execution Environment work "can now generate and verify post-quantum signatures".[^1] These are signature and authentication uses; the post does not name the parameter set for Verified Boot or for attestation chains (checked 2026-12-05).

### Android Keystore

"Android 17 updates Android Keystore to natively support ML-DSA ... The SDK exposes both ML-DSA-65, and ML-DSA-87, enabling developers to seamlessly integrate these using the standard KeyPairGenerator API." The keys are used for signatures. The post says the signatures can be created "entirely within the device's secure hardware".[^1]

### App signing

The platform "will verify PQC signatures over APKs". Through Play App Signing, "Google Play will let developers automatically generate 'hybrid' signature blocks that combine classical and PQC keys." During the Android 17 release cycle Google Play handles generation of ML-DSA signing keys for new apps and for existing apps that opt in. Later, developers will be able to choose their own classical and ML-DSA keys. Google Play will also prompt developers to upgrade signing keys "at least every two years".[^1] Play App Signing keys are held in Cloud KMS; see [Google Cloud](/google/cloud/).[^1]

### TLS key agreement from apps

Conscrypt is "a Java Security Provider" that "uses BoringSSL to provide cryptographic primitives and Transport Layer Security (TLS) for Java applications on Android and OpenJDK" (see [BoringSSL](/software/boringssl/)).[^6] Its capabilities file, at the commit in the reference, lists the named groups an application can set with `SSLParameters::setNamedGroups` or the system property `jdk.tls.namedGroups`: `X25519`, `P-256`, `P-384`, `P-521`, `X25519MLKEM768`, `X25519Kyber768Draft00` and `MLKEM1024`. "`X25519`, `P-256` and `P-384` are enabled by default."[^7]

So in upstream Conscrypt, [X25519MLKEM768](/algorithms/x25519mlkem768/) (hybrid) is available and needs configuration; the capabilities file does not list it among the defaults. `MLKEM1024` is a pure ML-KEM group. This is the upstream library; the Android platform ships Conscrypt through Mainline updates and may differ from that commit.[^6] The Android developer cryptography page and the Android 17 behavior changes page, fetched on 2026-12-05, do not mention ML-KEM or post-quantum TLS.[^2][^3] Google Cloud's post of 2026-12-04 lists "devices (Android)" among places Google protects data in transit with post-quantum cryptography, without algorithms or versions.[^4] Which Conscrypt or Android release added each group is not stated in these sources.

Because the group list is set per application or per system property, an app can restrict itself to hybrid groups; whether the TLS layer then refuses servers that do not offer one is not documented in the sources above.

## Versions

| Change | Version | Source |
|---|---|---|
| ML-DSA in Verified Boot, KeyMint chains, Keystore | Android 17; testing "starting in the next Android 17 beta", general availability "in the Android 17 production release" (as stated 2026-03-25) |[^1] |
| Play-generated ML-DSA signing keys | "during the Android 17 release cycle" |[^1] |

I did not check whether Android 17 has shipped or whether each item reached the production release.

## Vendor commitments

- **2026-03-25, Android 17.** "Android 17 marks the first phase of Android's post-quantum transition."[^1]
- **2026-03-25, no date.** "Our roadmap further integrates post-quantum key encapsulation into KeyMint, Key Attestation and Remote Key Provisioning."[^1]
- **2026-03-25, company timeline.** Google's 2029 target is on the [Google](/google/) page; the Android statement is the example Google gave of ongoing commitments: "Android 17 is integrating PQC digital signature protection using ML-DSA".[^5]

## References

[^1]: Android Security, "Security for the quantum era: Implementing post-quantum cryptography in Android", 2026-03-25. https://blog.google/security/security-for-the-quantum-era-implementing-post-quantum-cryptography-in-android/ (accessed 2026-12-05)
[^2]: Android Developers, "Cryptography". https://developer.android.com/privacy-and-security/cryptography (accessed 2026-12-05)
[^3]: Android Developers, "Behavior changes: all apps" for Android 17. https://developer.android.com/about/versions/17/behavior-changes-all (accessed 2026-12-05)
[^4]: Google Cloud Blog, "Moving to post-quantum cryptography: How enterprises can prepare now", 2026-12-04. https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now (accessed 2026-12-05)
[^5]: Google, "Quantum frontiers may be closer than they appear", 2026-03-25. https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/ (accessed 2026-12-05)
[^6]: Conscrypt, README, commit dbd45d1b1d69eaacaa2027660ea857a43b230e28. https://github.com/google/conscrypt/blob/dbd45d1b1d69eaacaa2027660ea857a43b230e28/README.md (accessed 2026-12-05)
[^7]: Conscrypt, CAPABILITIES.md, "Supported Named Groups", commit dbd45d1b1d69eaacaa2027660ea857a43b230e28. https://github.com/google/conscrypt/blob/dbd45d1b1d69eaacaa2027660ea857a43b230e28/CAPABILITIES.md (accessed 2026-12-05)
