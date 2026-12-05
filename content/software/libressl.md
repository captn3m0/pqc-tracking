---
title: LibreSSL
description: TLS library and libtls API forked from OpenSSL by the OpenBSD project.
vendor: OpenBSD
website: https://www.libressl.org/
purl: pkg:generic/libressl
---

[LibreSSL](https://www.libressl.org/) is the TLS library and `libtls` API that the OpenBSD project forked from OpenSSL.

[ML-KEM](/algorithms/ml-kem/)-768 and -1024 were imported from BoringSSL in [4.1.0](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.1.0-relnotes.txt) (2025-04-30) as non-public API and made public in [4.2.0](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.2.0-relnotes.txt) (2025-10-14). The hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) arrived in TLS in [4.3.0](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.3.0-relnotes.txt) (2026-04-18). [ML-DSA](/algorithms/ml-dsa/) is only an experimental API in the 4.5.0 [development tree](https://raw.githubusercontent.com/libressl/portable/faaa1b47056907a473ff355279953b5080cd8f82/ChangeLog), and [SLH-DSA](/algorithms/slh-dsa/) is not in the source.

X25519MLKEM768 has been first in the default `libssl` group lists since 4.3.0, and first in the `libtls` default curves since [4.4.0](https://cdn.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.4.0-relnotes.txt) (2026-10-22). It is the only post-quantum group offered, and there is no pure ML-KEM group.

To require it, call `SSL_CTX_set1_groups_list(ctx, "X25519MLKEM768")` in `libssl` or `tls_config_set_ecdhecurves(config, "X25519MLKEM768")` in `libtls`.
