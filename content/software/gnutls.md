---
title: GnuTLS
description: TLS library from the GNU project, used by many Linux tools.
vendor: GnuTLS project
website: https://www.gnutls.org/
purl: pkg:generic/gnutls
---

[GnuTLS](https://www.gnutls.org/) is the TLS library from the GNU project, used by many Linux tools.

Post-quantum support is compiled in only when a builder passes `--with-leancrypto`, which is [off unless enabled](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS). In such builds the hybrid groups [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) work from 3.8.8 and 3.8.9, but they need a priority string and are not in `NORMAL`. Pure [ML-KEM](/algorithms/ml-kem/) cannot be used alone, since the project's test expects a handshake with standalone `MLKEM768` or [`MLKEM1024` to fail](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/tests/pqc-hybrid-kx.sh). From 3.8.10, [ML-DSA](/algorithms/ml-dsa/)-44, -65 and -87 can sign TLS handshakes and are first in the default signature list in the source. [SLH-DSA](/algorithms/slh-dsa/) was not found. The priority string `-GROUP-ALL` drops classical groups, as do the system-wide settings `disabled-curve` and `tls-disabled-group`.

{: .guidance }
> To enable a hybrid group, use the priority string `NORMAL:-GROUP-ALL:+GROUP-X25519-MLKEM768` in a leancrypto build.

{: .blocked }
> Hybrid groups are not in `NORMAL`; [issue 1800](https://gitlab.com/gnutls/gnutls/-/issues/1800), opened 2026-02-19, requests it.

## Cryptographic operations

- **[TLS 1.3](/protocols/tls-1.3/) key agreement**: client or server; groups come from the priority string. `NORMAL` holds secp256r1, secp384r1, secp521r1, [X25519](/algorithms/x25519/), X448 and the FFDHE groups, no ML-KEM; hybrids are defined only with leancrypto, and `GROUP-ALL` expands to the same list as [`NORMAL`](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/lib/algorithms/groups.c). Code points: 0x11EB SecP256r1MLKEM768, 0x11EC X25519MLKEM768, 0x11ED SecP384r1MLKEM1024, all hybrid. The priority strings manual lists no hybrid group.
- **TLS authentication**: ML-DSA-44, -65, -87 are first in the default signature list and apply only when the certificate has an ML-DSA key; the 3.8.9 notes called ML-DSA experimental and built only with [leancrypto or liboqs](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS).
- **Certificates and keys**: `certtool` and the library handle ML-DSA keys; from 3.8.10 all three RFC 9881 draft private key formats ("seed", "expandedKey", "both") are read; from 3.8.14 `gnutls_pubkey_import_mldsa_raw()` and `gnutls_pubkey_export_mldsa_raw()` exist.

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| `X25519Kyber768Draft00` experimental, liboqs only | 3.8.7 | 2024-08-15 | `pkg:generic/gnutls@3.8.7` | [release notes](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS) |
| `X25519MLKEM768` and `SecP256r1MLKEM768` experimental, liboqs 0.11.0 or later | 3.8.8 | 2024-11-05 | `pkg:generic/gnutls@3.8.8` | [release notes](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS) |
| leancrypto accepted in place of liboqs; ML-DSA experimental; ML-KEM-1024 as `SecP384r1MLKEM1024` only | 3.8.9 | 2025-02-07 | `pkg:generic/gnutls@3.8.9` | [release notes](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS) |
| liboqs support and `X25519Kyber768Draft00` removed; ML-DSA usable in TLS ("support for post-quantum cryptography (PQC) is now only provided through leancrypto.") | 3.8.10 | 2025-07-08 | `pkg:generic/gnutls@3.8.10` | [release notes](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS) |
| Hybrid key exchange secret zeroized; ML-DSA public key derived from expandedKey | 3.8.13 | 2026-04-29 | `pkg:generic/gnutls@3.8.13` | [release notes](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS) |
| Raw ML-DSA public key import and export | 3.8.14 | 2026-11-18 | `pkg:generic/gnutls@3.8.14` | [release notes](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS) |

## Configuration

- Enable (leancrypto build; project test, `--priority` on `gnutls-cli` and `gnutls-serv`; [`gnutls-cli --list`](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/tests/pqc-hybrid-kx.sh) prints groups):

```
NORMAL:-GROUP-ALL:+GROUP-X25519-MLKEM768
NORMAL:-GROUP-ALL:+GROUP-X25519-MLKEM768:+GROUP-X25519
```

- Names: `X25519-MLKEM768`, `SECP256R1-MLKEM768`, [`SECP384R1-MLKEM1024`](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/lib/algorithms/groups.c).
- Disable classical: `-GROUP-ALL` plus one hybrid leaves only it (tested handshake completes; peers without it cannot connect); system-wide `/etc/gnutls/config` (or `GNUTLS_SYSTEM_PRIORITY_FILE`) `[overrides]` `disabled-curve` and `tls-disabled-group`, for example [`tls-disabled-group = group-ffdhe8192`](https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/doc/cha-config.texi). The test with `disabled-curve = x25519` fails `X25519-MLKEM768` but passes `SECP256R1-MLKEM768` and `SECP384R1-MLKEM1024`.

## Open work

From the GnuTLS GitLab.

- [Issue 1800](https://gitlab.com/gnutls/gnutls/-/issues/1800) (2026-02-19): "Please enable PQ hybrid algorithms on NORMAL"; requested.
- Issue 1763 (2025-11-20): client does not send both `X25519-MLKEM768` and `X25519` key shares; draft [merge request 2067](https://gitlab.com/gnutls/gnutls/-/issues/1763), "key_share: allow key share reuse with hybrids", in progress.
- Issue 1710 (2025-05-13): choose which groups go into the [key_share extension](https://gitlab.com/gnutls/gnutls/-/issues/1710).
- [Issue 1956](https://gitlab.com/gnutls/gnutls/-/issues/1956) (2026-09-16): public ML-KEM API; today only TLS uses it.
- Issue 1949 (2026-08-27): ML-KEM has no FIPS self-tests and is unapproved in FIPS mode; [merge request 2191](https://gitlab.com/gnutls/gnutls/-/issues/1949) (2026-11-25) adds ML-KEM and ML-DSA self-tests, not merged.
- Issue 1758 (2025-10-30): multiple certificates in `gnutls-cli` for hybrid and [transitional PQC use](https://gitlab.com/gnutls/gnutls/-/issues/1758).
- Issue 1982 (2026-10-26): ML-DSA-87 PKCS#7 signing with timestamps [fails in 3.8.13](https://gitlab.com/gnutls/gnutls/-/issues/1982).

## Distributions

Which distributions build with leancrypto was not checked, and no dated vendor [commitment is published](https://gitlab.com/gnutls/gnutls/-/issues/1800).
