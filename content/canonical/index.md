---
title: Canonical Launchpad
description: Git hosting on Launchpad, run by Canonical, and what Canonical documents about its SSH access.
vendor: Canonical
website: https://launchpad.net/
---

[Launchpad](https://launchpad.net/) is the software hosting service run by Canonical, with Git repositories served at `git.launchpad.net`.

Canonical documents SSH access to it but publishes no key exchange list and no post-quantum statement; the proof records what the server offers. Launchpad "supports RSA, ECDSA and ED25519 key types" for user keys, all classical, and its [host keys are published as RSA fingerprints](https://documentation.ubuntu.com/launchpad/user/how-to/import-ssh-keys/). The Git hosting service is "turnip", and the [SSH server software is not named](https://documentation.ubuntu.com/launchpad/developer/reference/services/git-hosting/). Clones over HTTPS are supported for read-only access, with TLS terminated by haproxy, and nothing is [published on post-quantum algorithms for it](https://documentation.ubuntu.com/launchpad/user/how-to/work-with-code-hosted-on-launchpad/perform-git-operations/).

## Cryptographic operations

### SSH

- Launchpad is the [SSH](/protocols/ssh/) server for [`git+ssh://<username>@git.launchpad.net/`](https://documentation.ubuntu.com/launchpad/user/how-to/work-with-code-hosted-on-launchpad/perform-git-operations/).
- Host key: the fingerprints page lists one key type, [RSA](/algorithms/rsa/), for `git.launchpad.net`, and says it is "a stopgap measure until we have signed DNS records". The page carries a notice that it has "not yet been revised" and ["might be outdated"](https://documentation.ubuntu.com/launchpad/user/reference/ssh-fingerprints/).
- Key exchange: nothing published.
- User keys: [RSA](/algorithms/rsa/), ECDSA and [Ed25519](/algorithms/ed25519/); hardware keys `ed25519-sk` and `ecdsa-sk` are described on the same page. No post-quantum user key such as [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) is [documented](https://documentation.ubuntu.com/launchpad/user/how-to/import-ssh-keys/).

### Hosting service

- The developer documentation says the service is reached through `git://`, `git+ssh://` and `https://`, "SSL is terminated by haproxy", and ["the underlying protocol endpoints live in lp:turnip, which invokes git upload-pack and git receive-pack"](https://documentation.ubuntu.com/launchpad/developer/reference/services/git-hosting/).
- Which program terminates SSH inside turnip is not stated there.

### HTTPS

- Read-only clones: `git clone https://git.launchpad.net/PROJECT`.
- No algorithm, certificate or post-quantum statement is published.

## Vendor commitments

- Nothing published.

## Proofs

The proof below records what the server offers.

```proof
launchpad-ssh
```
