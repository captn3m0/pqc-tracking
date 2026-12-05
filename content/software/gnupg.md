---
title: GnuPG
description: OpenPGP and S/MIME implementation; hybrid Kyber (ML-KEM) encryption subkeys in the 2.5 series, no post-quantum signatures in a release.
vendor: GnuPG project
website: https://gnupg.org/
purl: pkg:generic/gnupg
reviewed: 2026-12-05
---

## Summary

- Encryption: `gpg` 2.5.0 and later can create hybrid Kyber ([ML-KEM](/algorithms/ml-kem/) plus an elliptic curve) encryption subkeys; this is **available**, not **default**, and the key must be created with the algorithm `pqc`.[^3][^5]
- RFC 9980 ML-KEM keys are **available** since 2.5.23 only with `--allow-9980`, a mode of which the manual says "the use of this option is not suggested"; the 2.4 series, now end-of-life, is **classical**.[^3][^6][^7]
- Signatures: `gpg` has no [ML-DSA](/algorithms/ml-dsa/) or [SLH-DSA](/algorithms/slh-dsa/) support in any release (checked 2026-12-05); `gpgsm` has ML-DSA signing and ML-KEM+ECC encryption in unreleased 2.5.25 only.[^3]
- Classical algorithms: `--require-pqc-encryption` makes encryption fail unless every recipient key has a Kyber subkey, and `--disable-pubkey-algo` blocks a named algorithm; nothing restricts signatures to post-quantum algorithms (checked 2026-12-05).[^5]
- Plans: GnuPG has published no date for ML-DSA or SLH-DSA in `gpg`, and nothing responding to the 2026-12-01 NSA advisory (checked 2026-12-05).[^1][^12]

{: .guidance }
> To create a key with a hybrid Kyber encryption subkey, run `gpg --quick-generate-key "Alice <alice@example.org>" pqc default 2y`.[^5][^8]

## Cryptographic operations

### OpenPGP encryption (`gpg`)

- Role: encrypts to a recipient's public key and decrypts with the secret key; the session key is encapsulated with the recipient's encryption subkey (key establishment).
- Classical subkeys are used unless a recipient has a Kyber subkey; `rsa`, `ed25519` and `cv25519` are listed as supported algorithms (see [RSA](/algorithms/rsa/), [Ed25519](/algorithms/ed25519/), [X25519](/algorithms/x25519/)).[^5]
- Kyber subkeys are hybrid: the manual says "Kyber is always used in a composite scheme along with a classic ECC algorithm"; the variants are ML-KEM-768 and ML-KEM-1024.[^5] No pure ML-KEM subkey exists.
- Two formats exist. LibrePGP Kyber has been in `gpg` since 2.5.0 and the LibrePGP draft gives it algorithm ID 8; RFC 9980 uses IDs 35 and 36 and needs `--allow-9980`.[^3][^16][^17]
- The 2.5.23 note: "PGP folks requiring some PQC resistance should keep on using the standard LibrePGP Kyber algorithm introduced 2 years ago."[^3]
- 2.5.23 "In 9980 mode support PQC encryption using ML-KEM (aka Kyber) with X448, X25519, Brainpool, or NIST curves as specified by RFC-9980 et al."[^3] RFC 9980 itself lists only `ML-KEM-768+X25519` (ID 35) and `ML-KEM-1024+X448` (ID 36); the text of RFC 9980 names no Brainpool or NIST curve, while the LibrePGP draft's ML-KEM table lists Brainpool and NIST curves (checked 2026-12-05).[^16][^17]

### OpenPGP signatures (`gpg`)

- Classical only. No entry in the NEWS file for 2.5.0 to the unreleased 2.5.25 adds ML-DSA or SLH-DSA to `gpg` (checked 2026-12-05).[^3]
- RFC 9980 defines `ML-DSA-65+Ed25519`, `ML-DSA-87+Ed448` and three SLH-DSA variants; the LibrePGP draft defines no post-quantum signature and marks algorithm ID 9 "Reserved for Dilithium (FIPS204)".[^16][^17]

### S/MIME and X.509 (`gpgsm`)

- Released 2.5.24: no post-quantum entry (checked 2026-12-05).[^3]
- Unreleased 2.5.25 NEWS: "gpgsm: Support for ML-DSA signing and verification" and "gpgsm: Support for ML-KEM+ECC en- and decryption. Obviously this is not well tested and should not yet be used for production."[^3]
- Task T8517 says ML-DSA uses "the specification from RFC9881" and "we may later also add composite algo support (ML-DSA+ECDSA)"; it is open.[^13]

