---
title: LibreSSL
description: TLS library and libtls API forked from OpenSSL by the OpenBSD project.
vendor: OpenBSD
website: https://www.libressl.org/
purl: pkg:generic/libressl
reviewed: 2026-12-05
---

LibreSSL is the TLS library of OpenBSD. It provides `libcrypto`, `libssl` (OpenSSL-compatible API) and `libtls` (a simpler API). The libressl.org site did not return a page to `curl` (checked 2026-12-05), so release facts here come from the release notes on the OpenBSD mirror, the portable `ChangeLog` and the source.

## Summary

- Key agreement: the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is **default** in `libssl` from 4.3.0, first in both the client and the server list.[^2][^5]
- In `libtls`, `X25519MLKEM768` is first in the default curve list from 4.4.0. In 4.3.0 the `libtls` default was still `X25519,P-256,P-384`.[^3][^6][^7]
- No other post-quantum group is offered. The only hybrid is `X25519MLKEM768`; there is no pure [ML-KEM](/algorithms/ml-kem/) group (checked 2026-12-05).[^5]
- Authentication: [ML-DSA](/algorithms/ml-dsa/) exists only as an experimental API in the 4.5.0 development tree, not in a release.[^8] [SLH-DSA](/algorithms/slh-dsa/) is not in the source tree (checked 2026-12-05).[^9]
- Classical groups **can be disabled** with `SSL_CTX_set1_groups_list()` in `libssl` or `tls_config_set_ecdhecurves()` in `libtls`.[^10][^11]

## Cryptographic operations

### TLS key agreement

LibreSSL is client or server in [TLS 1.3](/protocols/tls-1.3/). The default `libssl` lists in the 4.3.0 and 4.4.0 tags are:[^5]

```
client: X25519MLKEM768, X25519, secp256r1, secp384r1, secp521r1
server: X25519MLKEM768, X25519, secp256r1, secp384r1
```

[X25519](/algorithms/x25519/) is the classical half of the hybrid. The group table marks `X25519MLKEM768` as needing TLS 1.3, and the code compares it with the connection's effective version.[^12] The 4.3.0 release notes say: "Support for MLKEM768_X25519 keyshare in TLS."[^3] The 4.4.0 notes say: "Use X25519MLKEM768 as the preferred group for TLSv1.3 connections in libtls."[^4]

### TLS authentication

Certificates and handshake signatures are classical. The post-quantum signature work listed under Open work is an API only.[^8]

### Primitives

`libcrypto` imported ML-KEM-768 and ML-KEM-1024 from BoringSSL in 4.1.0 as non-public API, and exposed a public ML-KEM API in 4.2.0 "not yet documented in a manpage".[^1][^2]

## Versions

Dates are the modification time of each release's notes file on the OpenBSD mirror (UTC).

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| ML-KEM-768 and ML-KEM-1024 imported, not public | 4.1.0 | 2025-04-30 | `pkg:generic/libressl@4.1.0` |[^1] |
| Public ML-KEM API, "will be used to support X25519MLKEM768 in libssl" | 4.2.0 | 2025-10-14 | `pkg:generic/libressl@4.2.0` |[^2] |
| `X25519MLKEM768` key share in TLS; first in `libssl` default groups; development release | 4.3.0 | 2026-04-18 | `pkg:generic/libressl@4.3.0` |[^3][^5] |
| `X25519MLKEM768` first in `libtls` default curves; first stable 4.4.x release | 4.4.0 | 2026-10-22 | `pkg:generic/libressl@4.4.0` |[^4][^6] |
| Fix for interoperability with peers sending more than 32 signature algorithms | 4.4.1, 4.3.5 | 2026-11-11 | `pkg:generic/libressl@4.4.1` |[^13][^14] |

The 4.3.0 notes call it "a development release for the 4.3.x branch".[^3]

LibreSSL 4.4.0 rejected a ClientHello with more than 32 signature algorithms. Reports 1446 and 1453 describe OpenSSL 4.1.0 clients hitting this, and both were closed after 4.4.1 and 4.3.5 were released.[^13][^14][^15]

## Configuration

### Enabling PQC

No configuration is needed in `libssl` from 4.3.0, or in `libtls` from 4.4.0. The current `libtls` manual says the value `default` means "currently X25519MLKEM768, X25519, P-256 and P-384".[^10]

### Disabling classical algorithms

`libssl`: `SSL_CTX_set1_groups_list()` takes a colon-separated list of names.[^11] The group list parser accepts the short name `X25519MLKEM768`.[^12]

```
SSL_CTX_set1_groups_list(ctx, "X25519MLKEM768");
```

`libtls`: `tls_config_set_ecdhecurves()` takes a comma-separated list in order of preference.[^10]

```
tls_config_set_ecdhecurves(config, "X25519MLKEM768");
```

With only the hybrid group, a peer that does not offer it cannot connect, and TLS 1.2 peers cannot use it.[^12] No configuration file or environment variable for this exists in the sources checked (2026-12-05).

