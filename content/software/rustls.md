---
title: rustls
description: TLS library written in Rust, with pluggable cryptography providers.
vendor: rustls project
website: https://rustls.dev/
purl: pkg:cargo/rustls
---

[rustls](https://rustls.dev/) is a TLS library written in Rust, with pluggable cryptography providers.

With the `aws-lc-rs` provider, the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is the first preference in [TLS 1.3](/protocols/tls-1.3/) from 0.23.27, and from 0.23.48 regardless of [crate features](https://github.com/rustls/rustls/releases/tag/v%2F0.23.27). With the `ring` provider rustls is classical. The 0.23.48 notes say ring "does not support post-quantum algorithms" and deprecate its [default provider](https://github.com/rustls/rustls/releases/tag/v%2F0.23.48). [ML-DSA](/algorithms/ml-dsa/) certificates are enabled with `aws-lc-rs` from [0.23.44](https://github.com/rustls/rustls/releases/tag/v%2F0.23.44). [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) (from 0.23.28) and ML-KEM-1024 (from 0.23.37) can be enabled but are not [offered by default](https://github.com/rustls/rustls/releases/tag/v%2F0.23.28). The program's author can drop classical groups with a custom `CryptoProvider`, and an end user cannot unless the program exposes a setting.

{: .guidance }
> Use the `aws-lc-rs` provider on rustls 0.23.27 or later; from 0.23.48 no feature flags are involved.

## Cryptographic operations

- **TLS key agreement** (client or server): [`aws-lc-rs` supports X25519MLKEM768](https://github.com/rustls/rustls/releases/tag/v%2F0.23.22) since 0.23.22, first "offered at a low algorithm negotiation priority". From 0.23.27: "Prefer post-quantum key exchange algorithms by default.", via the `prefer-post-quantum` default feature, which [`default-features = false` lost](https://github.com/rustls/rustls/releases/tag/v%2F0.23.27).
- 0.23.48: "The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features. Previously this required the prefer-post-quantum feature, which was easily lost when using default-features = false." [Also](https://github.com/rustls/rustls/releases/tag/v%2F0.23.48): "P-384 is now preferred over X25519 and P-256 in the default key exchange groups of both the aws-lc-rs and ring providers."
- **[TLS authentication](https://github.com/rustls/rustls/releases/tag/v%2F0.23.44)** (0.23.44): "Support for post-quantum secure ML-DSA certificates is now enabled by default in the aws-lc-rs crypto provider. ML-DSA certificates are not supported in the public web PKI, but they can be used with private certificate hierarchies."

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| X25519MLKEM768 with `aws-lc-rs`, low priority; `prefer-post-quantum` feature added | 0.23.22 | 2025-01-30 | `pkg:cargo/rustls@0.23.22` | [release notes](https://github.com/rustls/rustls/releases/tag/v%2F0.23.22) |
| X25519MLKEM768 preferred by default (`prefer-post-quantum` in default features) | 0.23.27 | 2025-05-05 | `pkg:cargo/rustls@0.23.27` | [release notes](https://github.com/rustls/rustls/releases/tag/v%2F0.23.27) |
| SecP256r1MLKEM768 available, not offered by default | 0.23.28 | 2025-06-16 | `pkg:cargo/rustls@0.23.28` | [release notes](https://github.com/rustls/rustls/releases/tag/v%2F0.23.28) |
| ML-KEM-1024 key exchange available | 0.23.37 | 2026-02-24 | `pkg:cargo/rustls@0.23.37` | [release notes](https://github.com/rustls/rustls/releases/tag/v%2F0.23.37) |
| ML-DSA certificates enabled by default with `aws-lc-rs` | 0.23.44 | 2026-09-07 | `pkg:cargo/rustls@0.23.44` | [release notes](https://github.com/rustls/rustls/releases/tag/v%2F0.23.44) |
| X25519MLKEM768 preferred regardless of crate features; P-384 preferred among classical groups; `ring` default provider deprecated | 0.23.48 | 2026-12-03 | `pkg:cargo/rustls@0.23.48` | [release notes](https://github.com/rustls/rustls/releases/tag/v%2F0.23.48) |

Before 0.23.22, hybrid key exchange was in the separate crate `rustls-post-quantum`: `X25519Kyber768Draft00` first, X25519MLKEM768 from its [0.2.0](https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.0).

## Configuration

### Enabling PQC

For 0.23.22 to 0.23.26, enable the feature; `ring` has no post-quantum key exchange in any version:

```
rustls = { version = "0.23.22", features = ["prefer-post-quantum"] }
```

### Disabling classical algorithms

- [Build a `CryptoProvider`](https://github.com/rustls/rustls/releases/tag/v%2F0.23.28) whose `kx_groups` contains only hybrid groups: "Use a custom CryptoProvider if you need a different order"; `rustls::crypto::aws_lc_rs::kx_group::SECP256R1MLKEM768` "can be added to a custom CryptoProvider::kx_groups".
- Peers supporting none of the listed groups fail the handshake. There is no configuration file or environment variable; the choice is compiled in.
