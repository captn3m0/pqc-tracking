---
title: SSH
description: Where post-quantum algorithms fit into SSH key exchange, host keys and user keys.
reviewed: 2026-12-05
---

## Summary

- SSH negotiates key exchange and host key algorithms separately, and user authentication is a third, independent step.
- **Key exchange**: two hybrid methods are published as RFCs, [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/) (RFC 9941) and [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) (RFC 10042). Both are Informational.[^1][^2]
- **Host and user keys**: the composite [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) has a registered name but is still an Internet-Draft.[^3][^4]
- Either side can restrict what it accepts by configuration. The protocol has no built-in way to demand post-quantum algorithms from a peer.

## Where public-key cryptography is used

### Key agreement

Each side sends a list of key exchange methods in order of preference. RFC 4253 sets the rule: "Iterate over client's kex algorithms, one at a time. Choose the first algorithm" that the server also supports.[^5] The client's order decides.

This is the part exposed to recording traffic now and decrypting it later.

### Peer authentication

- **Host keys**: the server signs the exchange with its host key, so the client knows which server it reached. The host key algorithm is negotiated in the same message as the key exchange method.[^5]
- **User keys**: the user proves possession of a private key whose public half the server has on file.

### Certificate chain

SSH does not use X.509 chains by default. Implementations such as [OpenSSH](/software/openssh/) have their own certificate format, in which a certificate authority key signs host or user keys. The CA's signature algorithm is then a separate thing to check.

### Stored signatures

SSH keys are also used to sign files and Git commits outside the protocol. Those signatures are stored and verified later, with the same key types.

## Post-quantum options

### Key agreement

| Method | Kind | Status in the IANA registry |
|---|---|---|
| [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/) | hybrid | RFC 9941 (April 2026, Informational); SHOULD |
| [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) | hybrid | RFC 10042 (August 2026, Informational); SHOULD |
| `mlkem768nistp256-sha256` | hybrid | RFC 10042; SHOULD |
| `mlkem1024nistp384-sha384` | hybrid | RFC 10042; SHOULD |
| `mlkem512-sha256`, `mlkem768-sha256`, `mlkem1024-sha384` | pure | individual draft `draft-harrison-mlkem-ssh-01`; MAY |

Sources:[^1][^2][^6].

### Peer authentication

| Algorithm | Kind | Status |
|---|---|---|
| [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) | composite (hybrid) | draft-ietf-sshm-composite-sigs-00, 2026-08-21 |
| `ssh-mldsa87-p384` | composite (hybrid) | same draft |
| `ssh-mldsa-44`, `ssh-mldsa-65`, `ssh-mldsa-87` | pure | individual draft `draft-sfluhrer-ssh-mldsa-08` |

Sources:[^3][^4]. No post-quantum SSH signature algorithm is specified in an RFC (checked 2026-12-05).

## Downgrade and enforcement

Enforcement is by configuration on each side. A client that lists only hybrid key exchange methods cannot be given a classical one, because the server must choose from the client's list. A server that lists only hybrid methods refuses clients that have none.[^5]

The same applies to host key algorithms and to the key types a server accepts for user authentication. How to set these lists is implementation-specific; see [OpenSSH](/software/openssh/).

Nothing in the protocol tells a user that a classical method was chosen. Any warning is a feature of the implementation.

## References

[^1]: [RFC 9941](https://www.rfc-editor.org/rfc/rfc9941.html), SSH Key Exchange Method Using Hybrid Streamlined NTRU Prime sntrup761 and X25519 with SHA-512, April 2026. Accessed 2026-12-05.
[^2]: [RFC 10042](https://www.rfc-editor.org/rfc/rfc10042.html), PQ/T Hybrid Key Exchange with ML-KEM for Use in SSH, August 2026. Accessed 2026-12-05.
[^3]: [draft-ietf-sshm-composite-sigs-00](https://datatracker.ietf.org/doc/draft-ietf-sshm-composite-sigs/00/), Post-Quantum Composite Signatures in SSH, 2026-08-21. Accessed 2026-12-05.
[^4]: IANA, [SSH Public Key Algorithm Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-19). Accessed 2026-12-05.
[^5]: [RFC 4253](https://www.rfc-editor.org/rfc/rfc4253.html), The Secure Shell (SSH) Transport Layer Protocol, section 7.1. Accessed 2026-12-05.
[^6]: IANA, [SSH Key Exchange Method Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-16). Accessed 2026-12-05.
