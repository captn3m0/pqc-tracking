---
title: OpenSSL
description: TLS and general-purpose cryptography library used by most open source servers and clients.
vendor: OpenSSL Foundation
website: https://www.openssl-library.org/
purl: pkg:generic/openssl
reviewed: 2026-12-05
---

OpenSSL provides the TLS implementation and cryptographic primitives behind a large share of open source software, including [curl](/software/curl/), [nginx](/software/nginx/), [PHP](/software/php/), [Node.js](/software/nodejs/) and [Python](/software/python/). What those projects can do with post-quantum cryptography depends mostly on which OpenSSL version they are built against.

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is **default** from 3.5.0. A client sends key shares for both X25519MLKEM768 and [X25519](/algorithms/x25519/) without any configuration.
- Authentication in TLS 1.3: [ML-DSA](/algorithms/ml-dsa/) signature algorithms are in the default list from 3.5.0. A server needs an ML-DSA certificate and key to use them.
- Primitives: [ML-KEM](/algorithms/ml-kem/), ML-DSA and [SLH-DSA](/algorithms/slh-dsa/) are **available** from 3.5.0 in the default and FIPS providers.
- Versions before 3.5 are **classical** unless a third-party provider is loaded.
- Classical groups **can be disabled** by the application or the administrator with the `Groups` setting.

## Cryptographic operations

### TLS key agreement

OpenSSL acts as client or server. From 3.5.0 the default TLS group list is [1]:

```
?*X25519MLKEM768 / ?*X25519:?secp256r1 / ?X448:?secp384r1:?secp521r1 / ?ffdhe2048:?ffdhe3072
```

The changelog explains: "This means two key shares (X25519MLKEM768 and X25519) will be sent by default by the TLS client."[^1] The slashes separate preference tuples; a server prefers a group from an earlier tuple.

3.5.0 also added the hybrid groups [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/).[^1] From 4.0.0, `SecP256r1MLKEM768` and `curveSM2MLKEM768` are appended to the first tuple of the default list, after `X25519MLKEM768`.[^2]

All of these are hybrid. Whether the hybrid group is used on a connection depends on the peer supporting it.

### TLS authentication

From 3.5.0: "The TLS Signature algorithms defaults now include all three ML-DSA variants as first algorithms."[^1] This lets a client verify, and a server present, a certificate with an ML-DSA key. The classical signature algorithms ([RSA](/algorithms/rsa/), [ECDSA](/algorithms/ecdsa-p256/), [Ed25519](/algorithms/ed25519/)) remain in the default list.

### Keys, signatures and certificates

The library generates keys, signs and verifies for applications. From 3.5.0 it implements ML-KEM (FIPS 203), ML-DSA (FIPS 204) and SLH-DSA (FIPS 205).[^1] From 3.6.0 it verifies LMS signatures (SP 800-208) and supports ML-KEM in CMS.[^3]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| ML-KEM, ML-DSA and SLH-DSA added | 3.5.0 | 2025-04-08 | `pkg:generic/openssl@3.5.0` |[^1] |
| Hybrid TLS groups X25519MLKEM768, SecP256r1MLKEM768, SecP384r1MLKEM1024 added | 3.5.0 | 2025-04-08 | `pkg:generic/openssl@3.5.0` |[^1] |
| X25519MLKEM768 first in the default TLS group list; client sends its key share by default | 3.5.0 | 2025-04-08 | `pkg:generic/openssl@3.5.0` |[^1] |
| ML-DSA first in the default TLS signature algorithms | 3.5.0 | 2025-04-08 | `pkg:generic/openssl@3.5.0` |[^1] |
| `DEFAULT` keyword and `-` prefix in group lists | 3.5.0 | 2025-04-08 | `pkg:generic/openssl@3.5.0` |[^1] |
| LMS signature verification; ML-KEM in CMS | 3.6.0 | 2025-10-01 | `pkg:generic/openssl@3.6.0` |[^3] |
| SecP256r1MLKEM768 and curveSM2MLKEM768 added to the default TLS group list | 4.0.0 | 2026-04-14 | `pkg:generic/openssl@4.0.0` |[^2] |

## Configuration

### Enabling PQC

