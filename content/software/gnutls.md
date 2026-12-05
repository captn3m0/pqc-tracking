---
title: GnuTLS
description: TLS library from the GNU project, used by many Linux tools.
vendor: GnuTLS project
website: https://www.gnutls.org/
purl: pkg:generic/gnutls
reviewed: 2026-12-05
---

GnuTLS implements [TLS 1.3](/protocols/tls-1.3/) and earlier versions, DTLS, X.509 and PKCS#11 handling. Its post-quantum support depends on how it was built: it is compiled in only with the `--with-leancrypto` configure option, which is off unless a builder turns it on.[^1][^2]

## Summary

- Key agreement: the hybrid groups [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) are **available** from 3.8.8 and 3.8.9, in builds with leancrypto, and need a priority string to enable. They are not in `NORMAL`.[^3][^5][^6]
- Pure [ML-KEM](/algorithms/ml-kem/) cannot be used alone in TLS: the project's test expects a handshake with a standalone `MLKEM768` or `MLKEM1024` group to fail.[^6]
- Authentication: [ML-DSA](/algorithms/ml-dsa/) signature algorithms (ML-DSA-44, ML-DSA-65, ML-DSA-87) can sign TLS handshake messages from 3.8.10. They are first in the default signature algorithm list in the source.[^4][^7]
- [SLH-DSA](/algorithms/slh-dsa/): nothing found in the NEWS file, the signature table or the issue tracker (checked 2026-12-05).[^1][^11]
- Classical groups **can be disabled** with the priority string `-GROUP-ALL` or, system-wide, with `disabled-curve` and `tls-disabled-group`.[^6][^8]
- Requested: hybrid groups in `NORMAL` (issue 1800).[^9]

## Cryptographic operations

### TLS key agreement

GnuTLS acts as client or server. A group is chosen from the priority string. The default group list in `NORMAL` holds secp256r1, secp384r1, secp521r1, [X25519](/algorithms/x25519/), X448 and the FFDHE groups, with no ML-KEM group.[^7] The hybrid groups are defined only when the library is built with leancrypto.[^7] `GROUP-ALL` expands to the same list as `NORMAL`, so it does not add them either.[^7]

The TLS code points in the source are 0x11EB for SecP256r1MLKEM768, 0x11EC for X25519MLKEM768 and 0x11ED for SecP384r1MLKEM1024. All three are hybrid.[^7]

The manual page on priority strings lists group names up to `GROUP-FFDHE8192` and does not list any hybrid group (checked 2026-12-05).[^10]

### TLS authentication

ML-DSA-44, ML-DSA-65 and ML-DSA-87 are listed first in the default signature algorithm list.[^7] They only apply when the server or client certificate has an ML-DSA key. The 3.8.9 notes described ML-DSA as experimental and only built with leancrypto or liboqs.[^3]

### Certificates and keys

`certtool` and the library handle ML-DSA keys. From 3.8.10 all three private key formats of RFC 9881 draft ("seed", "expandedKey", "both") are read.[^4] From 3.8.14 `gnutls_pubkey_import_mldsa_raw()` and `gnutls_pubkey_export_mldsa_raw()` exist for applications such as DNSSEC.[^1]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| `X25519Kyber768Draft00` experimental, liboqs only | 3.8.7 | 2024-08-15 | `pkg:generic/gnutls@3.8.7` |[^3] |
| `X25519MLKEM768` and `SecP256r1MLKEM768` experimental, liboqs 0.11.0 or later | 3.8.8 | 2024-11-05 | `pkg:generic/gnutls@3.8.8` |[^3] |
| leancrypto accepted in place of liboqs; ML-DSA experimental; ML-KEM-1024 as `SecP384r1MLKEM1024` only | 3.8.9 | 2025-02-07 | `pkg:generic/gnutls@3.8.9` |[^3] |
| liboqs support removed, `X25519Kyber768Draft00` removed; ML-DSA usable in TLS | 3.8.10 | 2025-07-08 | `pkg:generic/gnutls@3.8.10` |[^4] |
| Hybrid key exchange secret zeroized; ML-DSA public key derived from expandedKey | 3.8.13 | 2026-04-29 | `pkg:generic/gnutls@3.8.13` |[^1] |
| Raw ML-DSA public key import and export | 3.8.14 | 2026-11-18 | `pkg:generic/gnutls@3.8.14` |[^1] |

The 3.8.10 notes say: "support for post-quantum cryptography (PQC) is now only provided through leancrypto."[^4]

## Configuration

### Enabling PQC

Build with leancrypto, then name the group in the priority string. The project's test uses these strings, with `--priority` on `gnutls-cli` and `gnutls-serv`:[^6]

```
NORMAL:-GROUP-ALL:+GROUP-X25519-MLKEM768
NORMAL:-GROUP-ALL:+GROUP-X25519-MLKEM768:+GROUP-X25519
```

The group names in the source are `X25519-MLKEM768`, `SECP256R1-MLKEM768` and `SECP384R1-MLKEM1024`. `gnutls-cli --list` prints the groups a build supports.[^6][^7]

### Disabling classical algorithms

A priority string with `-GROUP-ALL` followed by one hybrid group leaves only that group, and the project's test completes a handshake with it.[^6] A peer that does not offer the hybrid group cannot connect.

