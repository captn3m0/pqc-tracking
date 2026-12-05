---
title: SourceHut
description: SSH access to Git repositories on git.sr.ht.
vendor: SourceHut
website: https://sourcehut.org/
---

[SourceHut](https://sourcehut.org/) is a software forge that hosts Git and Mercurial repositories, with git.sr.ht as its Git service.

It has published no key exchange list and no post-quantum statement for git.sr.ht; the proof records what the server offers. The host keys published for git.sr.ht are RSA, ECDSA (P-256) and Ed25519, [all classical](https://man.sr.ht/git.sr.ht/). The service ["does not support pushing to git repositories over HTTPS with a username+password — SSH keys are mandatory"](https://man.sr.ht/tutorials/set-up-account-and-git.md). The SSH server software of the hosted service and the accepted user key types are not documented, though the installation [guide for self-hosted git.sr.ht configures OpenSSH `sshd`](https://man.sr.ht/git.sr.ht/installation.md).

## Cryptographic operations

### SSH

- git.sr.ht is the [SSH](/protocols/ssh/) server; the [documentation lists three `known_hosts` entries](https://man.sr.ht/git.sr.ht/):

| Host key | State |
|---|---|
| `ssh-rsa` ([RSA](/algorithms/rsa/)) | classical |
| `ecdsa-sha2-nistp256` ([ECDSA P-256](/algorithms/ecdsa-p256/)) | classical |
| `ssh-ed25519` ([Ed25519](/algorithms/ed25519/)) | classical |

- Key exchange: nothing published. For OpenSSH settings see [OpenSSH](/software/openssh/).
- User keys: the tutorial has the user run `ssh-keygen` with its defaults, which it says writes `id_rsa`, and add the key on the meta.sr.ht keys page; no [accepted types or sizes are listed](https://man.sr.ht/tutorials/set-up-account-and-git.md).
- No post-quantum key type such as [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) is documented.

### Self-hosted installs

- The installation guide has `sshd` call `sourcehut-ssh` through `AuthorizedKeysCommand` in `/etc/ssh/sshd_config`; algorithms are then those of that [OpenSSH installation](https://man.sr.ht/git.sr.ht/installation.md).

## Vendor commitments

- [Nothing published](https://sourcehut.org/blog/).

## Proofs

The proof below records what the server offers.

```proof
sourcehut-ssh
```
