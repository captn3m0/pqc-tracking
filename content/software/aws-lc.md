---
title: AWS-LC
description: Amazon's general-purpose cryptographic library, derived from BoringSSL and OpenSSL, with a FIPS 140-3 module.
vendor: Amazon Web Services
website: https://github.com/aws/aws-lc
purl: pkg:github/aws/aws-lc
---

[AWS-LC](https://github.com/aws/aws-lc) is Amazon's general-purpose cryptographic library, derived from BoringSSL and OpenSSL. It has a FIPS 140-3 validated module.

[ML-KEM](/algorithms/ml-kem/) reached the FIPS module in [v1.35.0](https://github.com/aws/aws-lc/releases/tag/v1.35.0) (2024-09-17) and the MLKEM768 hybrid TLS groups in [v1.35.1](https://github.com/aws/aws-lc/releases/tag/v1.35.1) (2024-09-19). [ML-DSA](/algorithms/ml-dsa/) reached the FIPS module in [v1.43.0](https://github.com/aws/aws-lc/releases/tag/v1.43.0) (2025-01-22), and `SecP384r1MLKEM1024` came in [v1.50.0](https://github.com/aws/aws-lc/releases/tag/v1.50.0) (2025-04-25). Pre-standard Kyber hybrids shipped from [v1.17.4](https://github.com/aws/aws-lc/releases/tag/v1.17.4) (2023-11-22). [SLH-DSA](/algorithms/slh-dsa/) is [not supported](https://github.com/aws/aws-lc/issues/3305) yet.

The hybrid groups [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) have led the default group list since [v1.68.0](https://github.com/aws/aws-lc/commit/5f092fe7125a8ed86468ea3e2c4d36178bd03395) (2026-02-20). ML-DSA joined the default signature lists in [v5.0.0](https://github.com/aws/aws-lc/pull/3251) (2026-05-29), though a server also needs an ML-DSA certificate, and the pure `MLKEM512`, `MLKEM768` and `MLKEM1024` groups are opt-in.

To drop classical groups, the program calls `SSL_CTX_set1_groups_list(ctx, "X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024")` or `SSL_CTX_set1_group_ids()`; there is no environment variable or configuration file for it.
