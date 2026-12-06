---
title: s2n-tls
icon: amazonwebservices
description: TLS implementation from Amazon Web Services, built on AWS-LC for post-quantum support.
vendor: Amazon Web Services
website: https://github.com/aws/s2n-tls
purl: pkg:github/aws/s2n-tls
alternate_urls: /s2n
---

[s2n-tls](https://github.com/aws/s2n-tls) is Amazon Web Services' TLS implementation. It relies on [AWS-LC](/aws-lc/) for its post-quantum algorithms.

[ML-KEM](/ml-kem/) hybrid support began in [v1.5.6](https://github.com/aws/s2n-tls/releases/tag/v1.5.6) (2024-10-23), [ML-DSA](/ml-dsa/) certificates came in [v1.5.19](https://github.com/aws/s2n-tls/releases/tag/v1.5.19) (2025-05-22), `SecP384r1MLKEM1024` in v1.5.23 (2025-07-24), and pure ML-KEM-1024 in [v1.6.1](https://github.com/aws/s2n-tls/releases/tag/v1.6.1) (2025-11-20). No mention of [SLH-DSA](/slh-dsa/) was found.

When built with AWS-LC, the default policy has offered the hybrid groups [X25519MLKEM768](/x25519mlkem768/), [SecP256r1MLKEM768](/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/secp384r1mlkem1024/) in TLS 1.3 since [v1.6.0](https://github.com/aws/s2n-tls/releases/tag/v1.6.0) (2025-10-30). ML-DSA works in `default_pq` but not `default`, and pure ML-KEM-1024 only in the CNSA 2.0 policies.

To drop classical key exchange, select the `cnsa_2` policy (`20260219`), which requires pure ML-KEM-1024 and ML-DSA-87; no built-in hybrid-only policy was found.
