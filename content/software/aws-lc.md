---
title: AWS-LC
description: Amazon's general-purpose cryptographic library, derived from BoringSSL and OpenSSL, with a FIPS 140-3 module.
vendor: Amazon Web Services
website: https://github.com/aws/aws-lc
purl: pkg:github/aws/aws-lc
---

[AWS-LC](https://github.com/aws/aws-lc) is Amazon's general-purpose cryptographic library, derived from BoringSSL and OpenSSL, and it has a FIPS 140-3 validated module.

For [TLS 1.3](/protocols/tls-1.3/) through `libssl`, the hybrid groups [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) lead the default group list, ahead of X25519, P-256 and P-384. They have been the default since v1.68.0 ([2026-02-20](https://github.com/aws/aws-lc/commit/5f092fe7125a8ed86468ea3e2c4d36178bd03395)). The pure groups `MLKEM512`, `MLKEM768` and `MLKEM1024` can be enabled but are not in the [default list](https://github.com/aws/aws-lc/blob/5f092fe7125a8ed86468ea3e2c4d36178bd03395/crypto/fipsmodule/PQREADME.md). Since v5.0.0 (2026-05-29) [ML-DSA](/algorithms/ml-dsa/)-44, -65 and -87 are in the default signing and verification lists, though a server also needs an [ML-DSA certificate](https://github.com/aws/aws-lc/pull/3251). [SLH-DSA](/algorithms/slh-dsa/) is still in progress, as the README lists only [ML-KEM and ML-DSA](https://github.com/aws/aws-lc/issues/3305). The application can drop the classical groups; there is no environment variable or configuration [file](https://github.com/aws/aws-lc/blob/5f092fe7125a8ed86468ea3e2c4d36178bd03395/include/openssl/ssl.h) for it.

{: .guidance }
> To drop classical groups, call `SSL_CTX_set1_groups_list(ctx, "X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024")` or `SSL_CTX_set1_group_ids()`, which replace the default list.

## Cryptographic operations

- **TLS key agreement** (`libssl`, client or server inside the embedding program): [group IDs](https://github.com/aws/aws-lc/blob/5f092fe7125a8ed86468ea3e2c4d36178bd03395/include/openssl/ssl.h)

```
SSL_GROUP_SECP256R1_MLKEM768  0x11EB
SSL_GROUP_X25519_MLKEM768     0x11EC
SSL_GROUP_SECP384R1_MLKEM1024 0x11ED
SSL_GROUP_MLKEM512            0x0200
SSL_GROUP_MLKEM768            0x0201
SSL_GROUP_MLKEM1024           0x0202
```

- The first three are hybrids (draft-kwiatkowski-tls-ecdhe-mlkem); the rest are pure [ML-KEM](/algorithms/ml-kem/) (draft-connolly-tls-mlkem-key-agreement).
- Default list: `X25519MLKEM768, SecP256r1MLKEM768, SecP384r1MLKEM1024, X25519, P-256, P-384`; the client sends one post-quantum and one classical share (`X25519MLKEM768` plus `X25519`); servers accept post-quantum groups only for TLS [1.3 or later](https://github.com/aws/aws-lc/blob/5f092fe7125a8ed86468ea3e2c4d36178bd03395/ssl/extensions.cc).
- **TLS authentication**: `SSL_SIGN_MLDSA44` (0x0904), `SSL_SIGN_MLDSA65` (0x0905), `SSL_SIGN_MLDSA87` (0x0906) follow the ECDSA and RSA [entries in both default lists](https://github.com/aws/aws-lc/pull/3251), "only selectable in TLS 1.3".
- **Primitives**: `libcrypto` has ML-KEM-512, -768, -1024 (FIPS 203) and ML-DSA-44, -65, -87 (FIPS 204), both in the [FIPS module](https://github.com/aws/aws-lc/releases).

## Versions

AWS-LC changed numbering in v5.0.0 (2026-05-29): mainline uses major and minor only, and FIPS branches carry [their own numbers](https://github.com/aws/aws-lc/blob/main/VERSIONING.md).

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Hybrid groups `SecP256r1Kyber768Draft00` and `X25519Kyber768Draft00` (pre-standard Kyber) | v1.17.4 | 2023-11-22 | `pkg:github/aws/aws-lc@v1.17.4` | [release notes](https://github.com/aws/aws-lc/releases) |
| ML-KEM moved into the FIPS module | v1.35.0 | 2024-09-17 | `pkg:github/aws/aws-lc@v1.35.0` | [release notes](https://github.com/aws/aws-lc/releases) |
| MLKEM768 hybrid groups added to `libssl` | v1.35.1 | 2024-09-19 | `pkg:github/aws/aws-lc@v1.35.1` | [release notes](https://github.com/aws/aws-lc/releases) |
| ML-DSA moved into the FIPS module | v1.43.0 | 2025-01-22 | `pkg:github/aws/aws-lc@v1.43.0` | [release notes](https://github.com/aws/aws-lc/releases) |
| FIPS module release; AWS blog title: "first cryptographic library to include ML-KEM in FIPS 140-3 validation" | AWS-LC-FIPS-3.0.0 | 2025-01-30 | `pkg:github/aws/aws-lc@AWS-LC-FIPS-3.0.0` | [release notes](https://github.com/aws/aws-lc/releases) |
| `SecP384r1MLKEM1024` added | v1.50.0 | 2025-04-25 | `pkg:github/aws/aws-lc@v1.50.0` | [release notes](https://github.com/aws/aws-lc/releases) |
| Standalone ML-KEM groups, opt-in at the time | v1.61.0 | 2025-09-12 | `pkg:github/aws/aws-lc@v1.61.0` | [release notes](https://github.com/aws/aws-lc/releases) |
| Kyber removed completely | v1.67.0 | 2026-01-22 | `pkg:github/aws/aws-lc@v1.67.0` | [release notes](https://github.com/aws/aws-lc/releases) |
| "Enable Hybrid PQ KeyShares by default" (added `X25519MLKEM768`; the three-hybrid list is main at the commit checked) | v1.68.0 | 2026-02-20 | `pkg:github/aws/aws-lc@v1.68.0` | [release notes](https://github.com/aws/aws-lc/releases) |
| ML-DSA as a TLS 1.3 signature scheme, in the default lists | v5.0.0 | 2026-05-29 | `pkg:github/aws/aws-lc@v5.0.0` | [release notes](https://github.com/aws/aws-lc/releases) |
| ML-KEM in HPKE (draft-ietf-hpke-pq-05) | v5.9.0 | 2026-09-15 | `pkg:github/aws/aws-lc@v5.9.0` | [release notes](https://github.com/aws/aws-lc/releases) |
| Default hybrid key shares cherry-picked onto `fips-2024-09-27`, `X25519MLKEM768` and `SecP256r1MLKEM768` only | AWS-LC-FIPS-3.6.0 | 2026-10-30 | `pkg:github/aws/aws-lc@AWS-LC-FIPS-3.6.0` | [release notes](https://github.com/aws/aws-lc/releases) |

## Configuration

- Enable: [nothing from v1.68.0](https://github.com/aws/aws-lc/blob/5f092fe7125a8ed86468ea3e2c4d36178bd03395/ssl/extensions.cc). Older versions set the list in the program; the AWS blog shows [`bssl s_client -curves X25519MLKEM768:SecP256r1MLKEM768:X25519 -connect <host>:443`](https://aws.amazon.com/blogs/security/aws-lc-fips-3-0-first-cryptographic-library-to-include-ml-kem-in-fips-140-3-validation/). For ML-DSA configure an ML-DSA [certificate and key](https://github.com/aws/aws-lc/blob/5f092fe7125a8ed86468ea3e2c4d36178bd03395/crypto/fipsmodule/PQREADME.md).
- Disable classical (the program sets the list; an end user only if the [program exposes it](https://github.com/aws/aws-lc/blob/5f092fe7125a8ed86468ea3e2c4d36178bd03395/include/openssl/ssl.h)):

```
SSL_CTX_set1_group_ids(ctx, ids, n)
SSL_CTX_set1_groups_list(ctx, "X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024")
```

- Names: `X25519MLKEM768`, `SecP256r1MLKEM768`, `SecP384r1MLKEM1024`, `MLKEM512`, `MLKEM768`, `MLKEM1024`; hybrids only gives hybrid, only `MLKEM768` or [`MLKEM1024` gives pure](https://github.com/aws/aws-lc/blob/5f092fe7125a8ed86468ea3e2c4d36178bd03395/ssl/ssl_key_share.cc). Signature lists: `SSL_CTX_set_signing_algorithm_prefs()`, `SSL_CTX_set_verify_algorithm_prefs()`. What a peer without a listed group sees was not tested.

## Vendor commitments

No dated, forward-looking post-quantum commitment found in the README, VERSIONING.md or [release notes](https://github.com/aws/aws-lc/releases).

## Open work

- SLH-DSA: [issue 3305](https://github.com/aws/aws-lc/issues/3305) (2026-06-18): "AWS-LC supports ML-KEM (FIPS 203) and ML-DSA (FIPS 204) but not SLH-DSA (FIPS 205)"; pull request 3842 (2026-11-25) "Add SLH-DSA (FIPS 205) to the FIPS module"; drafts 3867, 3879, 3866, [3878](https://github.com/aws/aws-lc/pull/3842).
- [Pull request 3483](https://github.com/aws/aws-lc/pull/3483) (draft, 2026-09-03): "Add the PQ/T hybrid KEMs to HPKE (MLKEM768-P256, MLKEM1024-P384, MLKEM768-X25519)".
