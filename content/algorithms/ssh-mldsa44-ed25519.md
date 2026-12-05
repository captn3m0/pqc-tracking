---
title: ssh-mldsa44-ed25519
description: Composite SSH signature algorithm combining ML-DSA-44 and Ed25519.
reviewed: 2026-12-05
---

## Summary

- `ssh-mldsa44-ed25519` is a composite signature algorithm and key type for [SSH](/protocols/ssh/).
- It combines [ML-DSA-44](/algorithms/ml-dsa/), a post-quantum signature, with [Ed25519](/algorithms/ed25519/), a classical one. It is a hybrid.
- It is defined by an Internet-Draft, draft-ietf-sshm-composite-sigs-00 (2026-08-21, intended status Standards Track). It is not yet an RFC.[^1]
- The name is registered in the IANA SSH public key algorithm registry against that draft.[^2]
- It is used for authentication: host keys, user keys and SSH certificates. It is not a key exchange method.

## What it does

A key is an ML-DSA-44 key and an Ed25519 key side by side; a signature is one signature from each. The draft says composite schemes are used "to protect against quantum attacks while ensuring the composite scheme remains at least as secure as the chosen classical algorithm alone, should a vulnerability be discovered in the post-quantum algorithm or its implementation".[^1]

| Item | Size | Composition |
|---|---|---|
| Public key | 1344 bytes | ML-DSA-44 public key (1312) then Ed25519 public key (32) |
| Private key | 64 bytes | ML-DSA seed (32) then Ed25519 seed (32) |
| Signature | 2484 bytes | ML-DSA-44 signature (2420) then Ed25519 signature (64) |

The draft maps the scheme `COMPSIG-MLDSA44-Ed25519-SHA512` from the IETF LAMPS composite signatures draft onto SSH.[^1]

The same draft defines a second algorithm, `ssh-mldsa87-p384`, combining ML-DSA-87 with ECDSA on P-384.[^1]

## Identifiers

| Protocol | Identifier | Reference |
|---|---|---|
| SSH public key algorithm name | `ssh-mldsa44-ed25519` |[^2] |
| SSH public key algorithm name (related) | `ssh-mldsa87-p384` |[^2] |

The registry also lists non-composite names `ssh-mldsa-44`, `ssh-mldsa-65` and `ssh-mldsa-87`, registered against a different draft, `draft-sfluhrer-ssh-mldsa-08`.[^2] These are different key types.

## Standards

- draft-ietf-sshm-composite-sigs-00, Post-Quantum Composite Signatures in SSH, 2026-08-21, expires 2027-02-22.[^1]
- It replaces an earlier individual draft, draft-miller-sshm-mldsa44-ed25519-composite-sigs-00, which the IETF datatracker shows as expired and replaced.[^3]

Because the specification is still a draft, the wire format can change between revisions. Check which revision an implementation follows.

## Where it appears in guidance

No guidance page on this site names this algorithm (checked 2026-12-05).

For implementations, see [OpenSSH](/software/openssh/).

## References

[^1]: [draft-ietf-sshm-composite-sigs-00](https://datatracker.ietf.org/doc/draft-ietf-sshm-composite-sigs/00/), Post-Quantum Composite Signatures in SSH, 2026-08-21, sections 1 and 4. Accessed 2026-12-05.
[^2]: IANA, [SSH Public Key Algorithm Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-19). Accessed 2026-12-05.
[^3]: IETF Datatracker, [draft-miller-sshm-mldsa44-ed25519-composite-sigs](https://datatracker.ietf.org/doc/draft-miller-sshm-mldsa44-ed25519-composite-sigs/). Accessed 2026-12-05.
