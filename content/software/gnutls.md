---
title: GnuTLS
description: TLS library from the GNU project, used by many Linux tools.
vendor: GnuTLS project
website: https://www.gnutls.org/
purl: pkg:generic/gnutls
---

[GnuTLS](https://www.gnutls.org/) is the TLS library from the GNU project, used by many Linux tools. Post-quantum support is compiled in only when a builder passes `--with-leancrypto`.

[X25519MLKEM768](/algorithms/x25519mlkem768/) and [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) arrived as experimental in [3.8.8](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS) (2024-11-05), after an experimental pre-standard `X25519Kyber768Draft00` in 3.8.7 (2024-08-15). 3.8.9 (2025-02-07) added [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/), and 3.8.10 (2025-07-08) made [ML-DSA](/algorithms/ml-dsa/) usable in TLS and moved all post-quantum support to leancrypto. [SLH-DSA](/algorithms/slh-dsa/) was not found.

The hybrid groups are not default: even in a leancrypto build they need a priority string and are not in `NORMAL` ([issue 1800](https://gitlab.com/gnutls/gnutls/-/issues/1800) asks for it). Pure ML-KEM cannot be used alone, and ML-DSA signs only when the certificate has an ML-DSA key.

To enable a hybrid group and drop the classical ones, use the priority string `NORMAL:-GROUP-ALL:+GROUP-X25519-MLKEM768`.
