---
title: Codeberg
description: Codeberg, a Git hosting service that runs Forgejo, and its SSH and HTTPS access.
vendor: Codeberg e.V.
website: https://codeberg.org/
---

[Codeberg](https://codeberg.org/) is a non-profit Git hosting service that runs the Forgejo forge software, which is covered on [Gitea and Forgejo](/software/gitea/).[^1]

Codeberg documentation publishes no key exchange list and no post-quantum statement for SSH or HTTPS (checked 2026-12-05); the proofs record what the servers offer. Host keys are RSA, ECDSA and Ed25519, all classical, and a host key of type [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) is requested.[^2][^3] Forgejo does not accept `ssh-mldsa44-ed25519` user keys, and the work is in progress upstream.[^4][^5] Codeberg documentation recommends Ed25519 keys and, for hardware keys, `ed25519-sk`.[^6]

{: .blocked }
> A Forgejo release that accepts `ssh-mldsa44-ed25519` user keys is waiting on pull request 15521, open on 2026-12-05.[^5]

## Cryptographic operations

### SSH

- Codeberg is the [SSH](/protocols/ssh/) server. The only mention of its server software is a reply on the Codeberg issue tracker referring to "a new version of openssh-server"; Codeberg documentation does not name it (checked 2026-12-05).[^3]
- Key exchange: not published by Codeberg (checked 2026-12-05). Forgejo's built-in server and its defaults are on [Gitea and Forgejo](/software/gitea/).
- Host keys published in the documentation, as SHA256 fingerprints "published in the Imprint":[^2]

| Host key | State |
|---|---|
| [RSA](/algorithms/rsa/) | classical |
| ECDSA ([P-256](/algorithms/ecdsa-p256/)) | classical |
| [Ed25519](/algorithms/ed25519/) | classical |

- User keys: the documentation generates `ed25519` and offers `ed25519-sk`; no list of accepted types or key sizes is given (checked 2026-12-05).[^6]

### HTTPS

- Nothing published on post-quantum algorithms for HTTPS; the proof records what the server negotiates (checked 2026-12-05).[^6]

## Open work

| Item | State on 2026-12-05 |
|---|---|
| Codeberg Community 3336, "Add ssh-mldsa44-ed25519 hostkey and increase bit length of RSA hostkey to 3072", opened 2026-12-03 | requested; a reply from Gusted on 2026-12-05: "Will bring it up internally about doing this"[^3] |
| Codeberg Community 3343, adding an `ssh-mldsa44-ed25519` key fails | {red}closed 2026-12-04; reply: "Forgejo doesn't support mldsa44-ed25519 for auth yet"[^4] |
| Forgejo issue 14049, `ssh-mldsa44-ed25519` public keys rejected | open; labelled bug/confirmed[^7] |
| Forgejo pull request 15521, "support ssh-mldsa44-ed25519 keys" | in progress; open, updated to `golang.org/x/crypto` v0.60.0[^5][^7] |

- 2026-12-03, Forgejo maintainer reply: "Forgejo is a volunteer-run project. There are no product managers, no roadmaps, and no priorities."[^7]

## Proofs

The proofs below record what the servers offer.

```proof
codeberg-ssh
codeberg-https
```

## References

[^1]: Codeberg Documentation, "Frequently Asked Questions". https://docs.codeberg.org/getting-started/faq/ (accessed 2026-12-05)
[^2]: Codeberg Documentation, "Verifying you're connected to Codeberg using SSH fingerprints". https://docs.codeberg.org/security/ssh-fingerprint/ (accessed 2026-12-05)
[^3]: Codeberg Community issue 3336. https://codeberg.org/Codeberg/Community/issues/3336 (accessed 2026-12-05)
[^4]: Codeberg Community issue 3343. https://codeberg.org/Codeberg/Community/issues/3343 (accessed 2026-12-05)
[^5]: Forgejo pull request 15521, "feat: support ssh-mldsa44-ed25519 keys". https://codeberg.org/forgejo/forgejo/pulls/15521 (accessed 2026-12-05)
[^6]: Codeberg Documentation, "Adding an SSH key to your account". https://docs.codeberg.org/security/ssh-key/ (accessed 2026-12-05)
[^7]: Forgejo issue 14049, "bug: ssh-mldsa44-ed25519 public key: ssh: unknown key algorithm". https://codeberg.org/forgejo/forgejo/issues/14049 (accessed 2026-12-05)
