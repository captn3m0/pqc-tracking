---
title: NSS
description: Network Security Services, the cryptographic library from Mozilla used by Firefox and many Linux tools.
vendor: Mozilla
website: https://firefox-source-docs.mozilla.org/security/nss/index.html
purl: pkg:generic/nss
---

[NSS](https://firefox-source-docs.mozilla.org/security/nss/index.html), short for Network Security Services, is Mozilla's cryptographic library. Firefox and many Linux tools use it.

NSS calls the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) `mlkem768x25519`, and it has been the default since 3.118; the release notes say "Make mlkem768x25519 the default."[^3] [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) are available from 3.118 and sit in the default group table.[^3][^8] A pure [ML-KEM](/algorithms/ml-kem/) group, `MLKEM1024`, is supported from 3.126 but off by policy, so an application must opt in. Pre-standard Kyber was removed in 3.129.[^4][^5][^9][^10] [ML-DSA](/algorithms/ml-dsa/) keys and signatures arrived between 3.116 and 3.118, TLS tests in 3.128 and certificate chain validation in 3.134. No NSS bug mentions [SLH-DSA](/algorithms/slh-dsa/) (checked 2026-12-05).[^2][^3][^6][^7][^13] An application can drop classical groups with `SSL_NamedGroupConfig`, or a system can with the policy settings `disallow` and `allow`.[^5][^8][^10][^11]

{: .guidance }
> To leave only the hybrid group, pass only `ssl_grp_kem_mlkem768x25519` to `SSL_NamedGroupConfig`, which "enables all groups in |groups| while disabling all other groups".[^10]

{: .blocked }
> No NSS vendor commitment is published as a dated commitment in the release notes or Bugzilla (checked 2026-12-05).[^13]

## Cryptographic operations

- **TLS key agreement** (client or server): the group table lists in order `mlkem768x25519`, X25519, secp256r1, secp384r1, secp521r1, `secp256r1mlkem768`, `secp384r1mlkem1024`, pure `mlkem1024`, then FFDHE groups; a socket starts with all enabled and policy can remove some.[^8][^12]
- `MLKEM1024` is pure and key agreement only. Source comment: "ML-KEM-1024 is off by default in TLS key exchange; applications must opt in with NSS_SetAlgorithmPolicy(SEC_OID_ML_KEM_1024, NSS_USE_ALG_IN_SSL_KX, 0)".[^9] Release 3.130 changed the policy for `mlkem1024` "and others".[^4]
- **TLS authentication**: ML-DSA-44, ML-DSA-65 and ML-DSA-87 are in the default signature scheme list after the classical schemes, TLS 1.3 or later only, and only when a PKCS#11 token provides `CKM_ML_DSA`.[^8]
- **Keys and certificates**: NSS reads and writes ML-KEM and ML-DSA keys; `certutil` supports ML-KEM end-entity keys from 3.134; ML-KEM-512 is in softoken and freebl from 3.129.[^5][^7]

## Versions

Newest release notes are 3.134 (2026-11-18); tag `NSS_3_135_RTM` exists (2026-12-04) but the 3.135 notes returned 404 (checked 2026-12-05).[^1][^14] Dates are those in each release note.

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Pre-standard Xyber768d00 in libssl, opt-in by policy | 3.97 | 2024-01-22 | `pkg:generic/nss@3.97` |[^2] |
| ML-KEM-768 in softoken; libssl `mlkem768x25519` | 3.105 | 2024-09-26 | `pkg:generic/nss@3.105` |[^2] |
| ML-DSA keys, PKCS#11 mechanism and OIDs; Kyber disabled | 3.116 | 2025-09-11 | `pkg:generic/nss@3.116` |[^2] |
| `mlkem768x25519` default; `secp256r1mlkem768`, `secp384r1mlkem1024` added; ML-DSA sign and verify | 3.118 | 2025-11-18 | `pkg:generic/nss@3.118` |[^3] |
| `MLKEM1024` named group | 3.126 | 2026-07-17 | `pkg:generic/nss@3.126` |[^4] |
| ML-DSA TLS tests and TLS patch | 3.128 | 2026-08-26 | `pkg:generic/nss@3.128` |[^6] |
| Pre-standard Kyber removed; ML-KEM-512 in freebl and softoken | 3.129 | 2026-09-09 | `pkg:generic/nss@3.129` |[^5] |
| Policy updated for `mlkem1024` | 3.130 | 2026-09-23 | `pkg:generic/nss@3.130` |[^4] |
| Better policy enforcement for ML-DSA | 3.131 | 2026-10-06 | `pkg:generic/nss@3.131` |[^7] |
| ML-DSA verified in chain validation; `MLKEM1024` in `tstclnt` and `selfserv` | 3.134 | 2026-11-18 | `pkg:generic/nss@3.134` |[^7] |

