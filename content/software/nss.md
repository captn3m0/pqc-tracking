---
title: NSS
description: Network Security Services, the cryptographic library from Mozilla used by Firefox and many Linux tools.
vendor: Mozilla
website: https://firefox-source-docs.mozilla.org/security/nss/index.html
purl: pkg:generic/nss
---

[NSS](https://firefox-source-docs.mozilla.org/security/nss/index.html), short for Network Security Services, is Mozilla's cryptographic library. Firefox and many Linux tools use it.

NSS calls the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) `mlkem768x25519`, and it has been the default since 3.118; [the release notes say](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_118.html) "Make mlkem768x25519 the default." [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) are available from 3.118 and sit in the default group table. A pure [ML-KEM](/algorithms/ml-kem/) group, `MLKEM1024`, is supported from 3.126 but off by policy, so an application must opt in. Pre-standard Kyber was removed in [3.129](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_126.html). [ML-DSA](/algorithms/ml-dsa/) keys and signatures arrived between 3.116 and 3.118, TLS tests in 3.128 and [certificate chain validation in 3.134](https://bugzilla.mozilla.org/rest/bug?product=NSS&quicksearch=ML-KEM). No NSS bug mentions [SLH-DSA](/algorithms/slh-dsa/). An application can drop classical groups with `SSL_NamedGroupConfig`, or a system can with the policy settings `disallow` and [`allow`](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_129.html).

{: .guidance }
> To leave only the hybrid group, pass only `ssl_grp_kem_mlkem768x25519` to [`SSL_NamedGroupConfig`](https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/lib/ssl/ssl.h), which "enables all groups in |groups| while disabling all other groups".

{: .blocked }
> No NSS vendor commitment is published as a dated commitment in the release notes or Bugzilla.

## Cryptographic operations

- **TLS key agreement** (client or server): the group table lists in order `mlkem768x25519`, X25519, secp256r1, secp384r1, secp521r1, `secp256r1mlkem768`, `secp384r1mlkem1024`, pure `mlkem1024`, then FFDHE groups; a socket starts with all enabled and policy [can remove some](https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/lib/ssl/sslsock.c).
- `MLKEM1024` is pure key agreement only. The [source comment](https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/lib/util/secoid.c): "ML-KEM-1024 is off by default in TLS key exchange; applications must opt in with NSS_SetAlgorithmPolicy(SEC_OID_ML_KEM_1024, NSS_USE_ALG_IN_SSL_KX, 0)". [Release 3.130](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_126.html) changed the policy for `mlkem1024` "and others".
- **TLS authentication**: ML-DSA-44, ML-DSA-65 and ML-DSA-87 are in the default signature scheme list after the classical schemes, TLS 1.3 or later only, and only when a PKCS#11 token provides `CKM_ML_DSA`.
- **Keys and certificates**: NSS reads and writes ML-KEM and ML-DSA keys; `certutil` supports ML-KEM end-entity keys from 3.134; ML-KEM-512 is in softoken and freebl from [3.129](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_129.html).

## Versions

Newest release notes are 3.134 (2026-11-18); tag `NSS_3_135_RTM` exists (2026-12-04) but the 3.135 [notes returned 404](https://firefox-source-docs.mozilla.org/security/nss/releases/index.html). Dates are those in each release note.

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Pre-standard Xyber768d00 in libssl, opt-in by policy | 3.97 | 2024-01-22 | `pkg:generic/nss@3.97` | [release notes](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_105.html) |
| ML-KEM-768 in softoken; libssl `mlkem768x25519` | 3.105 | 2024-09-26 | `pkg:generic/nss@3.105` | [release notes](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_105.html) |
| ML-DSA keys, PKCS#11 mechanism and OIDs; Kyber disabled | 3.116 | 2025-09-11 | `pkg:generic/nss@3.116` | [release notes](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_105.html) |
| `mlkem768x25519` default; `secp256r1mlkem768`, `secp384r1mlkem1024` added; ML-DSA sign and verify | 3.118 | 2025-11-18 | `pkg:generic/nss@3.118` | [release notes](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_118.html) |
| `MLKEM1024` named group | 3.126 | 2026-07-17 | `pkg:generic/nss@3.126` | [release notes](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_126.html) |
| ML-DSA TLS tests and TLS patch | 3.128 | 2026-08-26 | `pkg:generic/nss@3.128` | [release notes](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_128.html) |
| Pre-standard Kyber removed; ML-KEM-512 in freebl and softoken | 3.129 | 2026-09-09 | `pkg:generic/nss@3.129` | [release notes](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_129.html) |
| Policy updated for `mlkem1024` | 3.130 | 2026-09-23 | `pkg:generic/nss@3.130` | [release notes](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_126.html) |
| Better policy enforcement for ML-DSA | 3.131 | 2026-10-06 | `pkg:generic/nss@3.131` | [release notes](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_131.html) |
| ML-DSA verified in chain validation; `MLKEM1024` in `tstclnt` and `selfserv` | 3.134 | 2026-11-18 | `pkg:generic/nss@3.134` | [release notes](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_131.html) |

The 3.118 default comes from "Bug 1983313 - Make mlkem768x25519 the default."; the notes do not say what the [previous default](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_118.html) was.

## Configuration

### Enabling PQC

The three hybrid groups need no configuration. `MLKEM1024` needs the policy call quoted above, in the application.

### Disabling classical algorithms

- Per application: `SSL_NamedGroupConfig`; a peer without the hybrid group [then cannot connect](https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/lib/ssl/ssl.h).
- Testing: `tstclnt -I` takes "Comma separated list of enabled groups", including `x25519mlkem768`, `secp256r1mlkem768`, [`secp384r1mlkem1024`](https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/cmd/tstclnt/tstclnt.c).
- System-wide: policy `disallow=` and `allow=` lists, disallow parsed first, e.g. [`config="disallow=all allow=sha1:sha256:secp256r1:secp384r1"`](https://hg-edge.mozilla.org/projects/nss/raw-file/d6f3ac908ea8f1c9f82ad4d18e0caf8b88120ce6/lib/pk11wrap/pk11pars.c).
- Policy group names: `CURVE25519`, `SECP256R1`, `X25519MLKEM768`, `SECP256R1MLKEM768`, `SECP384R1MLKEM1024`, `MLKEM1024`; signature names include `ECDSA`, `ED25519`, `RSA-PSS`, `ML-DSA-65`. The flag `policy-lock` stops applications changing the policy.
- libssl behaviour with X25519 disallowed and the hybrid group allowed was not tested (2026-12-05).

## Open work

[Open NSS bugs](https://bugzilla.mozilla.org/rest/bug?product=NSS&quicksearch=ML-KEM).

- 1871629 "[meta] ML-KEM support", assigned, opened 2023-12-23.
- 2065004 "Server with ML-DSA certificate cannot wrap resumption tickets", assigned, opened 2026-08-20.
- 2064956 "HPKE ML-KEM-768 + X25519 (XWing)", new, opened 2026-08-20.
- 2065003 and 2066434, BoGo test work for ML-DSA, open.
- 2066043 "MLKEM performance is 10x slower than it should be", new.
- A search for "SLH-DSA" and "SPHINCS" returned no bugs.

## Distributions

Not checked (2026-12-05).
