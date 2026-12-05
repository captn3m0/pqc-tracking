---
title: s2n-tls
description: TLS implementation from Amazon Web Services, built on AWS-LC for post-quantum support.
vendor: Amazon Web Services
website: https://github.com/aws/s2n-tls
purl: pkg:github/aws/s2n-tls
reviewed: 2026-12-05
---

s2n-tls is a C implementation of TLS. It takes its cryptography from a libcrypto. Its usage guide says "s2n-tls must be built with aws-lc to use post-quantum algorithms" ([AWS-LC](/software/aws-lc/)).[^1] Algorithm choices are made through named security policies rather than individual settings. The latest release is v1.7.15 (2026-12-04).[^2]

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): the **default** security policy offers the hybrid groups [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/), since v1.6.0 (2025-10-30), when built with AWS-LC.[^2][^3][^4][^5]
- Pure [ML-KEM](/algorithms/ml-kem/)-1024 key agreement is **available** only through the CNSA 2.0 policies (`cnsa_2` and `cnsa_1_2_interop`).[^1][^3]
- Authentication: [ML-DSA](/algorithms/ml-dsa/)-44, -65 and -87 certificates are **available** in `default_pq` and the numbered policies derived from it, not in the `default` policy. `cnsa_2` accepts ML-DSA-87 only.[^1][^6][^7]
- Classical key exchange **can be disabled** only by choosing a policy without it. The only policy found without any classical key exchange is `cnsa_2` (pure ML-KEM-1024, no ECC curves). No built-in hybrid-only policy was found.[^1][^3][^5]
- [SLH-DSA](/algorithms/slh-dsa/): nothing found in the repository or its tracker (checked 2026-12-05).[^8]

## Cryptographic operations

### TLS key agreement

s2n-tls acts as client or server. The policy sets the groups, in order. The source defines three KEM group lists:[^4]

| List | Groups | Used by |
|---|---|---|
| `pq_kem_groups_ietf_2024_10` | `X25519MLKEM768`, `SecP256r1MLKEM768` | policy `20250512` |
| `pq_kem_groups_ietf_2025_07` | `X25519MLKEM768`, `SecP256r1MLKEM768`, `SecP384r1MLKEM1024` | `default` (`20251014`), `default_fips` (`20251015`), `default_pq` (`20250721`) |
| `pq_kem_groups_cnsa2_2026_02` | pure `MLKEM1024` | `cnsa_2` (`20260219`) |

The `default` policy `20251014` uses the 2025-07 list and has TLS 1.2 as its minimum version.[^3][^4] The usage guide says that if the peer does not support a hybrid, "s2n-tls will fall back to a classical option" under `default_pq`, with secp256r1, x25519, secp384r1 and secp521r1 available.[^1]

The usage guide warns: "An s2n-tls server that enables post-quantum cryptography will mandate post-quantum key exchange with any client advertising post-quantum algorithms. This can result in a retry and an extra round trip if the client does not initially send a post-quantum key share."[^1]

### TLS authentication

ML-DSA is configured as a certificate type, like RSA or ECDSA.[^1] The signature preference list used by `default` (`20240501`) has no ML-DSA entry; the list used by `default_pq` (`20250512`) adds ML-DSA-44, -65 and -87 first.[^3][^6] `cnsa_2` uses a list of ML-DSA-87 only.[^1][^6]

For ML-DSA the usage guide requires AWS-LC version 1.50.0 or later (API version 33).[^1]

Whether a handshake used post-quantum key exchange can be read with `s2n_connection_get_kem_group_name`.[^1]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Initial MLKEM768 support and new ML-KEM TLS policies; `default_pq` becomes `20241001` | v1.5.6 | 2024-10-23 | `pkg:github/aws/s2n-tls@v1.5.6` |[^1][^2] |
| "Adds support for post-quantum ML-DSA certificates"; `default_pq` becomes `20250512` | v1.5.19 | 2025-05-22 | `pkg:github/aws/s2n-tls@v1.5.19` |[^1][^2] |
| Hybrid group `secp384r1_mlkem_1024` added; `default_pq` becomes `20250721` | v1.5.23 | 2025-07-24 | `pkg:github/aws/s2n-tls@v1.5.23` |[^1][^2] |
| Default policy gains TLS 1.3 and "Post-Quantum key exchange"; support for PQ-only policies | v1.6.0 | 2025-10-30 | `pkg:github/aws/s2n-tls@v1.6.0` |[^2] |
| Pure ML-KEM-1024: "`s2n_pure_mlkem_1024` KEM group is now negotiable" | v1.6.1 | 2025-11-20 | `pkg:github/aws/s2n-tls@v1.6.1` |[^2] |
| Kyber code deleted; minor version bumped | v1.7.0 | 2026-01-31 | `pkg:github/aws/s2n-tls@v1.7.0` |[^2] |
| "Added the strict CNSA 2.0 TLS policy and a transitional policy from CNSA 1.0 to 2.0" | v1.7.2 | 2026-04-01 | `pkg:github/aws/s2n-tls@v1.7.2` |[^2] |

The default policy history in the usage guide reads: `default_pq` was `20250721` from v1.5.23, `20250512` from v1.5.19, `20241001` from v1.5.6 and `20240730` from v1.5.0; `default` was `20251014` from v1.6.0.[^1]

## Configuration

### Enabling PQC