The 3.118 default comes from "Bug 1983313 - Make mlkem768x25519 the default."; the notes do not say what the previous default was.[^3]

## Configuration

### Enabling PQC

The three hybrid groups need no configuration. `MLKEM1024` needs the policy call quoted above, in the application.[^9]

### Disabling classical algorithms

- Per application: `SSL_NamedGroupConfig`; a peer without the hybrid group then cannot connect.[^10]
- Testing: `tstclnt -I` takes "Comma separated list of enabled groups", including `x25519mlkem768`, `secp256r1mlkem768`, `secp384r1mlkem1024`.[^11][^15]
- System-wide: policy `disallow=` and `allow=` lists, disallow parsed first, e.g. `config="disallow=all allow=sha1:sha256:secp256r1:secp384r1"`.[^12]
- Policy group names: `CURVE25519`, `SECP256R1`, `X25519MLKEM768`, `SECP256R1MLKEM768`, `SECP384R1MLKEM1024`, `MLKEM1024`; signature names include `ECDSA`, `ED25519`, `RSA-PSS`, `ML-DSA-65`. The flag `policy-lock` stops applications changing the policy.[^12]
- libssl behaviour with X25519 disallowed and the hybrid group allowed was not tested (2026-12-05).

## Open work

Open NSS bugs, checked 2026-12-05.[^13]

- 1871629 "[meta] ML-KEM support", assigned, opened 2023-12-23.
- 2065004 "Server with ML-DSA certificate cannot wrap resumption tickets", assigned, opened 2026-08-20.
- 2064956 "HPKE ML-KEM-768 + X25519 (XWing)", new, opened 2026-08-20.
- 2065003 and 2066434, BoGo test work for ML-DSA, open.
- 2066043 "MLKEM performance is 10x slower than it should be", new.
- A search for "SLH-DSA" and "SPHINCS" returned no bugs.

## Distributions

Not checked (2026-12-05).

## References

[^1]: NSS release notes index and tags. https://firefox-source-docs.mozilla.org/security/nss/releases/index.html and https://hg.mozilla.org/projects/nss/json-tags (accessed 2026-12-05)
[^2]: NSS release notes 3.97, 3.105, 3.116. https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_105.html (accessed 2026-12-05); same path with `nss_3_97.html` and `nss_3_116.html`
[^3]: NSS 3.118 release notes (2025-11-18). https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_118.html (accessed 2026-12-05)
[^4]: NSS 3.126 and 3.130 release notes. https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_126.html and https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_130.html (accessed 2026-12-05)
[^5]: NSS 3.129 release notes (2026-09-09). https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_129.html (accessed 2026-12-05)
[^6]: NSS 3.128 release notes (2026-08-26). https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_128.html (accessed 2026-12-05)
[^7]: NSS 3.131 and 3.134 release notes. https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_131.html and https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_134.html (accessed 2026-12-05)
[^8]: NSS `lib/ssl/sslsock.c` and `lib/ssl/ssl3con.c` at changeset `d6f3ac908ea8` (`NSS_3_135_RTM`). https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/lib/ssl/sslsock.c and https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/lib/ssl/ssl3con.c (accessed 2026-12-05)
[^9]: NSS `lib/util/secoid.c` at changeset `d6f3ac908ea8`. https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/lib/util/secoid.c (accessed 2026-12-05)
[^10]: NSS `lib/ssl/ssl.h` at changeset `d6f3ac908ea8`, comment on `SSL_NamedGroupConfig`. https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/lib/ssl/ssl.h (accessed 2026-12-05)
[^11]: NSS `cmd/tstclnt/tstclnt.c` at changeset `d6f3ac908ea8`. https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/cmd/tstclnt/tstclnt.c (accessed 2026-12-05)
[^12]: NSS `lib/pk11wrap/pk11pars.c` at changeset `d6f3ac908ea8`, policy configuration format and names; and `lib/ssl/sslgrp.c`, policy check on groups. https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/lib/pk11wrap/pk11pars.c (accessed 2026-12-05)
[^13]: Mozilla Bugzilla, REST search of product NSS for "ML-KEM", "ML-DSA", "mlkem", "SLH-DSA", "SPHINCS". https://bugzilla.mozilla.org/rest/bug?product=NSS&quicksearch=ML-KEM (accessed 2026-12-05)
[^14]: NSS 3.135 release notes, returned 404. https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_135.html (accessed 2026-12-05)
[^15]: NSS `cmd/lib/secutil.c` at changeset `d6f3ac908ea8`, group names for `tstclnt -I`. https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/cmd/lib/secutil.c (accessed 2026-12-05)
