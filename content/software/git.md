---
title: Git
description: Distributed version control system; delegates transport cryptography to libcurl and ssh, and signing to gpg, gpgsm and ssh-keygen.
vendor: Git project
website: https://git-scm.com/
purl: pkg:generic/git
reviewed: 2026-12-05
---

Git has no TLS or SSH implementation of its own. For `http://` and `https://` remotes it calls libcurl, for SSH remotes it runs an `ssh` command, and for signed commits and tags it runs `gpg`, `gpgsm` or `ssh-keygen`. Which post-quantum algorithms Git can use is therefore decided by those programs. The newest release is 2.56.1 (2026-10-26).[^1]

## Summary

- Key agreement: none in Git itself. HTTPS goes through libcurl and its TLS library, see [curl](/software/curl/) and [OpenSSL](/software/openssl/). SSH goes through the `ssh` found on the system, see [OpenSSH](/software/openssh/). Git has no setting for key exchange groups or algorithms (checked 2026-12-05).[^2][^3][^4]
- Signatures: Git runs `gpg`, `gpgsm` or `ssh-keygen`, chosen with `gpg.format` (`openpgp`, `x509` or `ssh`), and accepts whatever key types that program supports. Git documents no post-quantum signature type (checked 2026-12-05).[^5][^6]
- Restricting algorithms: pass options to `ssh` with `core.sshCommand`; for HTTPS Git offers only `http.sslVersion` and `http.sslCipherList`.[^3][^4]
- Planned or in progress in Git: nothing published or requested was found (checked 2026-12-05).
- In progress elsewhere: `gpgsm` has ML-DSA signing in its development branch, not in a release, and OpenSSH `ssh-keygen` lists the hybrid key type `mldsa44-ed25519`. See [Signing](#commit-and-tag-signing).

## Cryptographic operations

### HTTPS transport

Git is a client; the server side is a web server running `git http-backend` or a hosting service. The INSTALL file says: "libcurl library is used for fetching and pushing repositories over http:// or https://".[^2] The TLS version, key exchange groups and certificate signatures are chosen by libcurl and the TLS library it is built against, not by Git. For [TLS 1.3](/protocols/tls-1.3/) hybrid groups such as [X25519MLKEM768](/algorithms/x25519mlkem768/) see the pages for those libraries.

Git's own settings for the connection:[^3]

- `http.sslVersion` sets libcurl's `CURLOPT_SSL_VERSION`; documented values are `sslv2`, `sslv3`, `tlsv1`, `tlsv1.0`, `tlsv1.1`, `tlsv1.2` and `tlsv1.3`.
- `http.sslCipherList` sets `CURLOPT_SSL_CIPHER_LIST`.
- `http.sslBackend` names the TLS backend, for example "openssl" or "schannel", if libcurl can choose one at run time.
- `http.sslCert`, `http.sslKey` and `http.sslCAInfo` set client certificate, key and CA bundle.

The same page documents no setting for groups or curves (checked 2026-12-05).[^3]

Alpine 3.25 packages `git` 2.56.1-r0 with a dependency on `so:libcurl.so.4`, so the groups it offers are those of the system libcurl.[^7] The proof below records what that package's `git` offers on a connection.

### SSH transport

For `ssh://` and `user@host:path` remotes Git runs a command. `core.sshCommand` and the `GIT_SSH_COMMAND` variable set it, and by default it is `ssh`.[^4][^8] The key exchange, host key and user key algorithms are those of that program. See [SSH](/protocols/ssh/) and [OpenSSH](/software/openssh/). `ssh.variant` tells Git whether the command is OpenSSH, `plink`, `putty`, `tortoiseplink` or another; for the `ssh` variant Git passes `-o option` style arguments.[^9]

### Commit and tag signing

Git signs and verifies by running another program. `gpg.format` selects the signature format: "Default is "openpgp". Other possible values are "x509", "ssh"."[^5] The default programs are `gpg`, `gpgsm` and `ssh-keygen`, settable with `gpg.<format>.program`.[^5] The formats are described in `gitformat-signature`, and are used for tags, commits and push certificates.[^6]

| `gpg.format` | Program | Key types Git accepts | Post-quantum state |
|---|---|---|---|
| `openpgp` | `gpg` | whatever the program supports; Git does not list types | classical in released GnuPG; see below |
| `x509` | `gpgsm` | whatever the program supports; Git does not list types | `gpgsm` ML-DSA signing is in the development branch, unreleased |
| `ssh` | `ssh-keygen -Y sign` | whatever the program supports; Git does not list types | `ssh-keygen` lists the hybrid key type `mldsa44-ed25519`; whether `-Y sign` accepts it is not documented |

Git's documentation places no restriction on key types for any format (checked 2026-12-05).[^5]

**OpenPGP and X.509 (GnuPG).** The GnuPG NEWS file lists, for the unreleased version 2.5.25: "gpgsm: Support for importing ML-DSA signed certificates" and "gpgsm: Support for ML-DSA signing and verification".[^10] The newest released version in that file is 2.5.24 (2026-09-23).[^10] For `gpg` the file mentions composite Kyber+ECC public key algorithms since 2.5.0 (2024-07-05), and ML-KEM encryption in 2.5.23 behind `--allow-9980`; those are encryption, which Git does not use. No post-quantum signature algorithm for `gpg` appears in it (checked 2026-12-05).[^10]

**SSH.** For `ssh`, `user.signingKey` "can contain the path to either your private ssh key or the public key when ssh-agent is used", or a public key prefixed with `key::`.[^11] Verification uses an allowed signers file, `gpg.ssh.allowedSignersFile`, whose lines carry a key type such as `ssh-rsa`. A CA key with the `cert-authority` option is also valid.[^5] The `ssh-keygen` manual lists the key types it generates as `ecdsa`, `ecdsa-sk`, `ed25519` (the default), `ed25519-sk`, `mldsa44-ed25519` and `rsa`.[^12] It describes `-Y sign` as signing "using an SSH key" and does not say which of those types it accepts. Whether Git can sign with a `mldsa44-ed25519` key is not documented by either project (checked 2026-12-05).[^5][^12] See [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/).

The Git 2.34 notes say SSH keys can be used for "object and push-cert signing", and that it "cannot be used with ssh-keygen from OpenSSH 8.7, whose support for it is broken."[^13]

### Out of scope: SHA-256 object format

Git can store objects with SHA-256 instead of SHA-1: `git init --object-format=sha256`, "valid values are `sha1` and (if enabled) `sha256`. `sha1` is the default."[^14] This changes the hash used for object names, not a public-key algorithm, and is not covered by this page.

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `gpg.format` accepts `openpgp` or `x509`, with `gpg.<format>.program`; X.509 via `gpgsm` | 2.19 | `pkg:generic/git@2.19.0` |[^15] |
| SSH keys can sign objects and push certificates (`gpg.format ssh`) | 2.34 | `pkg:generic/git@2.34.0` |[^13] |
| Latest release (2026-10-26); no post-quantum entry in its notes for transport or signing | 2.56.1 | `pkg:generic/git@2.56.1` |[^1][^16] |

No Git release notes were found that mention ML-KEM, ML-DSA or SLH-DSA (checked 2026-12-05 for 2.56.0).[^16]

## Configuration

### Enabling PQC

Git has no switch. Post-quantum key agreement over HTTPS needs a libcurl built against a TLS library that offers it; over SSH it needs an `ssh` that offers it, for example an OpenSSH of 10.0 or later with `mlkem768x25519-sha256`, see [OpenSSH](/software/openssh/).

### Disabling classical algorithms

Over SSH, pass the option through the command. An administrator or user can set this in configuration or the environment:[^4][^9]

```
git config core.sshCommand "ssh -o KexAlgorithms=mlkem768x25519-sha256,sntrup761x25519-sha512"
```

The `-o option` form is what Git passes for the `ssh` variant.[^9] A server that offers none of the listed algorithms cannot be reached.

Over HTTPS Git has no setting for groups. `http.sslVersion` and `http.sslCipherList` limit the TLS version and cipher list.[^3] Group lists are configured in libcurl or the TLS library.

For signing, choose the format and key: `gpg.format` and `user.signingKey`. A repository can require that signers appear in `gpg.ssh.allowedSignersFile`.[^5][^11]

## Vendor commitments

The Git project has published no statement about post-quantum transport or signing algorithms (checked 2026-12-05).[^1]

## Open work

- No open issue or pull request about post-quantum algorithms was found on the gitgitgadget mirror (`gitgitgadget/git`), where patches for the Git mailing list are posted (checked 2026-12-05).[^17]
- The Git mailing list archive on `lore.kernel.org` refused the request, so it was not checked.
- `gpgsm` ML-DSA signing is unreleased in GnuPG 2.5.25.[^10]

## Distributions

| Distribution | Package | Dependency on | Source |
|---|---|---|---|
| Alpine 3.25 | `git` 2.56.1-r0 | `so:libcurl.so.4` |[^7] |

The Alpine package lists no dependency on an SSH client.

## Proofs

```proof
git-alpine
```

## References

[^1]: Git home page, "Latest source release 2.56.1 (2026-10-26)". https://git-scm.com/ (accessed 2026-12-05)
[^2]: Git `INSTALL`, section on libcurl, commit 566b6997. https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/INSTALL (accessed 2026-12-05)
[^3]: Git `Documentation/config/http.adoc`, `http.sslVersion`, `http.sslCipherList`, `http.sslBackend`, commit 566b6997. https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/http.adoc (accessed 2026-12-05)
[^4]: Git `Documentation/config/core.adoc`, `core.sshCommand`, commit 566b6997. https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/core.adoc (accessed 2026-12-05)
[^5]: Git `Documentation/config/gpg.adoc`, `gpg.format`, `gpg.<format>.program`, `gpg.ssh.allowedSignersFile`, commit 566b6997. https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/gpg.adoc (accessed 2026-12-05)
[^6]: Git `Documentation/gitformat-signature.adoc`, commit 566b6997. https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/gitformat-signature.adoc (accessed 2026-12-05)
[^7]: Alpine package git, branch v3.25, depends `so:libcurl.so.4`. https://pkgs.alpinelinux.org/package/v3.25/main/x86_64/git (accessed 2026-12-05)
[^8]: Git `Documentation/git.adoc`, `GIT_SSH` and `GIT_SSH_COMMAND`, commit 566b6997. https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/git.adoc (accessed 2026-12-05)
[^9]: Git `Documentation/config/ssh.adoc`, `ssh.variant`, commit 566b6997. https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/ssh.adoc (accessed 2026-12-05)
[^10]: GnuPG `NEWS`, versions 2.5.0 to 2.5.25 (unreleased), commit 52c687ba (2026-12-03). https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS (accessed 2026-12-05)
[^11]: Git `Documentation/config/user.adoc`, `user.signingKey`, commit 566b6997. https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/config/user.adoc (accessed 2026-12-05)
[^12]: ssh-keygen(1), OpenBSD manual pages, `-t` key types and `-Y sign`. https://man.openbsd.org/ssh-keygen.1 (accessed 2026-12-05)
[^13]: Git 2.34 release notes. https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/RelNotes/2.34.0.adoc (accessed 2026-12-05)
[^14]: Git `Documentation/git-init.adoc`, `--object-format`, commit 566b6997. https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/git-init.adoc (accessed 2026-12-05)
[^15]: Git 2.19 release notes, `gpg.format` and `gpg.<format>.program`. https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/RelNotes/2.19.0.adoc (accessed 2026-12-05)
[^16]: Git 2.56 release notes. https://github.com/git/git/blob/566b6997dd4710b625c0882cf10a7443bf52d183/Documentation/RelNotes/2.56.0.adoc (accessed 2026-12-05)
[^17]: GitHub issue and pull request search, `gitgitgadget/git`, terms ML-DSA, quantum, mldsa. https://github.com/gitgitgadget/git/pulls?q=quantum (accessed 2026-12-05)