### Cryptographic library

- GnuPG calls Libgcrypt; 2.5.0 requires Libgcrypt 1.11.0 and 2.5.24 requires 1.12.0.[^9][^10]
- Libgcrypt NEWS lists ML-KEM (as `GCRY_KEM_MLKEM512`, `MLKEM768`, `MLKEM1024`) in 1.11.0 and "Dilithium (ML-DSA)" in 1.12.0; it lists no SLH-DSA through 1.12.4 (checked 2026-12-05).[^4]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Last release of the classical 2.4 series; end-of-life 2026-06-30; no post-quantum entry | 2.4.9 | 2025-12-30 | `pkg:generic/gnupg@2.4.9` |[^11][^2][^7] |
| Composite Kyber+ECC encryption keys, "experimental"; `pqc` algorithm for `--quick-gen-key` | 2.5.0 | 2024-07-05 | `pkg:generic/gnupg@2.5.0` |[^3][^9] |
| Kyber uses the final FIPS 203 and LibrePGP specifications; 2.5.0 keys no longer supported | 2.5.1 | 2024-09-12 | `pkg:generic/gnupg@2.5.1` |[^3] |
| `--full-gen-key` option 16 creates ECC+Kyber | 2.5.2 | 2024-12-05 | `pkg:generic/gnupg@2.5.2` |[^3] |
| `--disable-pqc-encryption` | 2.5.4 | 2025-02-12 | `pkg:generic/gnupg@2.5.4` |[^3] |
| Kyber variants selectable in `--edit-key` `addkey` | 2.5.12 | 2025-09-02 | `pkg:generic/gnupg@2.5.12` |[^3] |
| Import and export of Kyber secret keys; agent protects Kyber keys | 2.5.14 | 2025-11-19 | `pkg:generic/gnupg@2.5.14` |[^3] |
| 2.5 declared the stable series | 2.5.16 | 2025-12-30 | `pkg:generic/gnupg@2.5.16` |[^1] |
| `--allow-9980`: RFC 9980 ML-KEM encryption | 2.5.23 | 2026-09-22 | `pkg:generic/gnupg@2.5.23` |[^3] |
| Latest release; fixes a 2.5.23 smartcard regression | 2.5.24 | 2026-09-23 | `pkg:generic/gnupg@2.5.24` |[^1][^3] |
| `gpgsm` ML-DSA and ML-KEM+ECC; not released | 2.5.25 | unreleased | `pkg:generic/gnupg@2.5.25` |[^3] |
| Kyber (FIPS 203 initial draft), KEM API; final FIPS 203 changes under "Other" | Libgcrypt 1.11.0 | 2024-06-19 | `pkg:generic/libgcrypt@1.11.0` |[^4] |
| ML-DSA | Libgcrypt 1.12.0 | 2026-01-29 | `pkg:generic/libgcrypt@1.12.0` |[^4] |
| ML-DSA CMS signatures, composite ML-KEM; used by `gpgsm` | Libksba 1.9.0 | 2026-11-17 | `pkg:generic/libksba@1.9.0` |[^15] |

- 2.5.0 note: "This is experimental due to the yet outstanding FIPS-203 specification."[^3]

## Configuration

### Enabling PQC

Create a primary key and a hybrid Kyber encryption subkey (2.5.0 or later); to use RFC 9980 keys, add `--allow-9980` and the algorithm `pqc9980` (2.5.23 or later):[^5][^8]

```
gpg --quick-generate-key "Alice <alice@example.org>" pqc default 2y
gpg --allow-9980 --quick-generate-key "Alice <alice@example.org>" pqc9980 default 2y
```

- `--require-pqc-encryption`: "If not all public keys are quantum-resistant the encryption will fail"; it also enforces AES-256.[^5]
- `--disable-pqc-encryption`: uses a non-post-quantum subkey if available, or throws an error.[^5]

### Disabling classical algorithms

- Encryption: `--require-pqc-encryption` makes encryption fail unless every recipient key has a Kyber subkey; peers with only classical keys cannot receive. The Kyber subkey itself always includes an ECC part.[^5]
- `--disable-pubkey-algo name`: "Never allow the use of name as public key algorithm."[^5] The manual does not list the accepted names, and whether it applies to Kyber subkeys is not documented (checked 2026-12-05).
- Signatures: no option restricts `gpg` to post-quantum signatures, because it has none; no `gpgsm` setting is documented either.[^5][^3]

## Vendor commitments

