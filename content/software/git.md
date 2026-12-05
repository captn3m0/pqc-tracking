---
title: Git
description: Distributed version control system; delegates transport cryptography to libcurl and ssh, and signing to gpg, gpgsm and ssh-keygen.
vendor: Git project
website: https://git-scm.com/
purl: pkg:generic/git
---

[Git](https://git-scm.com/) is a distributed version control system. It has no cryptography of its own for transport: HTTPS goes through libcurl and its TLS library, SSH through the system `ssh`, and signing through `gpg`, `gpgsm` or `ssh-keygen`.

For HTTPS see [curl](/software/curl/) and [OpenSSL](/software/openssl/), and for SSH see [OpenSSH](/software/openssh/). Git has no setting for [key exchange groups](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/INSTALL). The `gpg.format` setting (`openpgp`, `x509` or `ssh`) picks the signing program, and Git accepts whatever key types that program supports. It documents no [post-quantum signature type](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/gpg.adoc). Nothing planned, in progress or requested in Git was found, and the latest release is 2.56.1 ([2026-10-26](https://git-scm.com/)). Two of the signing programs have work to report. `gpgsm` has ML-DSA signing in its [development branch only](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS), and OpenSSH `ssh-keygen` lists the hybrid key type `mldsa44-ed25519`; see [Commit and tag signing](#commit-and-tag-signing).

{: .guidance }
> To restrict SSH key exchange, run `git config core.sshCommand "ssh -o KexAlgorithms=mlkem768x25519-sha256,sntrup761x25519-sha512"`; Git has no equivalent for [HTTPS groups](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/http.adoc).

## Cryptographic operations

- **HTTPS**: Git calls libcurl ("libcurl library is used for fetching and pushing repositories over http:// or https://"), so [TLS 1.3](/protocols/tls-1.3/) version, groups (for example [X25519MLKEM768](/algorithms/x25519mlkem768/)) and certificates come from [libcurl's TLS library](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/INSTALL). Git sets only `http.sslVersion`, `http.sslCipherList`, `http.sslBackend`, `http.sslCert`, `http.sslKey` and `http.sslCAInfo`; no group or curve [setting is documented](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/http.adoc).
- Alpine 3.25 `git` 2.56.1-r0 depends on `so:libcurl.so.4`, so its groups are the system libcurl's; the proof below records [what it offers](https://pkgs.alpinelinux.org/package/v3.25/main/x86_64/git).
- **SSH**: [`core.sshCommand`](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/core.adoc) or `GIT_SSH_COMMAND` sets the command (default `ssh`) and the algorithms are that program's; see [SSH](/protocols/ssh/) and [OpenSSH](/software/openssh/). `ssh.variant` selects argument style; the `ssh` variant gets [`-o option`](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/ssh.adoc).
- **Signing** (`gpg.format`: `openpgp` default, `x509`, `ssh`; programs `gpg`, `gpgsm`, `ssh-keygen`, via `gpg.<format>.program`) places no key type restriction on [any format](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/gpg.adoc).

| `gpg.format` | Program | Post-quantum state |
|---|---|---|
| `openpgp` | `gpg` | classical in released GnuPG |
| `x509` | `gpgsm` | {orange}ML-DSA signing in the development branch, unreleased |
| `ssh` | `ssh-keygen -Y sign` | lists hybrid key type `mldsa44-ed25519`; whether `-Y sign` accepts it is not documented |

- **GnuPG**: unreleased 2.5.25 NEWS lists "gpgsm: Support for importing ML-DSA signed certificates" and "gpgsm: Support for ML-DSA signing and verification"; the newest release is 2.5.24 (2026-09-23). `gpg` has composite Kyber+ECC keys since 2.5.0 and ML-KEM encryption in 2.5.23 behind `--allow-9980`, which Git does not use; no post-quantum signature for [`gpg`](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS).
- **SSH signing**: `user.signingKey` takes a private key path, a public key with ssh-agent, or [`key::`-prefixed public key](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/user.adoc); verification uses `gpg.ssh.allowedSignersFile`, optionally a `cert-authority` key. `ssh-keygen` generates `ecdsa`, `ecdsa-sk`, `ed25519` (default), `ed25519-sk`, `mldsa44-ed25519`, `rsa` and says `-Y sign` uses "an SSH key" without naming types; neither project documents Git signing with `mldsa44-ed25519`. See [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/).
- [The 2.34 notes](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/RelNotes/2.34.0.adoc): SSH keys sign "object and push-cert signing" but "cannot be used with ssh-keygen from OpenSSH 8.7, whose support for it is broken."

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `gpg.format` accepts `openpgp` or `x509`, with `gpg.<format>.program`; X.509 via `gpgsm` | 2.19 | `pkg:generic/git@2.19.0` | [release notes](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/RelNotes/2.19.0.adoc) |
| SSH keys can sign objects and push certificates (`gpg.format ssh`) | 2.34 | `pkg:generic/git@2.34.0` | [release notes](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/RelNotes/2.34.0.adoc) |
| Latest release (2026-10-26); no post-quantum entry in its notes | 2.56.1 | `pkg:generic/git@2.56.1` | [release notes](https://git-scm.com/) |

No release notes mention ML-KEM, ML-DSA or SLH-DSA (as of [2.56.0](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/RelNotes/2.56.0.adoc)).

## Configuration

- Enable: no Git switch; needs a libcurl TLS library or an `ssh` that offers it, for example OpenSSH 10.0 or later with `mlkem768x25519-sha256` (see [OpenSSH](/software/openssh/)).
- Disable classical over SSH (a server offering none cannot be reached):

```
git config core.sshCommand "ssh -o KexAlgorithms=mlkem768x25519-sha256,sntrup761x25519-sha512"
```

- HTTPS: only `http.sslVersion` and `http.sslCipherList`; groups are set in libcurl or the [TLS library](https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/http.adoc).

## Open work

- No open issue or pull request about post-quantum algorithms on `gitgitgadget/git`; the `lore.kernel.org` archive [refused the request](https://github.com/gitgitgadget/git/pulls?q=quantum).

## Distributions

| Distribution | Package | Dependency on | Source |
|---|---|---|---|
| Alpine 3.25 | `git` 2.56.1-r0 | `so:libcurl.so.4` | [package page](https://pkgs.alpinelinux.org/package/v3.25/main/x86_64/git) |

The Alpine package lists no dependency on an SSH client.

## Proofs

```proof
git-alpine
```
