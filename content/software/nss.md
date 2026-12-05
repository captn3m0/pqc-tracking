---
title: NSS
description: Network Security Services, the cryptographic library from Mozilla used by Firefox and many Linux tools.
vendor: Mozilla
website: https://firefox-source-docs.mozilla.org/security/nss/index.html
purl: pkg:generic/nss
reviewed: 2026-12-05
---

NSS provides TLS, X.509 and PKCS#11 handling to [Firefox](/mozilla/firefox/) and to other applications. Its TLS library is called libssl.

## Summary

- Key agreement: the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/), called `mlkem768x25519` in NSS, is **default** from 3.118. The release notes say "Make mlkem768x25519 the default."[^3]
- [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) are **available** from 3.118. They are in the default group table in the source.[^3][^8]
- A pure [ML-KEM](/algorithms/ml-kem/) group, `MLKEM1024`, is supported from 3.126 and is turned off by policy; an application has to opt in.[^4][^5][^9]
- Authentication: [ML-DSA](/algorithms/ml-dsa/) keys and signatures are in NSS from 3.116 to 3.118, TLS tests landed in 3.128, and certificate chain validation in 3.134.[^2][^3][^6][^7]
- [SLH-DSA](/algorithms/slh-dsa/): no NSS bug mentions it (checked 2026-12-05).[^13]
- Classical groups **can be disabled** per application with `SSL_NamedGroupConfig`, or system-wide with the policy options `disallow` and `allow`.[^8][^10][^11]
- Pre-standard Kyber is **removed** in 3.129.[^5]

## Cryptographic operations

### TLS key agreement

NSS acts as client or server. At the pinned source, the group table lists in order: `mlkem768x25519`, X25519, secp256r1, secp384r1, secp521r1, `secp256r1mlkem768`, `secp384r1mlkem1024`, pure `mlkem1024`, then the FFDHE groups.[^8] A socket starts with every group in that table enabled, and the algorithm policy can then remove some.[^8][^12]

Policy turns off `MLKEM1024` in TLS key exchange. The source comment says "ML-KEM-1024 is off by default in TLS key exchange; applications must opt in with NSS_SetAlgorithmPolicy(SEC_OID_ML_KEM_1024, NSS_USE_ALG_IN_SSL_KX, 0)".[^9] Release 3.130 changed the policy for the `mlkem1024` group "and others".[^4]

The three hybrid groups are hybrid; `MLKEM1024` is pure and key agreement only.

### TLS authentication

ML-DSA-44, ML-DSA-65 and ML-DSA-87 are in the default signature scheme list after the classical schemes. They apply in TLS 1.3 or later only, and only when a PKCS#11 token provides `CKM_ML_DSA`.[^8]

### Keys and certificates

NSS reads and writes ML-KEM and ML-DSA keys, and `certutil` supports ML-KEM end-entity keys from 3.134.[^7] ML-KEM-512 exists in softoken and freebl from 3.129.[^5]

## Versions

NSS release notes carry the release date. The newest notes are 3.134 (2026-11-18). The tag `NSS_3_135_RTM` exists (2026-12-04) but the release notes page for 3.135 returned 404 (checked 2026-12-05).[^1][^14]

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Pre-standard Xyber768d00 in libssl, opt-in by policy | 3.97 | 2024-01-22 | `pkg:generic/nss@3.97` |[^2] |
| ML-KEM-768 in softoken, and libssl support for `mlkem768x25519` | 3.105 | 2024-09-26 | `pkg:generic/nss@3.105` |[^2] |
| ML-DSA keys, PKCS#11 mechanism and OIDs; Kyber disabled | 3.116 | 2025-09-11 | `pkg:generic/nss@3.116` |[^2] |
| `mlkem768x25519` becomes the default; `secp256r1mlkem768` and `secp384r1mlkem1024` added; ML-DSA sign and verify | 3.118 | 2025-11-18 | `pkg:generic/nss@3.118` |[^3] |
| `MLKEM1024` named group | 3.126 | 2026-07-17 | `pkg:generic/nss@3.126` |[^4] |
| ML-DSA TLS tests and TLS patch | 3.128 | 2026-08-26 | `pkg:generic/nss@3.128` |[^6] |
| Pre-standard Kyber removed; ML-KEM-512 in freebl and softoken | 3.129 | 2026-09-09 | `pkg:generic/nss@3.129` |[^5] |
| Policy updated for `mlkem1024` | 3.130 | 2026-09-23 | `pkg:generic/nss@3.130` |[^4] |
| Better policy enforcement for ML-DSA | 3.131 | 2026-10-06 | `pkg:generic/nss@3.131` |[^7] |
| ML-DSA signatures verified in certificate chain validation; `MLKEM1024` in `tstclnt` and `selfserv` | 3.134 | 2026-11-18 | `pkg:generic/nss@3.134` |[^7] |

Dates are those printed in each release note. The 3.118 entry for the default comes from the bug list "Bug 1983313 - Make mlkem768x25519 the default."; the notes do not say what the previous default was.[^3]

## Configuration

### Enabling PQC

The three hybrid groups need no configuration. `MLKEM1024` is pure and needs the policy call quoted above, in the application, before the group is offered.[^9]

### Disabling classical algorithms

Per application: `SSL_NamedGroupConfig` "enables all groups in |groups| while disabling all other groups".[^10] Passing only `ssl_grp_kem_mlkem768x25519` would leave only the hybrid group; a peer without it cannot connect. For testing, `tstclnt -I` takes "Comma separated list of enabled groups"; its group names include `x25519mlkem768`, `secp256r1mlkem768` and `secp384r1mlkem1024`.[^11][^15]

System-wide: the NSS policy configuration accepts `disallow=` and `allow=` lists, parsed disallow first. The source documents `config="disallow=all allow=sha1:sha256:secp256r1:secp384r1"`.[^12] Group names for TLS key exchange include `CURVE25519`, `SECP256R1`, `X25519MLKEM768`, `SECP256R1MLKEM768`, `SECP384R1MLKEM1024` and `MLKEM1024`; signature names include `ECDSA`, `ED25519`, `RSA-PSS` and `ML-DSA-65`.[^12] The flag `policy-lock` stops applications changing the policy.[^12] How libssl behaves with X25519 disallowed while the hybrid group is allowed was not tested (2026-12-05).

## Vendor commitments

Nothing published as a dated commitment in the release notes or Bugzilla for NSS (checked 2026-12-05).[^13]

## Open work

Open NSS bugs on Bugzilla, checked 2026-12-05.[^13]

- Bug 1871629, "[meta] ML-KEM support", assigned, opened 2023-12-23.
- Bug 2065004, "Server with ML-DSA certificate cannot wrap resumption tickets", assigned, opened 2026-08-20.
- Bug 2064956, "HPKE ML-KEM-768 + X25519 (XWing)", new, opened 2026-08-20.
- Bugs 2065003 and 2066434, BoGo test work for ML-DSA, open.
- Bug 2066043, "MLKEM performance is 10x slower than it should be", new.

A search of the NSS product for "SLH-DSA" and "SPHINCS" returned no bugs.[^13]

## Distributions

Not checked (2026-12-05). The library version a distribution ships decides which row of the Versions table applies.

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
