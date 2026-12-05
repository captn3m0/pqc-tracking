---
title: rustls
description: TLS library written in Rust, with pluggable cryptography providers.
vendor: rustls project
website: https://rustls.dev/
purl: pkg:cargo/rustls
reviewed: 2026-12-05
---

rustls is a TLS library for Rust programs. It delegates cryptography to a provider. The two built-in providers are `aws-lc-rs` and `ring`, and the choice matters here: post-quantum algorithms are available only with `aws-lc-rs`.

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): with the `aws-lc-rs` provider, the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is the first preference by **default** from 0.23.27, and from 0.23.48 regardless of which crate features are enabled.
- With the `ring` provider, rustls is **classical**. The 0.23.48 notes say ring "does not support post-quantum algorithms", and deprecate its default provider.
- Authentication: [ML-DSA](/algorithms/ml-dsa/) certificates are enabled by default with `aws-lc-rs` from 0.23.44.
- Classical groups **can be disabled** by the program's author with a custom `CryptoProvider`. An end user cannot, unless the program exposes a setting.
- [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) (from 0.23.28) and ML-KEM-1024 (from 0.23.37) are **available** and not offered by default.

## Cryptographic operations

### TLS key agreement

rustls acts as client or server. With `aws-lc-rs`, X25519MLKEM768 has been supported since 0.23.22, at first "offered at a low algorithm negotiation priority".[^1] From 0.23.27 the release notes say: "Prefer post-quantum key exchange algorithms by default."[^2] That was done by adding the `prefer-post-quantum` crate feature to the default features, which a program could lose by disabling default features.

0.23.48 closed that gap: "The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features. Previously this required the prefer-post-quantum feature, which was easily lost when using default-features = false."[^6]

The same release changed the order of the classical groups: "P-384 is now preferred over X25519 and P-256 in the default key exchange groups of both the aws-lc-rs and ring providers."[^6]

### TLS authentication

From 0.23.44: "Support for post-quantum secure ML-DSA certificates is now enabled by default in the aws-lc-rs crypto provider. ML-DSA certificates are not supported in the public web PKI, but they can be used with private certificate hierarchies."[^5]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| X25519MLKEM768 supported with `aws-lc-rs`, low priority; `prefer-post-quantum` feature added | 0.23.22 | 2025-01-30 | `pkg:cargo/rustls@0.23.22` |[^1] |
| X25519MLKEM768 preferred by default (`prefer-post-quantum` in default features) | 0.23.27 | 2025-05-05 | `pkg:cargo/rustls@0.23.27` |[^2] |
| SecP256r1MLKEM768 available, not offered by default | 0.23.28 | 2025-06-16 | `pkg:cargo/rustls@0.23.28` |[^3] |
| ML-KEM-1024 key exchange available | 0.23.37 | 2026-02-24 | `pkg:cargo/rustls@0.23.37` |[^4] |
| ML-DSA certificates enabled by default with `aws-lc-rs` | 0.23.44 | 2026-09-07 | `pkg:cargo/rustls@0.23.44` |[^5] |
| X25519MLKEM768 preferred regardless of crate features; P-384 preferred among classical groups; `ring` default provider deprecated | 0.23.48 | 2026-12-03 | `pkg:cargo/rustls@0.23.48` |[^6] |

Before 0.23.22, hybrid key exchange was in a separate crate, `rustls-post-quantum`, first with the pre-standard `X25519Kyber768Draft00` and from its 0.2.0 release with X25519MLKEM768.[^7]

## Configuration

### Enabling PQC

Use the `aws-lc-rs` provider and rustls 0.23.27 or later. From 0.23.48 no feature flags are involved. For 0.23.22 to 0.23.26, enable the `prefer-post-quantum` feature in `Cargo.toml`:

```
rustls = { version = "0.23.22", features = ["prefer-post-quantum"] }
```

A program that uses the `ring` provider has no post-quantum key exchange in any version.

### Disabling classical algorithms

Build a `CryptoProvider` whose `kx_groups` list contains only the hybrid groups. The release notes point to this mechanism: "Use a custom CryptoProvider if you need a different order", and name `rustls::crypto::aws_lc_rs::kx_group::SECP256R1MLKEM768` as a group that "can be added to a custom CryptoProvider::kx_groups".[^3][^6] Peers that support none of the listed groups fail the handshake.

There is no configuration file or environment variable; the choice is compiled into the program.

## References

[^1]: rustls release 0.23.22. https://github.com/rustls/rustls/releases/tag/v%2F0.23.22 (accessed 2026-12-05)
[^2]: rustls release 0.23.27. https://github.com/rustls/rustls/releases/tag/v%2F0.23.27 (accessed 2026-12-05)
[^3]: rustls release 0.23.28. https://github.com/rustls/rustls/releases/tag/v%2F0.23.28 (accessed 2026-12-05)
[^4]: rustls release 0.23.37. https://github.com/rustls/rustls/releases/tag/v%2F0.23.37 (accessed 2026-12-05)
[^5]: rustls release 0.23.44. https://github.com/rustls/rustls/releases/tag/v%2F0.23.44 (accessed 2026-12-05)
[^6]: rustls release 0.23.48. https://github.com/rustls/rustls/releases/tag/v%2F0.23.48 (accessed 2026-12-05)
[^7]: rustls-post-quantum release 0.2.0. https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.0 (accessed 2026-12-05)
