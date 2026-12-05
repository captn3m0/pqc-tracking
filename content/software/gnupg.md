---
title: GnuPG
description: OpenPGP and S/MIME implementation; hybrid Kyber (ML-KEM) encryption subkeys in the 2.5 series, no post-quantum signatures in a release.
vendor: GnuPG project
website: https://gnupg.org/
purl: pkg:generic/gnupg
---

[GnuPG](https://gnupg.org/) implements OpenPGP and S/MIME encryption and signing. Its `gpg` tool handles OpenPGP keys, and `gpgsm` handles S/MIME.

`gpg` 2.5.0 and later can create hybrid Kyber encryption subkeys, which combine [ML-KEM](/algorithms/ml-kem/) with an elliptic curve. They are not the default, and the key must be created with the algorithm [`pqc`](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS). Since 2.5.23, RFC 9980 ML-KEM keys work only with `--allow-9980`, an option the manual says is "not suggested". The 2.4 series is now end-of-life and classical. `gpg` has no [ML-DSA](/algorithms/ml-dsa/) or [SLH-DSA](/algorithms/slh-dsa/) support in any release, and `gpgsm` has ML-DSA signing and ML-KEM+ECC encryption in unreleased 2.5.25 only. `--require-pqc-encryption` makes encryption fail unless every recipient key has a Kyber subkey, and `--disable-pubkey-algo` blocks a named algorithm. Nothing restricts signatures to [post-quantum algorithms](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/doc/gpg.texi). GnuPG has published no date for ML-DSA or SLH-DSA in `gpg`, nor any response to the [2026-12-01 NSA advisory](https://lists.gnupg.org/pipermail/gnupg-announce/2026q4/).

{: .guidance }
> To create a key with a hybrid Kyber encryption subkey, run `gpg --quick-generate-key "Alice <alice@example.org>" pqc default 2y`.

## Cryptographic operations

### OpenPGP encryption (`gpg`)

- Role: encrypts to a recipient's public key and decrypts with the secret key; the session key is encapsulated with the recipient's encryption subkey (key establishment).
- Classical subkeys are used unless a recipient has a Kyber subkey; `rsa`, `ed25519` and `cv25519` [are listed as supported algorithms](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/doc/gpg.texi) (see [RSA](/algorithms/rsa/), [Ed25519](/algorithms/ed25519/), [X25519](/algorithms/x25519/)).
- Kyber subkeys are hybrid: the manual says "Kyber is always used in a composite scheme along with a classic ECC algorithm"; the variants are ML-KEM-768 and ML-KEM-1024. No pure ML-KEM subkey exists.
- Two formats exist. LibrePGP Kyber has been in `gpg` since 2.5.0 and the LibrePGP draft gives it algorithm ID 8; RFC 9980 uses IDs 35 and 36 and needs [`--allow-9980`](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS).
- The 2.5.23 note: "PGP folks requiring some PQC resistance should keep on using the standard LibrePGP Kyber algorithm introduced 2 years ago."
- 2.5.23 "In 9980 mode support PQC encryption using ML-KEM (aka Kyber) with X448, X25519, Brainpool, or NIST curves as specified by RFC-9980 et al." RFC 9980 itself lists only `ML-KEM-768+X25519` (ID 35) and `ML-KEM-1024+X448` (ID 36); the text of RFC 9980 names no Brainpool or NIST curve, while the LibrePGP draft's ML-KEM table lists Brainpool and [NIST curves](https://www.rfc-editor.org/rfc/rfc9980.html).

### OpenPGP signatures (`gpg`)

- Classical only. No entry in the NEWS file for 2.5.0 to the unreleased 2.5.25 adds ML-DSA or SLH-DSA to [`gpg`](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS).
- RFC 9980 defines `ML-DSA-65+Ed25519`, `ML-DSA-87+Ed448` and three SLH-DSA variants; the [LibrePGP draft](https://www.rfc-editor.org/rfc/rfc9980.html) defines no post-quantum signature and marks algorithm ID 9 "Reserved for Dilithium (FIPS204)".

### S/MIME and X.509 (`gpgsm`)

- Released 2.5.24: [no post-quantum entry](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS).
- Unreleased 2.5.25 NEWS: "gpgsm: Support for ML-DSA signing and verification" and "gpgsm: Support for ML-KEM+ECC en- and decryption. Obviously this is not well tested and should not yet be used for production."
- Task [T8517](https://dev.gnupg.org/T8517) says ML-DSA uses "the specification from RFC9881" and "we may later also add composite algo support (ML-DSA+ECDSA)"; it is open.

### Cryptographic library

- GnuPG calls Libgcrypt; 2.5.0 requires Libgcrypt 1.11.0 and [2.5.24 requires 1.12.0](https://github.com/gpg/gnupg/blob/gnupg-2.5.0/configure.ac).
- Libgcrypt NEWS lists ML-KEM (as `GCRY_KEM_MLKEM512`, `MLKEM768`, `MLKEM1024`) in 1.11.0 and "Dilithium (ML-DSA)" in 1.12.0; it lists no SLH-DSA through [1.12.4](https://github.com/gpg/libgcrypt/blob/libgcrypt-1.12.4/NEWS).

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Last release of the classical 2.4 series; end-of-life 2026-06-30; no post-quantum entry | 2.4.9 | 2025-12-30 | `pkg:generic/gnupg@2.4.9` | [release notes](https://github.com/gpg/gnupg/blob/gnupg-2.4.9/NEWS) |
| Composite Kyber+ECC encryption keys, "experimental"; `pqc` algorithm for `--quick-gen-key` | 2.5.0 | 2024-07-05 | `pkg:generic/gnupg@2.5.0` | [release notes](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS) |
| Kyber uses the final FIPS 203 and LibrePGP specifications; 2.5.0 keys no longer supported | 2.5.1 | 2024-09-12 | `pkg:generic/gnupg@2.5.1` | [release notes](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS) |
| `--full-gen-key` option 16 creates ECC+Kyber | 2.5.2 | 2024-12-05 | `pkg:generic/gnupg@2.5.2` | [release notes](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS) |
| `--disable-pqc-encryption` | 2.5.4 | 2025-02-12 | `pkg:generic/gnupg@2.5.4` | [release notes](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS) |
| Kyber variants selectable in `--edit-key` `addkey` | 2.5.12 | 2025-09-02 | `pkg:generic/gnupg@2.5.12` | [release notes](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS) |
| Import and export of Kyber secret keys; agent protects Kyber keys | 2.5.14 | 2025-11-19 | `pkg:generic/gnupg@2.5.14` | [release notes](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS) |
| 2.5 declared the stable series | 2.5.16 | 2025-12-30 | `pkg:generic/gnupg@2.5.16` | [release notes](https://gnupg.org/) |
| `--allow-9980`: RFC 9980 ML-KEM encryption | 2.5.23 | 2026-09-22 | `pkg:generic/gnupg@2.5.23` | [release notes](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS) |
| Latest release; fixes a 2.5.23 smartcard regression | 2.5.24 | 2026-09-23 | `pkg:generic/gnupg@2.5.24` | [release notes](https://gnupg.org/) |
| `gpgsm` ML-DSA and ML-KEM+ECC; not released | 2.5.25 | unreleased | `pkg:generic/gnupg@2.5.25` | [release notes](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS) |
| Kyber (FIPS 203 initial draft), KEM API; final FIPS 203 changes under "Other" | Libgcrypt 1.11.0 | 2024-06-19 | `pkg:generic/libgcrypt@1.11.0` | [release notes](https://github.com/gpg/libgcrypt/blob/libgcrypt-1.12.4/NEWS) |
| ML-DSA | Libgcrypt 1.12.0 | 2026-01-29 | `pkg:generic/libgcrypt@1.12.0` | [release notes](https://github.com/gpg/libgcrypt/blob/libgcrypt-1.12.4/NEWS) |
| ML-DSA CMS signatures, composite ML-KEM; used by `gpgsm` | Libksba 1.9.0 | 2026-11-17 | `pkg:generic/libksba@1.9.0` | [release notes](https://github.com/gpg/libksba/blob/libksba-1.9.1/NEWS) |

- 2.5.0 [note](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS): "This is experimental due to the yet outstanding FIPS-203 specification."

## Configuration

### Enabling PQC

Create a primary key and a hybrid Kyber encryption subkey (2.5.0 or later); to use RFC 9980 keys, add `--allow-9980` and the algorithm `pqc9980` ([2.5.23 or later](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/doc/gpg.texi)):

```
gpg --quick-generate-key "Alice <alice@example.org>" pqc default 2y
gpg --allow-9980 --quick-generate-key "Alice <alice@example.org>" pqc9980 default 2y
```

- `--require-pqc-encryption`: "If not all public keys are quantum-resistant the encryption will fail"; it also enforces AES-256.
- `--disable-pqc-encryption`: uses a non-post-quantum subkey if available, or throws an error.

### Disabling classical algorithms

- Encryption: `--require-pqc-encryption` makes encryption fail unless every recipient key has a Kyber subkey; peers with only classical keys cannot receive. The Kyber subkey itself always includes an [ECC part](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/doc/gpg.texi).
- `--disable-pubkey-algo name`: "Never allow the use of name as public key algorithm." The manual does not list the accepted names, and whether it applies to Kyber subkeys is not documented.
- Signatures: no option restricts `gpg` to post-quantum signatures, because it has none; no `gpgsm` setting is [documented either](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS).

## Vendor commitments

- 2024-09-12, 2.5.1 [announcement](https://lists.gnupg.org/pipermail/gnupg-announce/2024q3/000485.html): "The main features in the 2.6 series are improvements for 64 bit Windows and the introduction of a PQC encryption algorithm." Target: 2.6, no date. PQC encryption shipped in the 2.5 series; no [2.6 release exists](https://gnupg.org/download/index.html).
- [2025-12-30, 2.5.16](https://gnupg.org/): "the 2.5 series is now declared the stable version of GnuPG." This supersedes the 2.5 test-release wording above.
- 2026-09-23, 2.5.24 [announcement](https://lists.gnupg.org/pipermail/gnupg-announce/2026q3/000516.html): "Other than PQC support the 2.6 series will not differ a lot from 2.4."
- No date for ML-DSA or SLH-DSA in `gpg`; the home page and announcement list have [nothing after 2026-11-20](https://lists.gnupg.org/pipermail/gnupg-announce/2026q4/), so nothing refers to the NSA advisory of 2026-12-01 (see [NSA immediate actions](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)).

## Open work

- T6638 "PQC for GnuPG": open, wishlist, parent of the [tasks below](https://dev.gnupg.org/T6638).
- T8517 ML-DSA in `gpgsm`: open. [T8541](https://dev.gnupg.org/T8517) ML-KEM in `gpgsm`: testing.
- T7097 "Support a key on smartcard for PQC": open. T7932 "Support gpg --passwd for Kyber": open. T7014 "agent: Enhancement of PKDECRYPT for KEM interface": open.
- [T6815](https://dev.gnupg.org/T6815) "PQC encryption for GnuPG" is in the testing state.

## Standards

- RFC 9980, "Post-Quantum Cryptography in OpenPGP", June 2026, Standards Track, extends RFC 9580; it was `draft-ietf-openpgp-pqc`, whose last [revision was 17](https://www.rfc-editor.org/rfc/rfc9980.html). It defines IDs 30 to 36 and says a conformant implementation "MUST implement ML-DSA-65+Ed25519 and ML-KEM-768+X25519".
- RFC 9580 (July 2024) [obsoletes RFC 4880](https://www.rfc-editor.org/rfc/rfc9580.html).
- [`draft-koch-librepgp-06`](https://datatracker.ietf.org/doc/draft-koch-librepgp/), 2026-09-07, expires 2027-03-11, Informational, individual submission; it defines algorithm ID 8, Kyber, as ML-KEM composites, and says LibrePGP "is fully compatible to the OpenPGP specification as specified by: RFC 4880 (OpenPGP), RFC 5581 (Camellia cipher), and RFC 6637".
- The two documents give composite ML-KEM different algorithm IDs (8 against 35 and 36); neither says the other's keys are accepted.

## Distributions

Backports may not change the version number. The last column is derived from the upstream version, not distribution documentation.

| Distribution | GnuPG | Kyber encryption (2.5.0 or later) | Source |
|---|---|---|---|
| Debian 13 (trixie, stable) | 2.4.7-21+deb13u1 | no | [package page](https://tracker.debian.org/pkg/gnupg2) |
| Ubuntu 24.04 LTS (noble) | 2.4.4-2ubuntu17.6 | no | [package page](https://packages.ubuntu.com/noble/gnupg) |
| Ubuntu 26.04 LTS (resolute) | 2.4.8-4ubuntu3.1 | no | [package page](https://packages.ubuntu.com/resolute/gnupg) |
| Fedora 43 to 45, Rawhide | 2.4.9 | no | [package page](https://packages.fedoraproject.org/pkgs/gnupg2/gnupg2/) |
| Alpine 3.25 | 2.5.22-r0 | yes, LibrePGP Kyber; no `--allow-9980` | [package page](https://pkgs.alpinelinux.org/packages?name=gnupg&branch=v3.25&arch=x86_64) |
| Arch Linux (core) | 2.4.9-4 | no | [docs](https://archlinux.org/packages/core/x86_64/gnupg/) |
| Homebrew | 2.5.24 | yes, with `--allow-9980` | [docs](https://formulae.brew.sh/formula/gnupg) |