No configuration is needed from 3.5.0 for TLS 1.3 key agreement. TLS 1.2 connections do not use the hybrid groups; see [TLS 1.3](/protocols/tls-1.3/).

To request one group explicitly from the command line [4]:

```
openssl s_client -connect example.com:443 -groups X25519MLKEM768
```

To list the TLS 1.3 groups a build supports [4]:

```
openssl list -tls1_3 -tls-groups
```

### Disabling classical algorithms

Set the group list to hybrid groups only. Applications do this with `SSL_CTX_set1_groups_list()`; administrators and command-line users use the `Groups` configuration command or the `-groups` option.[^4][^5]

```
Groups = X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024
```

From 3.5.0 a list can also start from the default and remove groups, for example `DEFAULT:-X25519`.[^1] A peer that supports none of the listed groups fails the handshake.

This restricts key agreement only. The classical half of each hybrid group is still an elliptic curve. Restricting certificate signatures is separate and uses the `SignatureAlgorithms` command.[^4]

Whether an application honours the system-wide OpenSSL configuration file, or sets its own group list, is up to the application. See the pages for each one.

## Open work

- `MLKEM512X25519` and `SecP256r1MLKEM512` hybrid TLS groups are **in progress**: they appear in the changelog section for the release after 4.1, which is not yet released (checked 2026-12-05).[^6]

## Distributions

OpenSSL series shipped by distributions, checked 2026-12-05. Series before 3.5 have no post-quantum algorithms.

| Distribution | OpenSSL package version | Hybrid TLS key agreement default | Source |
|---|---|---|---|
| Debian 12 (bookworm) | 3.0.22 | no |[^7] |
| Debian 13 (trixie) | 3.5.10 | yes |[^8] |
| Ubuntu 22.04 (jammy) | 3.0.2 | no |[^9] |
| Ubuntu 24.04 (noble) | 3.0.13 | no |[^10] |
| Ubuntu 26.04 (resolute) | 3.5.5 | yes |[^11] |
| Alpine 3.25 | 3.5.10 | yes |[^12] |

The third column is derived from the upstream series, not from the distribution's documentation. Distributions can change defaults through their own configuration.

## References

[^1]: OpenSSL changelog, "Changes between 3.4 and 3.5.0 [8 Apr 2025]". https://github.com/openssl/openssl/blob/master/CHANGES.md#openssl-35 (accessed 2026-12-05)
[^2]: OpenSSL changelog, "Changes between 3.6 and 4.0.0 [14 Apr 2026]". https://github.com/openssl/openssl/blob/master/CHANGES.md#openssl-40 (accessed 2026-12-05)
[^3]: OpenSSL changelog, "Changes between 3.5 and 3.6.0 [1 Oct 2025]". https://github.com/openssl/openssl/blob/master/CHANGES.md#openssl-36 (accessed 2026-12-05)
[^4]: SSL_CONF_cmd(3), OpenSSL 3.5 documentation, `-groups` and `Groups`. https://docs.openssl.org/3.5/man3/SSL_CONF_cmd/ (accessed 2026-12-05)
[^5]: SSL_CTX_set1_groups_list(3), OpenSSL 3.5 documentation. https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/ (accessed 2026-12-05)
[^6]: OpenSSL changelog, "Changes between 4.1 and 4.2 [xx XXX xxxx]". https://github.com/openssl/openssl/blob/master/CHANGES.md (accessed 2026-12-05)
[^7]: Debian package openssl in bookworm. https://packages.debian.org/bookworm/openssl (accessed 2026-12-05)
[^8]: Debian package openssl in trixie. https://packages.debian.org/trixie/openssl (accessed 2026-12-05)
[^9]: Ubuntu package openssl in jammy. https://packages.ubuntu.com/jammy/openssl (accessed 2026-12-05)
[^10]: Ubuntu package openssl in noble. https://packages.ubuntu.com/noble/openssl (accessed 2026-12-05)
[^11]: Ubuntu package openssl in resolute. https://packages.ubuntu.com/resolute/openssl (accessed 2026-12-05)
[^12]: Alpine package openssl, branch v3.25. https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64 (accessed 2026-12-05)
