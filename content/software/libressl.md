---
title: LibreSSL
description: TLS library and libtls API forked from OpenSSL by the OpenBSD project.
vendor: OpenBSD
website: https://www.libressl.org/
purl: pkg:generic/libressl
---

[LibreSSL](https://www.libressl.org/) is the TLS library and `libtls` API that the OpenBSD project forked from OpenSSL.

The hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) has been the default in `libssl` since 4.3.0, first in both the client and server lists. In `libtls` it has been first in the default curve list since 4.4.0, while the 4.3.0 `libtls` default was [`X25519,P-256,P-384`](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.2.0-relnotes.txt). It is [the only post-quantum group offered](https://raw.githubusercontent.com/libressl/openbsd/8662e35dbd36d8450a6d4c7188a65c580e4b339f/src/lib/libssl/t1_lib.c), and there is no pure [ML-KEM](/algorithms/ml-kem/) group. [ML-DSA](/algorithms/ml-dsa/) exists only as an experimental API in the 4.5.0 development tree and not in a release, and [SLH-DSA](/algorithms/slh-dsa/) is not in the [source tree](https://raw.githubusercontent.com/libressl/portable/faaa1b47056907a473ff355279953b5080cd8f82/ChangeLog). Programs can drop classical groups with `SSL_CTX_set1_groups_list()` in `libssl` or `tls_config_set_ecdhecurves()` in [`libtls`](https://raw.githubusercontent.com/libressl/openbsd/dd3d6b546f520d940bc138ca2468d1fde50ac53c/src/lib/libtls/man/tls_config_set_protocols.3).

{: .guidance }
> To require the hybrid group, call `SSL_CTX_set1_groups_list(ctx, "X25519MLKEM768")` in `libssl` or `tls_config_set_ecdhecurves(config, "X25519MLKEM768")` in `libtls`.

## Cryptographic operations

- Release facts here come from the OpenBSD mirror release notes, the portable `ChangeLog` and the source, because libressl.org returned no page to `curl` (2026-12-05).
- **TLS key agreement**: client or server in [TLS 1.3](/protocols/tls-1.3/). Default `libssl` lists at [4.3.0 and 4.4.0](https://raw.githubusercontent.com/libressl/openbsd/8662e35dbd36d8450a6d4c7188a65c580e4b339f/src/lib/libssl/t1_lib.c):

```
client: X25519MLKEM768, X25519, secp256r1, secp384r1, secp521r1
server: X25519MLKEM768, X25519, secp256r1, secp384r1
```

- [X25519](/algorithms/x25519/) is the classical half; the group table marks `X25519MLKEM768` as [TLS 1.3 only](https://raw.githubusercontent.com/libressl/openbsd/dd3d6b546f520d940bc138ca2468d1fde50ac53c/src/lib/libssl/t1_lib.c). [Notes](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.3.0-relnotes.txt): 4.3.0 "Support for MLKEM768_X25519 keyshare in TLS."; 4.4.0 "Use X25519MLKEM768 as the preferred group for TLSv1.3 connections in libtls."
- **TLS authentication**: certificates and handshake signatures are classical; the post-quantum signature work is an API only.
- **Primitives**: [`libcrypto` imported](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.1.0-relnotes.txt) ML-KEM-768 and ML-KEM-1024 from BoringSSL in 4.1.0 as non-public API, public in 4.2.0 "not yet documented in a manpage".

## Versions

Dates are the modification time of each release's notes file on the OpenBSD mirror (UTC).

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| ML-KEM-768 and ML-KEM-1024 imported, not public | 4.1.0 | 2025-04-30 | `pkg:generic/libressl@4.1.0` | [release notes](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.1.0-relnotes.txt) |
| Public ML-KEM API, "will be used to support X25519MLKEM768 in libssl" | 4.2.0 | 2025-10-14 | `pkg:generic/libressl@4.2.0` | [release notes](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.2.0-relnotes.txt) |
| `X25519MLKEM768` key share in TLS; first in `libssl` default groups; "a development release for the 4.3.x branch" | 4.3.0 | 2026-04-18 | `pkg:generic/libressl@4.3.0` | [release notes](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.3.0-relnotes.txt) |
| `X25519MLKEM768` first in `libtls` default curves; first stable 4.4.x release | 4.4.0 | 2026-10-22 | `pkg:generic/libressl@4.4.0` | [release notes](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.4.0-relnotes.txt) |
| Fix for interoperability with peers sending more than 32 signature algorithms | 4.4.1, 4.3.5 | 2026-11-11 | `pkg:generic/libressl@4.4.1` | [tracker](https://github.com/libressl/portable/issues/1453) |

4.4.0 rejected a ClientHello with more than 32 signature algorithms; reports 1446 and 1453 describe OpenSSL 4.1.0 clients hitting this, both closed after [4.4.1 and 4.3.5](https://github.com/libressl/portable/issues/1453).

## Configuration

### Enabling PQC

No configuration from 4.3.0 in `libssl` or 4.4.0 in `libtls`; [the `libtls` manual says](https://raw.githubusercontent.com/libressl/openbsd/dd3d6b546f520d940bc138ca2468d1fde50ac53c/src/lib/libtls/man/tls_config_set_protocols.3) `default` means "currently X25519MLKEM768, X25519, P-256 and P-384".

### Disabling classical algorithms

- `libssl`: colon-separated list; the parser accepts the short name [`X25519MLKEM768`](https://raw.githubusercontent.com/libressl/openbsd/dd3d6b546f520d940bc138ca2468d1fde50ac53c/src/lib/libssl/man/SSL_CTX_set1_groups.3).

```
SSL_CTX_set1_groups_list(ctx, "X25519MLKEM768");
```

- `libtls`: comma-separated, in [order of preference](https://raw.githubusercontent.com/libressl/openbsd/dd3d6b546f520d940bc138ca2468d1fde50ac53c/src/lib/libtls/man/tls_config_set_protocols.3).

```
tls_config_set_ecdhecurves(config, "X25519MLKEM768");
```

- A peer not offering the hybrid group cannot connect, and TLS 1.2 peers cannot use it. No configuration file or environment variable exists in the sources checked (2026-12-05).

## Vendor commitments

2025-10-14, 4.2.0 notes: the public ML-KEM API "will be used to support X25519MLKEM768 in libssl"; [met in 4.3.0](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.2.0-relnotes.txt). Nothing else published.

## Open work

- Portable `ChangeLog` 4.5.0 development section: "Added an experimental ML-DSA API based on BoringSSL's code." In progress. See the [ChangeLog](https://raw.githubusercontent.com/libressl/portable/faaa1b47056907a473ff355279953b5080cd8f82/ChangeLog).
- Portable pull request 1462, "Link ML-DSA to build", [closed 2026-11-10](https://github.com/libressl/portable/pull/1462).
- Issues 1453 and 1446 (closed) record the [signature algorithm limit](https://github.com/libressl/portable/issues/1453).
- No portable issue or pull request mentions SLH-DSA or Kyber support, apart from issue [1453](https://github.com/libressl/portable/issues/1453).

## Distributions

Not checked (2026-12-05). [The 4.4.0 notes](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.4.0-relnotes.txt) say the release is "also available with OpenBSD 8.0".
