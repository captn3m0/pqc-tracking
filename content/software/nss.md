---
title: NSS
description: Network Security Services, the cryptographic library from Mozilla used by Firefox and many Linux tools.
vendor: Mozilla
website: https://firefox-source-docs.mozilla.org/security/nss/index.html
purl: pkg:generic/nss
---

[NSS](https://firefox-source-docs.mozilla.org/security/nss/index.html), short for Network Security Services, is Mozilla's cryptographic library. Firefox and many Linux tools use it.

[ML-KEM](/algorithms/ml-kem/)-768 and the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/), which NSS calls `mlkem768x25519`, were added in [3.105](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_105.html) (2024-09-26), after a pre-standard Xyber768d00 in [3.97](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_97.html) (2024-01-22). [3.118](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_118.html) (2025-11-18) added `secp256r1mlkem768`, `secp384r1mlkem1024` and [ML-DSA](/algorithms/ml-dsa/) signing and verification, with keys from [3.116](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_116.html) (2025-09-11). No NSS bug mentions [SLH-DSA](/algorithms/slh-dsa/).

`mlkem768x25519` has been the default since 3.118 (2025-11-18): "Make mlkem768x25519 the default." The other two hybrids are in the default group table. The pure `MLKEM1024` group, added in [3.126](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_126.html) (2026-07-17), is off by policy, and ML-DSA schemes need a PKCS#11 token providing `CKM_ML_DSA`.

To leave only the hybrid group, pass only `ssl_grp_kem_mlkem768x25519` to [`SSL_NamedGroupConfig`](https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/lib/ssl/ssl.h).
