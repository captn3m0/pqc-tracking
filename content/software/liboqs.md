---
title: liboqs and oqs-provider
description: Open Quantum Safe C library of post-quantum algorithms and its OpenSSL 3 provider.
vendor: Open Quantum Safe (Post-Quantum Cryptography Alliance)
website: https://openquantumsafe.org/
purl: pkg:github/open-quantum-safe/liboqs
---

[liboqs](https://openquantumsafe.org/) is a C library of post-quantum algorithms, and oqs-provider is its provider for [OpenSSL](/software/openssl/) 3. Both are Open Quantum Safe projects under the Post-Quantum Cryptography Alliance.[^1]

liboqs holds pure [ML-KEM](/algorithms/ml-kem/) for key agreement, [ML-DSA](/algorithms/ml-dsa/) and [SLH-DSA](/algorithms/slh-dsa/) for signatures, and others. It has no TLS, no hybrids and no classical algorithms to disable, while oqs-provider exposes its algorithms and hybrids to OpenSSL.[^1] Both projects advise against relying on them: liboqs says "WE DO NOT CURRENTLY RECOMMEND RELYING ON THIS LIBRARY IN A PRODUCTION ENVIRONMENT OR TO PROTECT ANY SENSITIVE DATA", and oqs-provider says it "cannot recommend any use beyond experimentation purposes".[^1][^6] The latest liboqs is 0.16.0 (2026-07-09), with 0.17.0 a release candidate (2026-12-01). oqs-provider 0.12.0 is dated 2026-10-08, and on OpenSSL 3.5 or later it turns off every algorithm OpenSSL's default provider already implements.[^3][^6][^7][^8] Its maintainers have proposed removing standardized algorithms and splitting out hybrids; that proposal is open (checked 2026-12-05).[^9]

{: .blocked }
> On OpenSSL 3.5 or later no setting keeps the liboqs ML-KEM or ML-DSA implementation; oqs-provider issue 871 asks for an opt-in (open, checked 2026-12-05).[^11]

## Cryptographic operations

- **liboqs** is not a protocol; it provides key generation, encapsulation, signing and verification:[^1]

| Algorithm | Job | Kind | Upstream implementation | OQS tier |
|---|---|---|---|---|
| ML-KEM-512, 768, 1024 | key agreement (KEM) | pure | `pq-code-package/mlkem-native` | Tier 1 (Core) |
| ML-DSA-44, 65, 87 | signature | pure | `pq-code-package/mldsa-native` | Tier 2 (Supported) |
| SLH-DSA | signature | pure | `pq-code-package/slhdsa-c` | Tier 3 (Community) |
| LMS, XMSS | stateful signature | pure | `cisco/hash-sigs`, `XMSS/xmss-reference` | Tier 2 (Supported) |

- By default liboqs "is built supporting every algorithm in the table, including experimental ones"; release notes list exceptions such as stateful signatures.[^1][^3]
- **oqs-provider** gives OpenSSL TLS 1.3 key agreement and, with a PQ certificate, signatures: hybrids `X25519MLKEM768`, `SecP256r1MLKEM768`, `SecP384r1MLKEM1024`, others such as `x25519_mlkem512`, `p384_mlkem768`, `p256_mldsa44`, `rsa3072_mldsa44`; those only in oqs-provider "are at a pre-standard/draft stage only".[^6]
- On OpenSSL 3.5 or later: "A PQ algorithm is not available via `oqsprovider` on OpenSSL >= 3.5 if OpenSSL's own default provider already implements that exact algorithm."; hybrids OpenSSL lacks (for example `x25519_mlkem512`) stay.[^6] OpenSSL 3.5.0 (2025-04-08) added ML-KEM, ML-DSA and SLH-DSA and default hybrid groups.[^10]
- README: "SLH-DSA is available for TLS starting with OpenSSL 4.1" (OpenSSL notes not checked).[^6]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| ML-KEM updated to final FIPS 203; Kyber Round 3 kept | liboqs 0.11.0 | 2024-09-26 | `pkg:github/open-quantum-safe/liboqs@0.11.0` |[^2] |
| ML-DSA updated to final FIPS 204; Kyber noted as last release to include it | liboqs 0.12.0 | 2024-12-09 | `pkg:github/open-quantum-safe/liboqs@0.12.0` |[^2] |
| Default ML-KEM implementation becomes `mlkem-native` | liboqs 0.13.0 | 2025-04-16 | `pkg:github/open-quantum-safe/liboqs@0.13.0` |[^2] |
| Dilithium removed; SLH-DSA added from `slhdsa-c` | liboqs 0.15.0 | 2025-11-14 | `pkg:github/open-quantum-safe/liboqs@0.15.0` |[^2] |
| SPHINCS+ removed; `mldsa-native` default ML-DSA implementation | liboqs 0.16.0 | 2026-07-09 | `pkg:github/open-quantum-safe/liboqs@0.16.0` |[^3] |
| Classic McEliece off by default (release candidate) | liboqs 0.17.0-rc1 | 2026-12-01 | `pkg:github/open-quantum-safe/liboqs@0.17.0-rc1` |[^3] |
| Composite signatures removed | oqs-provider 0.10.0 | 2025-07-29 | `pkg:github/open-quantum-safe/oqs-provider@0.10.0` |[^8] |
| Pure SLH-DSA, for OpenSSL below 3.5; SPHINCS+ removed | oqs-provider 0.12.0 | 2026-10-08 | `pkg:github/open-quantum-safe/oqs-provider@0.12.0` |[^8] |

- The 0.12.0 notes: "This will be the last release of liboqs to include Kyber ... Applications should switch to ML-KEM (FIPS 203)." The newer README still lists Kyber at OQS tier 3.[^1][^2]
- oqs-provider dates are GitHub release dates; when each hybrid group was first added was not traced (2026-12-05).

## Configuration

- liboqs: `OQS_ALGS_ENABLED=STD` builds NIST-standardized algorithms; `OQS_MINIMAL_BUILD` takes a list, for example `-DOQS_MINIMAL_BUILD="KEM_ml_kem_768;SIG_ml_dsa_44"`.[^4]
- oqs-provider: activate in `openssl.cnf` or with `-provider oqsprovider`; list with `openssl list -kem-algorithms -provider oqsprovider`.[^5][^6]

```
[provider_sect]
default = default_sect
oqsprovider = oqsprovider_sect
[oqsprovider_sect]
activate = 1
```

- Disabling classical: not applicable to liboqs; TLS group lists belong to OpenSSL (`-groups`, `SSL_set1_groups_list`, `Groups` in `openssl.cnf`).[^5]

## Vendor commitments

None dated (checked 2026-12-05); the README disclaims "commitment for duplicating the efforts going into the development of production quality PQ crypto in openssl's default provider".[^6]

## Open work

Checked 2026-12-05 on GitHub.

- liboqs issue 2737 and pull request 2759 track 0.17.0; pull requests 2743 and 2744 update `mlkem-native` and `mldsa-native` to v2.1.0.[^7][^12]
- liboqs issue 2721 (open): ML-DSA AVX2 verification in 0.12.0 to 0.15.0 "accepts non-conforming signatures and rejects a valid one", "not reproducible on 0.16.0".[^13]
- oqs-provider issue 821 (open since 2026-09-02): maintainer proposal "Remove support for standardized algorithms".[^9]
- oqs-provider issue 847 "Split out support for hybrid algorithms"; draft pull request 846 (demonstration "not for merge"); 855 (`OQS_CEDE_HYBRIDS` disables hybrids); 870 (deprecation notice for 821); all open.[^14]
- oqs-provider issue 871: no opt-in for liboqs ML-DSA and ML-KEM on OpenSSL 3.5 or later; the filter also disables method caching.[^11]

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
