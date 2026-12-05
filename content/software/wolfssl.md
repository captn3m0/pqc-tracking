---
title: wolfSSL
description: Embedded-focused TLS and cryptography library from wolfSSL Inc.
vendor: wolfSSL
website: https://www.wolfssl.com/
purl: pkg:github/wolfssl/wolfssl
---

[wolfSSL](https://www.wolfssl.com/) is a TLS and cryptography library from wolfSSL Inc, aimed at embedded systems.

ML-DSA arrived in [5.7.2](https://github.com/wolfSSL/wolfssl/blob/master/ChangeLog.md) (2024-07-08), after an experimental Kyber in 5.7.0 (2024-03-20), and both were updated to the final specifications in 5.7.4 (2024-10-24). Hybrid groups combining ML-KEM with X25519 and X448 followed in 5.8.0 (2025-04-24), and [SLH-DSA](/algorithms/slh-dsa/) in 5.9.0 (2026-03-18).

[ML-KEM](/algorithms/ml-kem/) has been built by default since 5.9.1 (2026-04-08), and the current configure script also enables the hybrid groups [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/). Pure ML-KEM groups need `--enable-tls-mlkem-standalone`, and [ML-DSA](/algorithms/ml-dsa/) and SLH-DSA in TLS 1.3 (SLH-DSA from 5.9.4, 2026-09-25) are off in a default build.

At run time, call `wolfSSL_CTX_set1_groups_list(ctx, "X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024")`; a build with no RSA, ECC or DH is supported from 5.9.4.
