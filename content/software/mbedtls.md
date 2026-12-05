---
title: Mbed TLS
description: TLS and X.509 library for embedded systems, with its cryptography in the TF-PSA-Crypto project.
vendor: Mbed TLS project
website: https://github.com/Mbed-TLS/mbedtls
purl: pkg:github/Mbed-TLS/mbedtls
---

[Mbed TLS](https://github.com/Mbed-TLS/mbedtls) is a TLS and X.509 library for embedded systems. Its cryptography lives in the TF-PSA-Crypto project.

[TLS 1.3](/protocols/tls-1.3/) key agreement is classical. The header's group table lists X25519, secp256r1, secp256k1, secp384r1, X448, secp521r1, brainpool and finite-field groups, with no ML-KEM or hybrid, and authentication is classical too (checked 2026-12-05).[^3][^4] Pure ML-DSA-87 exists at the PSA driver dispatch layer in TF-PSA-Crypto. It is off by default, experimental, and "is not yet exposed to applications", with no TLS or X.509 use.[^2][^5] [ML-KEM](/algorithms/ml-kem/) has been requested, and a maintainer said on 2026-05-25 that it will follow mldsa-native, with no date.[^6]

{: .target }
> The roadmap lists "ML-DSA - Initial support" under 2026 CQ2 and "ML-KEM Support" under "Future", on "very rough estimates".[^8]

## Mitigation

There is no post-quantum setting to turn on in Mbed TLS. A product that needs hybrid key agreement can build against a different TLS library, such as [wolfSSL](/software/wolfssl/) or [OpenSSL](/software/openssl/) 3.5 or later.

## References

[^2]: TF-PSA-Crypto release tf-psa-crypto-1.3.0, 2026-11-16. https://github.com/Mbed-TLS/TF-PSA-Crypto/releases/tag/tf-psa-crypto-1.3.0 (accessed 2026-12-05)
[^3]: Mbed TLS `include/mbedtls/ssl.h` at commit ae4c2b2 (`MBEDTLS_SSL_IANA_TLS_GROUPS_INFO`, `mbedtls_ssl_conf_groups`). https://github.com/Mbed-TLS/mbedtls/blob/ae4c2b2532fee699f4b2d24011b87fc275e5f2de/include/mbedtls/ssl.h (accessed 2026-12-05)
[^4]: Mbed TLS repository code search for "mlkem", zero results, run through the GitHub search API. https://github.com/Mbed-TLS/mbedtls (accessed 2026-12-05)
[^5]: TF-PSA-Crypto `include/psa/crypto_config.h` at commit 4f3a7b3. https://github.com/Mbed-TLS/TF-PSA-Crypto/blob/4f3a7b3d8585eae8b56cecaea39e6aa5bdfd95a6/include/psa/crypto_config.h (accessed 2026-12-05)
[^6]: Mbed TLS issue 9803, "Any plans to support ML-DSA and ML-KEM?". https://github.com/Mbed-TLS/mbedtls/issues/9803 (accessed 2026-12-05)
[^8]: Mbed TLS roadmap. https://mbed-tls.readthedocs.io/en/latest/project/roadmap/ (accessed 2026-12-05)
