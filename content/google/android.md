---
title: Android
description: Post-quantum signatures in the Android platform, including the Android 17 ML-DSA statement, Keystore and Play app signing.
vendor: Google
website: https://developer.android.com/
---

[Android](https://developer.android.com/) is Google's mobile operating system, and this page covers its platform signing and key storage and the TLS stack that apps use.

Announced on 2026-03-25, Android 17 integrates [ML-DSA](/algorithms/ml-dsa/) in Android Verified Boot, KeyMint certificate chains and Android Keystore, which exposes ML-DSA-65 and ML-DSA-87. Google Play will generate hybrid signature blocks that combine classical and ML-DSA keys, and key encapsulation is on the roadmap for KeyMint, Key Attestation and Remote Key Provisioning with no algorithm named.[^1] For TLS from apps, upstream Conscrypt supports hybrid X25519MLKEM768 and pure MLKEM1024 as named groups but enables only X25519, P-256 and P-384 by default, and Android's documentation does not say which platform release offers them.[^2][^3][^6][^7] An app can set the named-group list, but no platform-wide setting is documented (checked 2026-12-05).[^7]

{: .progress }
> "Android 17 marks the first phase of Android's post-quantum transition."[^1]

## Cryptographic operations

- Verified boot and attestation: "The AVB library is integrating the Module-Lattice-Based Digital Signature Algorithm (ML-DSA)."; KeyMint chains let devices "securely prove their state to relying parties"; the Trusted Execution Environment work "can now generate and verify post-quantum signatures".[^1] Parameter sets for boot and attestation are not named (checked 2026-12-05).
- Keystore: "Android 17 updates Android Keystore to natively support ML-DSA ... The SDK exposes both ML-DSA-65, and ML-DSA-87" via `KeyPairGenerator`, with signatures created "entirely within the device's secure hardware".[^1]
- App signing: the platform "will verify PQC signatures over APKs"; Play App Signing "will let developers automatically generate 'hybrid' signature blocks that combine classical and PQC keys". During the Android 17 cycle Play generates ML-DSA keys for new apps and opted-in existing apps; later developers choose their own keys; Play will prompt upgrades "at least every two years".[^1] Play App Signing keys are held in Cloud KMS; see [Google Cloud](/google/cloud/).[^1]
- TLS from apps: Conscrypt is "a Java Security Provider" using BoringSSL ([BoringSSL](/software/boringssl/)).[^6] Its capabilities file lists settable named groups (`SSLParameters::setNamedGroups` or `jdk.tls.namedGroups`): `X25519`, `P-256`, `P-384`, `P-521`, `X25519MLKEM768`, `X25519Kyber768Draft00`, `MLKEM1024`; "`X25519`, `P-256` and `P-384` are enabled by default."[^7]
- So upstream [X25519MLKEM768](/algorithms/x25519mlkem768/) (hybrid) is available and needs configuration; `MLKEM1024` is pure. Android ships Conscrypt via Mainline and may differ from that commit.[^6]
- The Android cryptography and Android 17 behavior-changes pages do not mention ML-KEM or post-quantum TLS.[^2][^3] Google Cloud's 2026-12-04 post lists "devices (Android)" among places protected in transit, without algorithms or versions.[^4] The release that added each group is not stated.
- Whether TLS refuses servers without a hybrid group when an app restricts itself to hybrid groups is not documented.

## Versions

| Change | Version | Source |
|---|---|---|
| ML-DSA in Verified Boot, KeyMint chains, Keystore | Android 17; testing "starting in the next Android 17 beta", general availability "in the Android 17 production release" (as stated 2026-03-25) |[^1] |
| Play-generated ML-DSA signing keys | "during the Android 17 release cycle" |[^1] |

- Not checked: whether Android 17 has shipped or each item reached production.

## Vendor commitments

- 2026-03-25, no date: "Our roadmap further integrates post-quantum key encapsulation into KeyMint, Key Attestation and Remote Key Provisioning."[^1]
- 2026-03-25: Google's 2029 target is on the [Google](/google/) page; its example of ongoing commitments: "Android 17 is integrating PQC digital signature protection using ML-DSA".[^5]

## References

[^1]: Android Security, "Security for the quantum era: Implementing post-quantum cryptography in Android", 2026-03-25. https://blog.google/security/security-for-the-quantum-era-implementing-post-quantum-cryptography-in-android/ (accessed 2026-12-05)
[^2]: Android Developers, "Cryptography". https://developer.android.com/privacy-and-security/cryptography (accessed 2026-12-05)
[^3]: Android Developers, "Behavior changes: all apps" for Android 17. https://developer.android.com/about/versions/17/behavior-changes-all (accessed 2026-12-05)
[^4]: Google Cloud Blog, "Moving to post-quantum cryptography: How enterprises can prepare now", 2026-12-04. https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now (accessed 2026-12-05)
[^5]: Google, "Quantum frontiers may be closer than they appear", 2026-03-25. https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/ (accessed 2026-12-05)
[^6]: Conscrypt, README, commit dbd45d1b1d69eaacaa2027660ea857a43b230e28. https://github.com/google/conscrypt/blob/dbd45d1b1d69eaacaa2027660ea857a43b230e28/README.md (accessed 2026-12-05)
[^7]: Conscrypt, CAPABILITIES.md, "Supported Named Groups", commit dbd45d1b1d69eaacaa2027660ea857a43b230e28. https://github.com/google/conscrypt/blob/dbd45d1b1d69eaacaa2027660ea857a43b230e28/CAPABILITIES.md (accessed 2026-12-05)