System-wide, the file `/etc/gnutls/config` (or the file named by `GNUTLS_SYSTEM_PRIORITY_FILE`) takes `[overrides]` options. `disabled-curve` disables a curve and `tls-disabled-group` disables a group.[^8] The documented example is `tls-disabled-group = group-ffdhe8192`.[^8] The test sets `disabled-curve = x25519` and expects a handshake with `X25519-MLKEM768` to fail, while `SECP256R1-MLKEM768` and `SECP384R1-MLKEM1024` still complete. Disabling X25519 therefore also disables the hybrid group built on it.[^6]

## Vendor commitments

Nothing published (checked 2026-12-05). The NEWS file and the tracker carry no dated commitment to add hybrid groups to `NORMAL`, or to support SLH-DSA.[^1][^9]

## Open work

Checked 2026-12-05 on the GnuTLS GitLab.

- Issue 1800, opened 2026-02-19: "Please enable PQ hybrid algorithms on NORMAL". Requested.[^9]
- Issue 1763, opened 2025-11-20: the client does not send both `X25519-MLKEM768` and `X25519` key shares. Draft merge request 2067, "key_share: allow key share reuse with hybrids", is in progress.[^12][^13]
- Issue 1710, opened 2025-05-13: support for choosing which groups go into the key_share extension.[^14]
- Issue 1956, opened 2026-09-16: a public ML-KEM API; today the implementation is used only from TLS.[^15]
- Issue 1949, opened 2026-08-27: ML-KEM has no FIPS self-tests and is marked unapproved in FIPS mode. Merge request 2191, opened 2026-11-25, adds self-tests for ML-KEM and ML-DSA and is not merged.[^16][^17]
- Issue 1758, opened 2025-10-30: multiple certificates in `gnutls-cli` for hybrid and transitional PQC use.[^18]
- Issue 1982, opened 2026-10-26: ML-DSA-87 PKCS#7 signing with timestamps fails in 3.8.13.[^19]

## Distributions

Which distributions build GnuTLS with leancrypto is not documented upstream, and was not checked (2026-12-05).

## References

[^1]: GnuTLS NEWS file, commit `1c8c7eab`. https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS (accessed 2026-12-05)
[^2]: GnuTLS `configure.ac`, `--with-leancrypto` defaults to `no`, commit `1c8c7eab`. https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/configure.ac (accessed 2026-12-05)
[^3]: GnuTLS NEWS entries for 3.8.7, 3.8.8 and 3.8.9, same file as [^1]. https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS (accessed 2026-12-05)
[^4]: GnuTLS NEWS entry for 3.8.10 (2025-07-08), same file as [^1]. https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/NEWS (accessed 2026-12-05)
[^5]: GnuTLS NEWS entry for 3.8.9 (2025-02-07): "MLKEM1024 is only offered as SecP384r1MLKEM1024 hybrid". Same file as [^1]. (accessed 2026-12-05)
[^6]: GnuTLS test `tests/pqc-hybrid-kx.sh`, commit `1c8c7eab`. https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/tests/pqc-hybrid-kx.sh (accessed 2026-12-05)
[^7]: GnuTLS `lib/algorithms/groups.c` and `lib/priority.c`, commit `1c8c7eab`. https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/lib/algorithms/groups.c and https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/lib/priority.c (accessed 2026-12-05)
[^8]: GnuTLS manual source, system-wide configuration, `doc/cha-config.texi`, commit `1c8c7eab`. https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/doc/cha-config.texi (accessed 2026-12-05)
[^9]: GnuTLS issue 1800, "Please enable PQ hybrid algorithms on NORMAL". https://gitlab.com/gnutls/gnutls/-/issues/1800 (accessed 2026-12-05)
[^10]: GnuTLS manual, Priority Strings. https://www.gnutls.org/manual/html_node/Priority-Strings.html (accessed 2026-12-05)
[^11]: GnuTLS `lib/algorithms/sign.c`, commit `1c8c7eab`; no SLH-DSA entry. https://gitlab.com/gnutls/gnutls/-/raw/1c8c7eab79e9a652e0e40fb86350bfaabfbf47e0/lib/algorithms/sign.c (accessed 2026-12-05)
[^12]: GnuTLS issue 1763. https://gitlab.com/gnutls/gnutls/-/issues/1763 (accessed 2026-12-05)
[^13]: GnuTLS merge request 2067 (draft). https://gitlab.com/gnutls/gnutls/-/merge_requests/2067 (accessed 2026-12-05)
[^14]: GnuTLS issue 1710. https://gitlab.com/gnutls/gnutls/-/issues/1710 (accessed 2026-12-05)
[^15]: GnuTLS issue 1956, "Provide public ML-KEM API". https://gitlab.com/gnutls/gnutls/-/issues/1956 (accessed 2026-12-05)
[^16]: GnuTLS issue 1949, "Implement ML-KEM FIPS self-tests, mark it approved". https://gitlab.com/gnutls/gnutls/-/issues/1949 (accessed 2026-12-05)
[^17]: GnuTLS merge request 2191, "Add FIPS 140-3 self-tests for ML-KEM and ML-DSA". https://gitlab.com/gnutls/gnutls/-/merge_requests/2191 (accessed 2026-12-05)
[^18]: GnuTLS issue 1758. https://gitlab.com/gnutls/gnutls/-/issues/1758 (accessed 2026-12-05)
[^19]: GnuTLS issue 1982. https://gitlab.com/gnutls/gnutls/-/issues/1982 (accessed 2026-12-05)