- 2024-09-12, 2.5.1 announcement: "The main features in the 2.6 series are improvements for 64 bit Windows and the introduction of a PQC encryption algorithm."[^19] Target: 2.6, no date. PQC encryption shipped in the 2.5 series; no 2.6 release exists (checked 2026-12-05).[^2]
- 2025-12-30, 2.5.16: "the 2.5 series is now declared the stable version of GnuPG."[^1] This supersedes the 2.5 test-release wording above.
- 2026-09-23, 2.5.24 announcement: "Other than PQC support the 2.6 series will not differ a lot from 2.4."[^7]
- No date for ML-DSA or SLH-DSA in `gpg`; the home page and announcement list have nothing after 2026-11-20, so nothing refers to the NSA advisory of 2026-12-01 (checked 2026-12-05; see [NSA immediate actions](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)).[^1][^12]

## Open work

- T6638 "PQC for GnuPG": open, wishlist, parent of the tasks below (checked 2026-12-05).[^21]
- T8517 ML-DSA in `gpgsm`: open. T8541 ML-KEM in `gpgsm`: testing.[^13][^22]
- T7097 "Support a key on smartcard for PQC": open. T7932 "Support gpg --passwd for Kyber": open. T7014 "agent: Enhancement of PKDECRYPT for KEM interface": open.[^21]
- T6815 "PQC encryption for GnuPG" is in the testing state.[^23]

## Standards

- RFC 9980, "Post-Quantum Cryptography in OpenPGP", June 2026, Standards Track, extends RFC 9580; it was `draft-ietf-openpgp-pqc`, whose last revision was 17.[^16][^24] It defines IDs 30 to 36 and says a conformant implementation "MUST implement ML-DSA-65+Ed25519 and ML-KEM-768+X25519".[^16]
- RFC 9580 (July 2024) obsoletes RFC 4880.[^25]
- `draft-koch-librepgp-06`, 2026-09-07, expires 2027-03-11, Informational, individual submission; it defines algorithm ID 8, Kyber, as ML-KEM composites, and says LibrePGP "is fully compatible to the OpenPGP specification as specified by: RFC 4880 (OpenPGP), RFC 5581 (Camellia cipher), and RFC 6637".[^17]
- The two documents give composite ML-KEM different algorithm IDs (8 against 35 and 36); neither says the other's keys are accepted (checked 2026-12-05).[^16][^17]

## Distributions

Checked 2026-12-05; backports may not change the version number. The last column is derived from the upstream version, not distribution documentation.

| Distribution | GnuPG | Kyber encryption (2.5.0 or later) | Source |
|---|---|---|---|
| Debian 13 (trixie, stable) | 2.4.7-21+deb13u1 | no | [^26] |
| Ubuntu 24.04 LTS (noble) | 2.4.4-2ubuntu17.6 | no | [^27] |
| Ubuntu 26.04 LTS (resolute) | 2.4.8-4ubuntu3.1 | no | [^28] |
| Fedora 43 to 45, Rawhide | 2.4.9 | no | [^29] |
| Alpine 3.25 | 2.5.22-r0 | yes, LibrePGP Kyber; no `--allow-9980` | [^30] |
| Arch Linux (core) | 2.4.9-4 | no | [^31] |
| Homebrew | 2.5.24 | yes, with `--allow-9980` | [^32] |

## References

