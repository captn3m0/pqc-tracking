---
title: liboqs and oqs-provider
description: Open Quantum Safe C library of post-quantum algorithms and its OpenSSL 3 provider.
vendor: Open Quantum Safe (Post-Quantum Cryptography Alliance)
website: https://openquantumsafe.org/
purl: pkg:github/open-quantum-safe/liboqs
reviewed: 2026-12-05
---

liboqs is a C library of post-quantum key encapsulation mechanisms and signature schemes. oqs-provider is an [OpenSSL](/software/openssl/) 3 provider that exposes liboqs algorithms, and hybrids built from them, to OpenSSL. Both are projects of Open Quantum Safe under the Post-Quantum Cryptography Alliance.[^1] Since OpenSSL 3.5 implements the NIST algorithms itself, oqs-provider has changed role; see [oqs-provider](#oqs-provider).

## Summary

- liboqs implements pure [ML-KEM](/algorithms/ml-kem/) (key agreement), [ML-DSA](/algorithms/ml-dsa/) and [SLH-DSA](/algorithms/slh-dsa/) (signatures), plus other algorithms. It is a primitive library: it has no TLS and no hybrids, and it has no classical algorithms to disable.[^1]
- Both projects state: "WE DO NOT CURRENTLY RECOMMEND RELYING ON THIS LIBRARY IN A PRODUCTION ENVIRONMENT OR TO PROTECT ANY SENSITIVE DATA." (liboqs) and, for oqs-provider, "cannot recommend any use beyond experimentation purposes".[^1][^6]
- Latest liboqs release is 0.16.0 (2026-07-09); 0.17.0 exists as a release candidate (2026-12-01).[^3][^7]
- oqs-provider 0.12.0 (2026-10-08) serves hybrid KEM groups and signatures through OpenSSL. On OpenSSL 3.5 or later it turns off every algorithm that OpenSSL's default provider already implements.[^6][^8]
- In progress: oqs-provider maintainers have proposed removing standardized algorithms and splitting out hybrids (open, checked 2026-12-05).[^9]

## Cryptographic operations

### liboqs primitives

liboqs provides algorithm implementations to a calling program. It performs key generation, encapsulation, signing and verification, and it is not a protocol.[^1]

| Algorithm | Job | Kind | Upstream implementation | OQS tier |
|---|---|---|---|---|
| ML-KEM-512, 768, 1024 | key agreement (KEM) | pure | `pq-code-package/mlkem-native` | Tier 1 (Core) |
| ML-DSA-44, 65, 87 | signature | pure | `pq-code-package/mldsa-native` | Tier 2 (Supported) |
| SLH-DSA | signature | pure | `pq-code-package/slhdsa-c` | Tier 3 (Community) |
| LMS, XMSS | stateful signature | pure | `cisco/hash-sigs`, `XMSS/xmss-reference` | Tier 2 (Supported) |

The README says names of ML-KEM, ML-DSA and SLH-DSA "are stable; if NIST changes the implementation details, liboqs will adjust". It also says "by default, liboqs is built supporting every algorithm in the table, including experimental ones"; the release notes list exceptions, such as stateful signatures.[^1][^3]

### oqs-provider

oqs-provider lets OpenSSL use liboqs algorithms for TLS 1.3 key agreement and, with a PQ certificate, signatures. Its README lists the hybrid groups `X25519MLKEM768`, `SecP256r1MLKEM768` and `SecP384r1MLKEM1024`, further ML-KEM hybrids such as `x25519_mlkem512` and `p384_mlkem768`, and ML-DSA hybrids such as `p256_mldsa44` and `rsa3072_mldsa44`.[^6] The README states that hybrids only implemented in oqs-provider "are at a pre-standard/draft stage only".[^6]

On OpenSSL 3.5 or later the README states a rule: "A PQ algorithm is not available via `oqsprovider` on OpenSSL >= 3.5 if OpenSSL's own default provider already implements that exact algorithm."[^6] Hybrids OpenSSL does not ship natively stay, for example `x25519_mlkem512` and `p256_mlkem512`.[^6] OpenSSL 3.5.0 (2025-04-08) added "Support for PQC algorithms (ML-KEM, ML-DSA and SLH-DSA)" and made hybrid groups default.[^10]

The README adds: "SLH-DSA is available for TLS starting with OpenSSL 4.1", and that in OpenSSL 3.5 to 4.0 it cannot be used for TLS. That statement is the README's; the OpenSSL release notes were not checked for it.[^6]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| ML-KEM updated to final FIPS 203; Kyber Round 3 kept | liboqs 0.11.0 | 2024-09-26 | `pkg:github/open-quantum-safe/liboqs@0.11.0` |[^2] |
| ML-DSA updated to final FIPS 204; Kyber noted as last release to include it | liboqs 0.12.0 | 2024-12-09 | `pkg:github/open-quantum-safe/liboqs@0.12.0` |[^2] |
| Default ML-KEM implementation becomes `mlkem-native` | liboqs 0.13.0 | 2025-04-16 | `pkg:github/open-quantum-safe/liboqs@0.13.0` |[^2] |
| Dilithium removed; SLH-DSA added from `slhdsa-c` | liboqs 0.15.0 | 2025-11-14 | `pkg:github/open-quantum-safe/liboqs@0.15.0` |[^2] |
| SPHINCS+ removed; `mldsa-native` is the default ML-DSA implementation | liboqs 0.16.0 | 2026-07-09 | `pkg:github/open-quantum-safe/liboqs@0.16.0` |[^3] |
| Classic McEliece off by default (release candidate) | liboqs 0.17.0-rc1 | 2026-12-01 | `pkg:github/open-quantum-safe/liboqs@0.17.0-rc1` |[^3] |
| Composite signatures removed | oqs-provider 0.10.0 | 2025-07-29 | `pkg:github/open-quantum-safe/oqs-provider@0.10.0` |[^8] |
| Pure SLH-DSA, for OpenSSL below 3.5; SPHINCS+ removed | oqs-provider 0.12.0 | 2026-10-08 | `pkg:github/open-quantum-safe/oqs-provider@0.12.0` |[^8] |

The 0.12.0 notes say: "This will be the last release of liboqs to include Kyber ... Applications should switch to ML-KEM (FIPS 203)." The current README still lists Kyber, at OQS tier 3. The two statements disagree; the README is newer.[^1][^2]

The oqs-provider dates are GitHub release dates. The release in which each hybrid group was first added was not traced (2026-12-05).

## Configuration

### Enabling PQC

liboqs is selected at build time. `OQS_ALGS_ENABLED=STD` builds the algorithms standardized by NIST, and `OQS_MINIMAL_BUILD` takes a list, for example `-DOQS_MINIMAL_BUILD="KEM_ml_kem_768;SIG_ml_dsa_44"`.[^4]

oqs-provider is activated in `openssl.cnf`, or per command with `-provider oqsprovider`.[^5]

```
[provider_sect]
default = default_sect
oqsprovider = oqsprovider_sect
[oqsprovider_sect]
activate = 1
```

The README says to list available algorithms with `openssl list -kem-algorithms -provider oqsprovider`.[^6]

### Disabling classical algorithms

Not applicable to liboqs, which holds no classical key agreement or signature algorithm. For TLS the group list belongs to OpenSSL: the `-groups` option, `SSL_set1_groups_list` or `Groups` in `openssl.cnf` select KEM groups.[^5] Restricting the list to PQ-only groups is OpenSSL's configuration; see [OpenSSL](/software/openssl/).

On OpenSSL 3.5 or later, no setting keeps the liboqs ML-KEM or ML-DSA implementation. Open issue 871 asks for an opt-in (checked 2026-12-05).[^11]

## Vendor commitments

None dated (checked 2026-12-05). The README says oqs-provider has "no intention of and/or commitment for duplicating the efforts going into the development of production quality PQ crypto in openssl's default provider".[^6]

## Open work

Checked 2026-12-05 on GitHub.

- liboqs issue 2737 and pull request 2759 track the 0.17.0 full release; the release candidate was published 2026-12-01.[^7]
- liboqs pull requests 2743 and 2744 update `mlkem-native` and `mldsa-native` to v2.1.0.[^12]
- liboqs issue 2721 reports that ML-DSA verification with the AVX2 code in 0.12.0 to 0.15.0 "accepts non-conforming signatures and rejects a valid one" and is "not reproducible on 0.16.0". It is a reporter's claim, open.[^13]
- oqs-provider issue 821, "Remove support for standardized algorithms", open since 2026-09-02. Proposal by a maintainer; not decided.[^9]
- oqs-provider issue 847, "Split out support for hybrid algorithms", and draft pull request 846, a de-hybridised demonstration "not for merge". Pull request 855 adds an environment variable `OQS_CEDE_HYBRIDS` that disables hybrids. Pull request 870 adds a deprecation notice for issue 821. All open.[^14]
- oqs-provider issue 871, no opt-in for the liboqs ML-DSA and ML-KEM on OpenSSL 3.5 or later; the runtime filter also disables method caching. Open.[^11]

## Distributions

Not checked (2026-12-05).

## Related

[GnuTLS](/software/gnutls/) supported liboqs until 3.8.9 and removed it in 3.8.10, which uses leancrypto instead.[^15]

## References

[^1]: liboqs README, commit `c6afe364`. https://raw.githubusercontent.com/open-quantum-safe/liboqs/c6afe364978323eedd045038c94035ecb00cec38/README.md (accessed 2026-12-05)
[^2]: liboqs release notes 0.11.0, 0.12.0, 0.14.0, 0.15.0. https://github.com/open-quantum-safe/liboqs/releases/tag/0.12.0 and the same path with `0.11.0`, `0.14.0`, `0.15.0` (accessed 2026-12-05)
[^3]: liboqs release notes 0.16.0 (2026-07-09) and 0.17.0-rc1 (2026-12-01). https://github.com/open-quantum-safe/liboqs/releases/tag/0.16.0 and https://github.com/open-quantum-safe/liboqs/releases/tag/0.17.0-rc1 (accessed 2026-12-05)
[^4]: liboqs `CONFIGURE.md`, commit `c6afe364`. https://raw.githubusercontent.com/open-quantum-safe/liboqs/c6afe364978323eedd045038c94035ecb00cec38/CONFIGURE.md (accessed 2026-12-05)
[^5]: oqs-provider `USAGE.md`, commit `bad5f866`. https://raw.githubusercontent.com/open-quantum-safe/oqs-provider/bad5f86689abab20c4a2470cd571b383d3fc3671/USAGE.md (accessed 2026-12-05)
[^6]: oqs-provider README, commit `bad5f866`. https://raw.githubusercontent.com/open-quantum-safe/oqs-provider/bad5f86689abab20c4a2470cd571b383d3fc3671/README.md (accessed 2026-12-05)
[^7]: liboqs issue 2737 and pull request 2759. https://github.com/open-quantum-safe/liboqs/issues/2737 and https://github.com/open-quantum-safe/liboqs/pull/2759 (accessed 2026-12-05)
[^8]: oqs-provider release notes 0.10.0, 0.11.0, 0.12.0. https://github.com/open-quantum-safe/oqs-provider/releases/tag/0.12.0 and the same path with `0.10.0`, `0.11.0` (accessed 2026-12-05)
[^9]: oqs-provider issue 821. https://github.com/open-quantum-safe/oqs-provider/issues/821 (accessed 2026-12-05)
[^10]: OpenSSL `NEWS.md` at tag `openssl-3.5.0`. https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md (accessed 2026-12-05)
[^11]: oqs-provider issue 871. https://github.com/open-quantum-safe/oqs-provider/issues/871 (accessed 2026-12-05)
[^12]: liboqs pull requests 2743 and 2744. https://github.com/open-quantum-safe/liboqs/pull/2743 and https://github.com/open-quantum-safe/liboqs/pull/2744 (accessed 2026-12-05)
[^13]: liboqs issue 2721. https://github.com/open-quantum-safe/liboqs/issues/2721 (accessed 2026-12-05)
[^14]: oqs-provider issue 847 and pull requests 846, 855, 870. https://github.com/open-quantum-safe/oqs-provider/issues/847 , https://github.com/open-quantum-safe/oqs-provider/pull/846 , https://github.com/open-quantum-safe/oqs-provider/pull/855 , https://github.com/open-quantum-safe/oqs-provider/pull/870 (accessed 2026-12-05)
[^15]: GnuTLS NEWS entry for 3.8.10 (2025-07-08). https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS (accessed 2026-12-05)