Build s2n-tls against AWS-LC, then select a policy. With the default policy, hybrid key agreement needs no further configuration.[^1][^3] To add ML-DSA certificates, use `default_pq`, set with `s2n_config_set_cipher_preferences()`, and load an ML-DSA certificate.[^1] The AWS blog shows the command line client form:[^9]

```
s2nc -c default_pq -i <hostname> <port>
```

The numbered fixed equivalent of `default_pq` is `20250721`. The named policies may change with library updates; numbered ones do not.[^1]

### Disabling classical algorithms

There is no per-algorithm setting in the usage guide. The policy decides.[^1]

- `cnsa_2` (numbered `20260219`): "a TLS 1.3 PQ only policy that requires pure ML-KEM-1024 for key exchange and ML-DSA-87 for signature and certificate verification." The guide says "the \"cnsa_2\" policy only allows ML-KEM-1024, thus there is no fallback to classic key exchange." The source gives it a minimum version of TLS 1.3 and no ECC preferences.[^1][^3]
- `cnsa_1_2_interop`: combines `cnsa_2` and `rfc9151`, so secp384r1 remains available.[^1]
- The release notes for v1.6.0 say PQ-only policies "should not include classical ECC curves" and "only works on libcryptos that support TLS 1.3 and PQ kem groups."[^2]

A peer that does not support pure ML-KEM-1024 and ML-DSA-87 cannot connect under `cnsa_2`. This page did not test the failure mode.

## Vendor commitments

No dated, forward-looking post-quantum commitment was found in the s2n-tls usage guide or release notes (checked 2026-12-05).[^1][^2]

## Open work

Checked 2026-12-05.

- Pull request 6038, opened 2026-08-14: "feat: deprecate default tls13, pq policies".[^10]
- Issue 5222, opened 2025-03-26: "Perform 2-RTT Upgrade for MLKEM-standalone Key Agreements".[^11]
- Issue 6132, opened 2026-10-19: "Support TLS Client Key Share Learning".[^12]
- Pull request 6155, opened 2026-10-30: "fix: support ML-DSA signing with async private key operations".[^13]
- A search of the tracker for SLH-DSA returned no issues or pull requests.[^8]

## References

[^1]: s2n-tls usage guide, "Post Quantum (PQ) Support" and "Security Policies", at commit a03bb96. https://github.com/aws/s2n-tls/blob/a03bb96115e8399b5e558b76e87b58ab601a3441/docs/usage-guide/topics/ch16-post-quantum.md and https://github.com/aws/s2n-tls/blob/a03bb96115e8399b5e558b76e87b58ab601a3441/docs/usage-guide/topics/ch06-security-policies.md (accessed 2026-12-05)
[^2]: s2n-tls release notes. https://github.com/aws/s2n-tls/releases (tags v1.5.6, v1.5.19, v1.5.23, v1.6.0, v1.6.1, v1.7.0, v1.7.2, v1.7.15; accessed 2026-12-05)
[^3]: s2n-tls `tls/s2n_security_policies.c` at commit a03bb96 (policies `20251014`, `20250721`, `20260219`; names `default`, `default_pq`, `cnsa_2`). https://github.com/aws/s2n-tls/blob/a03bb96115e8399b5e558b76e87b58ab601a3441/tls/s2n_security_policies.c (accessed 2026-12-05)
[^4]: s2n-tls `tls/s2n_kem_preferences.c` at commit a03bb96. https://github.com/aws/s2n-tls/blob/a03bb96115e8399b5e558b76e87b58ab601a3441/tls/s2n_kem_preferences.c (accessed 2026-12-05)
[^5]: s2n-tls release v1.6.0, 2025-10-30. https://github.com/aws/s2n-tls/releases/tag/v1.6.0 (accessed 2026-12-05)
[^6]: s2n-tls `tls/s2n_signature_scheme.c` at commit a03bb96 (signature preference lists `20240501`, `20250512`, `20260219`). https://github.com/aws/s2n-tls/blob/a03bb96115e8399b5e558b76e87b58ab601a3441/tls/s2n_signature_scheme.c (accessed 2026-12-05)
[^7]: s2n-tls release v1.5.19, 2025-05-22. https://github.com/aws/s2n-tls/releases/tag/v1.5.19 (accessed 2026-12-05)
[^8]: s2n-tls issue and pull request search for "SLH-DSA", run through the GitHub search API; no results. https://github.com/aws/s2n-tls/issues?q=SLH-DSA (accessed 2026-12-05)
[^9]: AWS Security Blog, "AWS-LC FIPS 3.0: First cryptographic library to include ML-KEM in FIPS 140-3 validation". https://aws.amazon.com/blogs/security/aws-lc-fips-3-0-first-cryptographic-library-to-include-ml-kem-in-fips-140-3-validation/ (accessed 2026-12-05)
[^10]: s2n-tls pull request 6038. https://github.com/aws/s2n-tls/pull/6038 (accessed 2026-12-05)
[^11]: s2n-tls issue 5222. https://github.com/aws/s2n-tls/issues/5222 (accessed 2026-12-05)
[^12]: s2n-tls issue 6132. https://github.com/aws/s2n-tls/issues/6132 (accessed 2026-12-05)
[^13]: s2n-tls pull request 6155. https://github.com/aws/s2n-tls/pull/6155 (accessed 2026-12-05)