[^1]: GnuPG home page, news list and current version 2.5.24. https://gnupg.org/ (accessed 2026-12-05)
[^2]: GnuPG download page, current versions and end-of-life table (2.4 end-of-life 2026-06-30; 2.5, 2.6 "tba"). https://gnupg.org/download/index.html (accessed 2026-12-05)
[^3]: GnuPG `NEWS`, versions 2.5.0 to 2.5.25 (unreleased), commit 52c687ba (2026-12-03). https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS (accessed 2026-12-05)
[^4]: Libgcrypt `NEWS`, tag libgcrypt-1.12.4. https://github.com/gpg/libgcrypt/blob/libgcrypt-1.12.4/NEWS (accessed 2026-12-05)
[^5]: GnuPG `doc/gpg.texi` (manual source), commit 52c687ba: `--quick-generate-key`, `--require-pqc-encryption`, `--disable-pqc-encryption`, `--disable-pubkey-algo`. https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/doc/gpg.texi (accessed 2026-12-05)
[^6]: GnuPG manual, GPG Esoteric Options, `--allow-9980`. https://gnupg.org/documentation/manuals/gnupg/GPG-Esoteric-Options.html (accessed 2026-12-05)
[^7]: GnuPG announcement of 2.5.24, 2.4 end-of-life, 2026-09-23. https://lists.gnupg.org/pipermail/gnupg-announce/2026q3/000516.html (accessed 2026-12-05)
[^8]: GnuPG manual, OpenPGP Key Management, `--quick-generate-key` and the algorithm `pqc`. https://gnupg.org/documentation/manuals/gnupg/OpenPGP-Key-Management.html (accessed 2026-12-05)
[^9]: GnuPG `configure.ac`, tag gnupg-2.5.0, `NEED_LIBGCRYPT_VERSION=1.11.0`. https://github.com/gpg/gnupg/blob/gnupg-2.5.0/configure.ac (accessed 2026-12-05)
[^10]: GnuPG `configure.ac`, tag gnupg-2.5.24, `NEED_LIBGCRYPT_VERSION=1.12.0`. https://github.com/gpg/gnupg/blob/gnupg-2.5.24/configure.ac (accessed 2026-12-05)
[^11]: GnuPG `NEWS`, tag gnupg-2.4.9 (2025-12-30); no entry mentions Kyber, ML-KEM, ML-DSA or PQC. https://github.com/gpg/gnupg/blob/gnupg-2.4.9/NEWS (accessed 2026-12-05)
[^12]: GnuPG-announce archive, fourth quarter 2026, one message dated 2026-11-20. https://lists.gnupg.org/pipermail/gnupg-announce/2026q4/ (accessed 2026-12-05)
[^13]: GnuPG task T8517, "Add ML-DSA support to gpgsm". https://dev.gnupg.org/T8517 (accessed 2026-12-05)
[^15]: Libksba `NEWS`, tag libksba-1.9.1, entries for 1.9.0 (2026-11-17). https://github.com/gpg/libksba/blob/libksba-1.9.1/NEWS (accessed 2026-12-05)
[^16]: RFC 9980, Post-Quantum Cryptography in OpenPGP, June 2026. https://www.rfc-editor.org/rfc/rfc9980.html (accessed 2026-12-05)
[^17]: draft-koch-librepgp-06, LibrePGP Message Format, 2026-09-07. https://datatracker.ietf.org/doc/draft-koch-librepgp/ (accessed 2026-12-05)
[^19]: GnuPG announcement of 2.5.1, 2024-09-12. https://lists.gnupg.org/pipermail/gnupg-announce/2024q3/000485.html (accessed 2026-12-05)
[^7]: GnuPG announcement of 2.5.24, 2026-09-23, introduction. https://lists.gnupg.org/pipermail/gnupg-announce/2026q3/000516.html (accessed 2026-12-05)
[^21]: GnuPG task T6638, "PQC for GnuPG". https://dev.gnupg.org/T6638 (accessed 2026-12-05)
[^22]: GnuPG task T8541, "Add ML-KEM support to gpgsm". https://dev.gnupg.org/T8541 (accessed 2026-12-05)
[^23]: GnuPG task T6815, "PQC encryption for GnuPG". https://dev.gnupg.org/T6815 (accessed 2026-12-05)
[^24]: IETF Datatracker API record for draft-ietf-openpgp-pqc, revision 17. https://datatracker.ietf.org/api/v1/doc/document/?name=draft-ietf-openpgp-pqc (accessed 2026-12-05)
[^25]: RFC 9580, OpenPGP, July 2024. https://www.rfc-editor.org/rfc/rfc9580.html (accessed 2026-12-05)
[^26]: Debian Package Tracker, gnupg2, stable. https://tracker.debian.org/pkg/gnupg2 (accessed 2026-12-05)
[^27]: Ubuntu package gnupg in noble. https://packages.ubuntu.com/noble/gnupg (accessed 2026-12-05)
[^28]: Ubuntu package gnupg in resolute. https://packages.ubuntu.com/resolute/gnupg (accessed 2026-12-05)
[^29]: Fedora Packages, gnupg2. https://packages.fedoraproject.org/pkgs/gnupg2/gnupg2/ (accessed 2026-12-05)
[^30]: Alpine package gnupg, branch v3.25. https://pkgs.alpinelinux.org/packages?name=gnupg&branch=v3.25&arch=x86_64 (accessed 2026-12-05)
[^31]: Arch Linux package gnupg, core. https://archlinux.org/packages/core/x86_64/gnupg/ (accessed 2026-12-05)
[^32]: Homebrew formula gnupg, stable 2.5.24. https://formulae.brew.sh/formula/gnupg (accessed 2026-12-05)
