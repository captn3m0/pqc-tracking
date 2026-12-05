---
title: SourceHut
description: SSH access to Git repositories on git.sr.ht.
vendor: SourceHut
website: https://sourcehut.org/
---

[SourceHut](https://sourcehut.org/) is a software forge that hosts Git and Mercurial repositories, with git.sr.ht as its Git service.

It has published no key exchange list and no post-quantum statement for git.sr.ht (checked 2026-12-05); the proof records what the server offers. The host keys published for git.sr.ht are RSA, ECDSA (P-256) and Ed25519, all classical.[^1] The service "does not support pushing to git repositories over HTTPS with a username+password — SSH keys are mandatory".[^2] The SSH server software of the hosted service and the accepted user key types are not documented, though the installation guide for self-hosted git.sr.ht configures OpenSSH `sshd`.[^3]

## Cryptographic operations

### SSH

- git.sr.ht is the [SSH](/protocols/ssh/) server; the documentation lists three `known_hosts` entries:[^1]

| Host key | State |
|---|---|
| `ssh-rsa` ([RSA](/algorithms/rsa/)) | classical |
| `ecdsa-sha2-nistp256` ([ECDSA P-256](/algorithms/ecdsa-p256/)) | classical |
| `ssh-ed25519` ([Ed25519](/algorithms/ed25519/)) | classical |

- Key exchange: nothing published (checked 2026-12-05). For OpenSSH settings see [OpenSSH](/software/openssh/).
- User keys: the tutorial has the user run `ssh-keygen` with its defaults, which it says writes `id_rsa`, and add the key on the meta.sr.ht keys page; no accepted types or sizes are listed.[^2]
- No post-quantum key type such as [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) is documented (checked 2026-12-05).

### Self-hosted installs

- The installation guide has `sshd` call `sourcehut-ssh` through `AuthorizedKeysCommand` in `/etc/ssh/sshd_config`; algorithms are then those of that OpenSSH installation.[^3]

## Vendor commitments

- Nothing published (checked 2026-12-05).[^4]

## Proofs

The proof below records what the server offers.

```proof
sourcehut-ssh
```

## References

[^1]: SourceHut Manual, "git.sr.ht docs", section "SSH host keys". https://man.sr.ht/git.sr.ht/ (accessed 2026-12-05)
[^2]: SourceHut Manual, "Setting up your account and first git repository". https://man.sr.ht/tutorials/set-up-account-and-git.md (accessed 2026-12-05)
[^3]: SourceHut Manual, "git.sr.ht installation". https://man.sr.ht/git.sr.ht/installation.md (accessed 2026-12-05)
[^4]: SourceHut, blog index. https://sourcehut.org/blog/ (accessed 2026-12-05)
