---
title: Mbed TLS
description: TLS and X.509 library for embedded systems, with its cryptography in the TF-PSA-Crypto project.
vendor: Mbed TLS project
website: https://github.com/Mbed-TLS/mbedtls
purl: pkg:github/Mbed-TLS/mbedtls
---

[Mbed TLS](https://github.com/Mbed-TLS/mbedtls) is a TLS and X.509 library for embedded systems. Its cryptography lives in the TF-PSA-Crypto project.

No release has post-quantum key agreement or authentication in TLS. [ML-DSA](/algorithms/ml-dsa/)-87 exists at the PSA driver dispatch layer in TF-PSA-Crypto, off by default and experimental, and "is not yet exposed to applications", with no TLS or [X.509 use](https://github.com/Mbed-TLS/TF-PSA-Crypto/releases/tag/tf-psa-crypto-1.3.0). [ML-KEM](/algorithms/ml-kem/) has been requested, and a maintainer said on 2026-05-25 that it will follow mldsa-native, with no date. [The roadmap](https://mbed-tls.readthedocs.io/en/latest/project/roadmap/) lists "ML-DSA - Initial support" under 2026 CQ2 and "ML-KEM Support" under "Future", on "very rough estimates".

## Mitigation

There is no post-quantum setting to turn on in Mbed TLS. A product that needs hybrid key agreement can build against a different TLS library, such as [wolfSSL](/software/wolfssl/) or [OpenSSL](/software/openssl/) 3.5 or later.
