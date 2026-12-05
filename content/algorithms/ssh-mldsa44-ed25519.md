---
title: ssh-mldsa44-ed25519
description: Composite SSH signature algorithm combining ML-DSA-44 and Ed25519.
---

`ssh-mldsa44-ed25519` is a signature algorithm and key type for [SSH](/protocols/ssh/) that combines [ML-DSA-44](/algorithms/ml-dsa/) with [Ed25519](/algorithms/ed25519/). It is for authentication (host keys, user keys, SSH certificates), not key exchange. It is defined by [draft-ietf-sshm-composite-sigs-00](https://datatracker.ietf.org/doc/draft-ietf-sshm-composite-sigs/00/) (2026-08-21, intended status Standards Track), which replaces the expired individual draft draft-miller-sshm-mldsa44-ed25519-composite-sigs-00.

It is hybrid, but still a draft and not yet an RFC. The name is registered in [the IANA SSH public key algorithm registry](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-19) against that draft.

## What it does

A signature is one ML-DSA-44 signature and one Ed25519 signature. [The draft maps](https://datatracker.ietf.org/doc/draft-ietf-sshm-composite-sigs/00/) `COMPSIG-MLDSA44-Ed25519-SHA512` from the IETF LAMPS composite signatures draft onto SSH.

| Item | Size | Composition |
|---|---|---|
| Public key | 1344 bytes | ML-DSA-44 public key (1312) then Ed25519 public key (32) |
| Private key | 64 bytes | ML-DSA seed (32) then Ed25519 seed (32) |
| Signature | 2484 bytes | ML-DSA-44 signature (2420) then Ed25519 signature (64) |

## Identifiers

| Protocol | Identifier | Reference |
|---|---|---|
| SSH public key algorithm name | `ssh-mldsa44-ed25519` | [IANA SSH Public Key Algorithm Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-19) |
| SSH public key algorithm name (ML-DSA-87 with ECDSA P-384, same draft) | `ssh-mldsa87-p384` | [IANA SSH Public Key Algorithm Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-19) |

The registry also lists the non-composite, different key types `ssh-mldsa-44`, `ssh-mldsa-65` and `ssh-mldsa-87`, [registered against](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-19) `draft-sfluhrer-ssh-mldsa-08`.

## Guidance

No guidance cited on this site names this algorithm. Implementations: [OpenSSH](/software/openssh/).
