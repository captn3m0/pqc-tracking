---
title: BoringSSL
description: Google's fork of OpenSSL, used in Chrome, Android and other software that bundles it.
vendor: Google
website: https://boringssl.googlesource.com/boringssl/
purl: pkg:github/google/boringssl
---

[BoringSSL](https://boringssl.googlesource.com/boringssl/) is Google's fork of OpenSSL, used in Chrome, Android and other software that bundles it. It has no numbered releases, so a program gets whatever the commit it was built from supports.

[ML-DSA](/algorithms/ml-dsa/) was added on [2024-08-19](https://github.com/google/boringssl/commit/0ba200173353b3f9a3527254eb16903b93170342) and [ML-KEM](/algorithms/ml-kem/) on [2024-08-21](https://github.com/google/boringssl/commit/500fa1f9d274d06ddfc112e1815ad5dc5ce92234); the hybrid TLS group [X25519MLKEM768](/algorithms/x25519mlkem768/) followed on [2024-08-27](https://github.com/google/boringssl/commit/7fb4d3da5082225c7180267e9daad291887ce982), and the pure group `MLKEM1024` on [2025-08-12](https://github.com/google/boringssl/commit/d89a16e005d0370cbaaf8a4dd155f415ad96488a).

X25519MLKEM768 has been in the default TLS group list since [2026-07-09](https://github.com/google/boringssl/commit/e748facbaa5ef6e53aa51c68328e2b2245325e72). Before that a program had to ask for it, as Chrome did. ML-DSA certificates and `MLKEM1024` are still opt-in.

To use only post-quantum groups, the program passes `SSL_GROUP_X25519_MLKEM768` (and optionally `SSL_GROUP_MLKEM1024`) to `SSL_CTX_set1_group_ids`.
