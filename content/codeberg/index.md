---
title: Codeberg
description: Codeberg, a Git hosting service that runs Forgejo, and its SSH and HTTPS access.
vendor: Codeberg e.V.
website: https://codeberg.org/
---

[Codeberg](https://codeberg.org/) is a non-profit Git hosting service that [runs the Forgejo forge software](https://docs.codeberg.org/getting-started/faq/), which is covered on [Gitea and Forgejo](/software/gitea/).

Codeberg documentation publishes no key exchange list and no post-quantum statement for SSH or HTTPS; the proofs record what the servers offer. Host keys are RSA, ECDSA and Ed25519, all classical, and a host key of type [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) is requested in [issue 3336](https://codeberg.org/Codeberg/Community/issues/3336). Forgejo does not accept `ssh-mldsa44-ed25519` user keys, and the work is in progress upstream ([issue 3343](https://codeberg.org/Codeberg/Community/issues/3343)). Codeberg documentation recommends Ed25519 keys and, for hardware keys, [`ed25519-sk`](https://docs.codeberg.org/security/ssh-key/).

{: .blocked }
> A Forgejo release that accepts `ssh-mldsa44-ed25519` user keys is waiting on pull request [15521](https://codeberg.org/forgejo/forgejo/pulls/15521), open on 2026-12-05.

## Cryptographic operations

### SSH

- Codeberg is the [SSH](/protocols/ssh/) server. The only mention of its server software is a reply on [issue 3336](https://codeberg.org/Codeberg/Community/issues/3336) referring to "a new version of openssh-server"; Codeberg documentation does not name it.
- Key exchange: not published by Codeberg. Forgejo's built-in server and its defaults are on [Gitea and Forgejo](/software/gitea/).
- Host keys published in the documentation, as SHA256 fingerprints ["published in the Imprint"](https://docs.codeberg.org/security/ssh-fingerprint/):

| Host key | State |
|---|---|
| [RSA](/algorithms/rsa/) | classical |
| ECDSA ([P-256](/algorithms/ecdsa-p256/)) | classical |
| [Ed25519](/algorithms/ed25519/) | classical |

- User keys: the documentation generates `ed25519` and offers `ed25519-sk`; no list of [accepted types or key sizes is given](https://docs.codeberg.org/security/ssh-key/).

### HTTPS

- Nothing published on post-quantum algorithms for HTTPS; the proof records what the server negotiates.

## Open work

| Item | State on 2026-12-05 |
|---|---|
| Codeberg Community [3336](https://codeberg.org/Codeberg/Community/issues/3336), "Add ssh-mldsa44-ed25519 hostkey and increase bit length of RSA hostkey to 3072", opened 2026-12-03 | requested; a reply from Gusted on 2026-12-05: ["Will bring it up internally about doing this"](https://codeberg.org/Codeberg/Community/issues/3336) |
| Codeberg Community [3343](https://codeberg.org/Codeberg/Community/issues/3343), adding an `ssh-mldsa44-ed25519` key fails | {red}closed 2026-12-04; reply: ["Forgejo doesn't support mldsa44-ed25519 for auth yet"](https://codeberg.org/Codeberg/Community/issues/3343) |
| Forgejo issue [14049](https://codeberg.org/forgejo/forgejo/issues/14049), `ssh-mldsa44-ed25519` public keys rejected | open; [labelled bug/confirmed](https://codeberg.org/forgejo/forgejo/issues/14049) |
| Forgejo pull request [15521](https://codeberg.org/forgejo/forgejo/pulls/15521), "support ssh-mldsa44-ed25519 keys" | in progress; open, [updated to `golang.org/x/crypto` v0.60.0](https://codeberg.org/forgejo/forgejo/pulls/15521) |

- 2026-12-03, Forgejo maintainer reply on [issue 14049](https://codeberg.org/forgejo/forgejo/issues/14049): "Forgejo is a volunteer-run project. There are no product managers, no roadmaps, and no priorities."

## Proofs

The proofs below record what the servers offer.

```proof
codeberg-ssh
codeberg-https
```
