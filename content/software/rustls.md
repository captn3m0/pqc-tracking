---
title: rustls
description: TLS library written in Rust, with pluggable cryptography providers.
vendor: rustls project
website: https://rustls.dev/
purl: pkg:cargo/rustls
---

[rustls](https://rustls.dev/) is a TLS library written in Rust, with pluggable cryptography providers. Post-quantum support comes from the `aws-lc-rs` provider; `ring` is classical.

[X25519MLKEM768](/algorithms/x25519mlkem768/) was added with `aws-lc-rs` in [0.23.22](https://github.com/rustls/rustls/releases/tag/v%2F0.23.22) (2025-01-30), after a separate `rustls-post-quantum` crate offered the pre-standard `X25519Kyber768Draft00`. [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) followed in [0.23.28](https://github.com/rustls/rustls/releases/tag/v%2F0.23.28) (2025-06-16) and ML-KEM-1024 in [0.23.37](https://github.com/rustls/rustls/releases/tag/v%2F0.23.37) (2026-02-24).

X25519MLKEM768 has been the first preference in TLS 1.3 since [0.23.27](https://github.com/rustls/rustls/releases/tag/v%2F0.23.27) (2025-05-05) through a default feature, and [since 0.23.48](https://github.com/rustls/rustls/releases/tag/v%2F0.23.48) (2026-12-03) regardless of crate features. [ML-DSA](/algorithms/ml-dsa/) certificates are enabled by default with `aws-lc-rs` from [0.23.44](https://github.com/rustls/rustls/releases/tag/v%2F0.23.44) (2026-09-07), while SecP256r1MLKEM768 and ML-KEM-1024 are not offered by default.

To drop classical groups, build a custom `CryptoProvider` whose `kx_groups` holds only hybrid groups, such as `rustls::crypto::aws_lc_rs::kx_group::SECP256R1MLKEM768`.
