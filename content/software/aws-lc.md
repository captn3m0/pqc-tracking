---
title: AWS-LC
description: Amazon's general-purpose cryptographic library, derived from BoringSSL and OpenSSL, with a FIPS 140-3 module.
vendor: Amazon Web Services
website: https://github.com/aws/aws-lc
purl: pkg:github/aws/aws-lc
---

[AWS-LC](https://github.com/aws/aws-lc) is Amazon's general-purpose cryptographic library, derived from BoringSSL and OpenSSL, and it has a FIPS 140-3 validated module.

For [TLS 1.3](/protocols/tls-1.3/) through `libssl`, the hybrid groups [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) lead the default group list, ahead of X25519, P-256 and P-384. They have been the default since v1.68.0 (2026-02-20).[^3][^6][^7] The pure groups `MLKEM512`, `MLKEM768` and `MLKEM1024` can be enabled but are not in the default list.[^2][^3][^5] Since v5.0.0 (2026-05-29) [ML-DSA](/algorithms/ml-dsa/)-44, -65 and -87 are in the default signing and verification lists, though a server also needs an ML-DSA certificate.[^3][^8] [SLH-DSA](/algorithms/slh-dsa/) is still in progress, as the README lists only ML-KEM and ML-DSA (checked 2026-12-05).[^2][^10] The application can drop the classical groups; there is no environment variable or configuration file for it.[^4]

{: .guidance }
> To drop classical groups, call `SSL_CTX_set1_groups_list(ctx, "X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024")` or `SSL_CTX_set1_group_ids()`, which replace the default list.[^4][^5]

## Cryptographic operations

- **TLS key agreement** (`libssl`, client or server inside the embedding program): group IDs[^4]

```
SSL_GROUP_SECP256R1_MLKEM768  0x11EB
SSL_GROUP_X25519_MLKEM768     0x11EC
SSL_GROUP_SECP384R1_MLKEM1024 0x11ED
SSL_GROUP_MLKEM512            0x0200
SSL_GROUP_MLKEM768            0x0201
SSL_GROUP_MLKEM1024           0x0202
```

- The first three are hybrids (draft-kwiatkowski-tls-ecdhe-mlkem); the rest are pure [ML-KEM](/algorithms/ml-kem/) (draft-connolly-tls-mlkem-key-agreement).[^4]
- Default list: `X25519MLKEM768, SecP256r1MLKEM768, SecP384r1MLKEM1024, X25519, P-256, P-384`; the client sends one post-quantum and one classical share (`X25519MLKEM768` plus `X25519`); servers accept post-quantum groups only for TLS 1.3 or later.[^3]
- **TLS authentication**: `SSL_SIGN_MLDSA44` (0x0904), `SSL_SIGN_MLDSA65` (0x0905), `SSL_SIGN_MLDSA87` (0x0906) follow the ECDSA and RSA entries in both default lists, "only selectable in TLS 1.3".[^3][^4][^8]
- **Primitives**: `libcrypto` has ML-KEM-512, -768, -1024 (FIPS 203) and ML-DSA-44, -65, -87 (FIPS 204), both in the FIPS module.[^1][^2]

## Versions

AWS-LC changed numbering in v5.0.0 (2026-05-29): mainline uses major and minor only, and FIPS branches carry their own numbers.[^9]

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Hybrid groups `SecP256r1Kyber768Draft00` and `X25519Kyber768Draft00` (pre-standard Kyber) | v1.17.4 | 2023-11-22 | `pkg:github/aws/aws-lc@v1.17.4` |[^1] |
| ML-KEM moved into the FIPS module | v1.35.0 | 2024-09-17 | `pkg:github/aws/aws-lc@v1.35.0` |[^1] |
| MLKEM768 hybrid groups added to `libssl` | v1.35.1 | 2024-09-19 | `pkg:github/aws/aws-lc@v1.35.1` |[^1] |
| ML-DSA moved into the FIPS module | v1.43.0 | 2025-01-22 | `pkg:github/aws/aws-lc@v1.43.0` |[^1] |
| FIPS module release; AWS blog title: "first cryptographic library to include ML-KEM in FIPS 140-3 validation" | AWS-LC-FIPS-3.0.0 | 2025-01-30 | `pkg:github/aws/aws-lc@AWS-LC-FIPS-3.0.0` |[^1][^11] |
| `SecP384r1MLKEM1024` added | v1.50.0 | 2025-04-25 | `pkg:github/aws/aws-lc@v1.50.0` |[^1] |
| Standalone ML-KEM groups, opt-in at the time | v1.61.0 | 2025-09-12 | `pkg:github/aws/aws-lc@v1.61.0` |[^1][^12] |
| Kyber removed completely | v1.67.0 | 2026-01-22 | `pkg:github/aws/aws-lc@v1.67.0` |[^1] |
| "Enable Hybrid PQ KeyShares by default" (added `X25519MLKEM768`; the three-hybrid list is main at the commit checked) | v1.68.0 | 2026-02-20 | `pkg:github/aws/aws-lc@v1.68.0` |[^1][^3][^7] |
| ML-DSA as a TLS 1.3 signature scheme, in the default lists | v5.0.0 | 2026-05-29 | `pkg:github/aws/aws-lc@v5.0.0` |[^1][^8] |
| ML-KEM in HPKE (draft-ietf-hpke-pq-05) | v5.9.0 | 2026-09-15 | `pkg:github/aws/aws-lc@v5.9.0` |[^1] |
| Default hybrid key shares cherry-picked onto `fips-2024-09-27`, `X25519MLKEM768` and `SecP256r1MLKEM768` only | AWS-LC-FIPS-3.6.0 | 2026-10-30 | `pkg:github/aws/aws-lc@AWS-LC-FIPS-3.6.0` |[^1][^13] |

## Configuration

- Enable: nothing from v1.68.0.[^3] Older versions set the list in the program; the AWS blog shows `bssl s_client -curves X25519MLKEM768:SecP256r1MLKEM768:X25519 -connect <host>:443`.[^11] For ML-DSA configure an ML-DSA certificate and key.[^2]
- Disable classical (the program sets the list; an end user only if the program exposes it):[^4][^5]

```
SSL_CTX_set1_group_ids(ctx, ids, n)
SSL_CTX_set1_groups_list(ctx, "X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024")
```

- Names: `X25519MLKEM768`, `SecP256r1MLKEM768`, `SecP384r1MLKEM1024`, `MLKEM512`, `MLKEM768`, `MLKEM1024`; hybrids only gives hybrid, only `MLKEM768` or `MLKEM1024` gives pure.[^5] Signature lists: `SSL_CTX_set_signing_algorithm_prefs()`, `SSL_CTX_set_verify_algorithm_prefs()`.[^4] What a peer without a listed group sees was not tested.

## Vendor commitments

No dated, forward-looking post-quantum commitment found in the README, VERSIONING.md or release notes (checked 2026-12-05).[^1][^2][^9]

## Open work

Checked 2026-12-05.

- SLH-DSA: issue 3305 (2026-06-18): "AWS-LC supports ML-KEM (FIPS 203) and ML-DSA (FIPS 204) but not SLH-DSA (FIPS 205)";[^10] pull request 3842 (2026-11-25) "Add SLH-DSA (FIPS 205) to the FIPS module"; drafts 3867, 3879, 3866, 3878.[^14]
- Pull request 3483 (draft, 2026-09-03): "Add the PQ/T hybrid KEMs to HPKE (MLKEM768-P256, MLKEM1024-P384, MLKEM768-X25519)".[^15]

## References

[^1]: AWS-LC release notes. https://github.com/aws/aws-lc/releases (tags v1.17.4, v1.35.0, v1.35.1, v1.43.0, v1.50.0, v1.61.0, v1.67.0, v1.68.0, v5.0.0, v5.9.0, AWS-LC-FIPS-3.0.0, AWS-LC-FIPS-3.6.0; accessed 2026-12-05)
[^2]: AWS-LC, "Post-Quantum Cryptography in AWS-LC" (PQREADME.md) at commit 5f092fe. https://github.com/aws/aws-lc/blob/5f092fe7125a8ed86468ea3e2c4d36178bd03395/crypto/fipsmodule/PQREADME.md (accessed 2026-12-05)
[^3]: AWS-LC `ssl/extensions.cc` at commit 5f092fe (`kDefaultGroups`, `kVerifySignatureAlgorithms`, `ssl_setup_key_shares`). https://github.com/aws/aws-lc/blob/5f092fe7125a8ed86468ea3e2c4d36178bd03395/ssl/extensions.cc (accessed 2026-12-05)
[^4]: AWS-LC `include/openssl/ssl.h` at commit 5f092fe (`SSL_GROUP_*`, `SSL_SIGN_MLDSA*`, `SSL_CTX_set1_group_ids`). https://github.com/aws/aws-lc/blob/5f092fe7125a8ed86468ea3e2c4d36178bd03395/include/openssl/ssl.h (accessed 2026-12-05)
[^5]: AWS-LC `ssl/ssl_key_share.cc` at commit 5f092fe (group name table). https://github.com/aws/aws-lc/blob/5f092fe7125a8ed86468ea3e2c4d36178bd03395/ssl/ssl_key_share.cc (accessed 2026-12-05)
[^6]: AWS-LC main branch head, commit 5f092fe, 2026-12-04. https://github.com/aws/aws-lc/commit/5f092fe7125a8ed86468ea3e2c4d36178bd03395 (accessed 2026-12-05)
[^7]: AWS-LC pull request 2531, "Enable Hybrid PQ KeyShares by default", merged 2026-01-23. https://github.com/aws/aws-lc/pull/2531 (accessed 2026-12-05)
[^8]: AWS-LC pull request 3251, "ML-DSA support as a TLS 1.3 signature scheme", merged 2026-05-28. https://github.com/aws/aws-lc/pull/3251 (accessed 2026-12-05)
[^9]: AWS-LC VERSIONING.md. https://github.com/aws/aws-lc/blob/main/VERSIONING.md (accessed 2026-12-05)
[^10]: AWS-LC issue 3305, "SLH-DSA Support". https://github.com/aws/aws-lc/issues/3305 (accessed 2026-12-05)
[^11]: AWS Security Blog, "AWS-LC FIPS 3.0: First cryptographic library to include ML-KEM in FIPS 140-3 validation". https://aws.amazon.com/blogs/security/aws-lc-fips-3-0-first-cryptographic-library-to-include-ml-kem-in-fips-140-3-validation/ (accessed 2026-12-05)
[^12]: AWS-LC pull request 2589, "Add standalone MLKEM supported groups", merged 2025-09-04. https://github.com/aws/aws-lc/pull/2589 (accessed 2026-12-05)
[^13]: AWS-LC pull request 3394, "[Cherry-pick 2024] Enable Hybrid PQ KeyShares by default (#2531)", merged 2026-08-03 into `fips-2024-09-27`. https://github.com/aws/aws-lc/pull/3394 (accessed 2026-12-05)
[^14]: AWS-LC pull request 3842, "Add SLH-DSA (FIPS 205) to the FIPS module". https://github.com/aws/aws-lc/pull/3842 (accessed 2026-12-05)
[^15]: AWS-LC pull request 3483, "Add the PQ/T hybrid KEMs to HPKE". https://github.com/aws/aws-lc/pull/3483 (accessed 2026-12-05)
