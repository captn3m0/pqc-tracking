---
title: liboqs and oqs-provider
description: Open Quantum Safe C library of post-quantum algorithms and its OpenSSL 3 provider.
vendor: Open Quantum Safe (Post-Quantum Cryptography Alliance)
website: https://openquantumsafe.org/
purl: pkg:github/open-quantum-safe/liboqs
---

[liboqs](https://openquantumsafe.org/) is a C library of post-quantum algorithms, and oqs-provider is its provider for [OpenSSL](/software/openssl/) 3. Both are Open Quantum Safe projects, and both say they are for experimentation, not production use.

liboqs updated [ML-KEM](/algorithms/ml-kem/) to the final standard in [0.11.0](https://github.com/open-quantum-safe/liboqs/releases/tag/0.11.0) (2024-09-26), keeping pre-standard Kyber until 0.12.0, and [ML-DSA](/algorithms/ml-dsa/) in [0.12.0](https://github.com/open-quantum-safe/liboqs/releases/tag/0.12.0) (2024-12-09). [SLH-DSA](/algorithms/slh-dsa/) was added in [0.15.0](https://github.com/open-quantum-safe/liboqs/releases/tag/0.15.0) (2025-11-14). liboqs has no TLS and no hybrids; oqs-provider supplies hybrid groups such as [X25519MLKEM768](/algorithms/x25519mlkem768/) to OpenSSL.

Nothing is on by default: liboqs builds every algorithm unless told otherwise, and oqs-provider must be activated in `openssl.cnf` or with `-provider oqsprovider`. On OpenSSL 3.5 or later it [hides](https://github.com/open-quantum-safe/oqs-provider/issues/871) any algorithm OpenSSL's own provider already implements.

TLS group lists belong to OpenSSL, so restrict key agreement with `Groups` in `openssl.cnf` or `-groups`.