## Vendor commitments

- 2025-10-14, in the 4.2.0 notes: the public ML-KEM API "will be used to support X25519MLKEM768 in libssl".[^2] Met in 4.3.0.[^3]

Nothing else is published (checked 2026-12-05).

## Open work

- In the 4.5.0 development section of the portable `ChangeLog`: "Added an experimental ML-DSA API based on BoringSSL's code." In progress, not in a release.[^8]
- Portable pull request 1462, "Link ML-DSA to build", was closed on 2026-11-10.[^16]
- Portable issue 1453 and issue 1446 (both closed) record the signature algorithm limit above.[^13][^15]
- No issue or pull request on the portable repository mentions SLH-DSA or Kyber support, apart from issue 1453 (checked 2026-12-05).[^9][^13]

## Distributions

Not checked (2026-12-05). The 4.4.0 notes say the release is "also available with OpenBSD 8.0".[^4]

## References

[^1]: LibreSSL 4.1.0 release notes. https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.1.0-relnotes.txt (accessed 2026-12-05)
[^2]: LibreSSL 4.2.0 release notes. https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.2.0-relnotes.txt (accessed 2026-12-05)
[^3]: LibreSSL 4.3.0 release notes. https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.3.0-relnotes.txt (accessed 2026-12-05)
[^4]: LibreSSL 4.4.0 release notes. https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.4.0-relnotes.txt (accessed 2026-12-05)
[^5]: LibreSSL `src/lib/libssl/t1_lib.c` at tag commit `8662e35d` (4.3.0) and `0fc62a7c` (4.4.0). https://raw.githubusercontent.com/libressl/openbsd/8662e35dbd36d8450a6d4c7188a65c580e4b339f/src/lib/libssl/t1_lib.c and https://raw.githubusercontent.com/libressl/openbsd/0fc62a7ccde3eed5e6825b9e54bd2a703b995a9d/src/lib/libssl/t1_lib.c (accessed 2026-12-05)
[^6]: LibreSSL `src/lib/libtls/tls_internal.h`, `TLS_ECDHE_CURVES`, at `8662e35d` and `0fc62a7c`. https://raw.githubusercontent.com/libressl/openbsd/0fc62a7ccde3eed5e6825b9e54bd2a703b995a9d/src/lib/libtls/tls_internal.h (accessed 2026-12-05)
[^7]: LibreSSL `src/lib/libtls/tls_internal.h` at `8662e35d`: `"X25519,P-256,P-384"`. https://raw.githubusercontent.com/libressl/openbsd/8662e35dbd36d8450a6d4c7188a65c580e4b339f/src/lib/libtls/tls_internal.h (accessed 2026-12-05)
[^8]: LibreSSL portable `ChangeLog`, 4.5.0 "In development", commit `faaa1b47`. https://raw.githubusercontent.com/libressl/portable/faaa1b47056907a473ff355279953b5080cd8f82/ChangeLog (accessed 2026-12-05)
[^9]: LibreSSL source tree listing at commit `dd3d6b54` (2026-12-02), no SLH-DSA or SPHINCS path; and a search of `libressl/portable` issues. https://api.github.com/repos/libressl/openbsd/git/trees/dd3d6b546f520d940bc138ca2468d1fde50ac53c?recursive=1 (accessed 2026-12-05)
[^10]: `tls_config_set_ecdhecurves(3)` source, `src/lib/libtls/man/tls_config_set_protocols.3` at `dd3d6b54`. https://raw.githubusercontent.com/libressl/openbsd/dd3d6b546f520d940bc138ca2468d1fde50ac53c/src/lib/libtls/man/tls_config_set_protocols.3 (accessed 2026-12-05)
[^11]: `SSL_CTX_set1_groups(3)` source at `dd3d6b54`. https://raw.githubusercontent.com/libressl/openbsd/dd3d6b546f520d940bc138ca2468d1fde50ac53c/src/lib/libssl/man/SSL_CTX_set1_groups.3 (accessed 2026-12-05)
[^12]: LibreSSL `src/lib/libssl/t1_lib.c` at `dd3d6b54`, `tls1_set_group_list()` and the group table. https://raw.githubusercontent.com/libressl/openbsd/dd3d6b546f520d940bc138ca2468d1fde50ac53c/src/lib/libssl/t1_lib.c (accessed 2026-12-05)
[^13]: LibreSSL portable issue 1453. https://github.com/libressl/portable/issues/1453 (accessed 2026-12-05)
[^14]: LibreSSL 4.4.1 and 4.3.5 release notes. https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.4.1-relnotes.txt and https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.3.5-relnotes.txt (accessed 2026-12-05)
[^15]: LibreSSL portable issue 1446. https://github.com/libressl/portable/issues/1446 (accessed 2026-12-05)
[^16]: LibreSSL portable pull request 1462. https://github.com/libressl/portable/pull/1462 (accessed 2026-12-05)
