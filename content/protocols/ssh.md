---
title: SSH
description: Where post-quantum algorithms fit into SSH key exchange, host keys and user keys.
---

SSH ([RFC 4253](https://www.rfc-editor.org/rfc/rfc4253.html)) is the protocol for remote logins and file transfer over an encrypted connection. The two sides negotiate key exchange and host key algorithms separately, and user authentication is a third, independent step.

Two hybrid key exchange methods are published as Informational RFCs: [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/) (RFC 9941) and [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) (RFC 10042).[^1][^2] The composite signature [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) has a registered name, but is still an Internet-Draft.[^3][^4] Either side can restrict what it accepts by configuration. The protocol has no built-in way to demand post-quantum algorithms from a peer.

{: .blocked }
> No post-quantum SSH signature algorithm is specified in an RFC (checked 2026-12-05).[^3][^4]

## Where public-key cryptography is used

- **Key agreement**: the server must "Choose the first algorithm" from the client's list of key exchange methods that it also supports, so the client's order decides; this is the part exposed to recording traffic now and decrypting it later.[^5]
- **Authentication**: the server signs the exchange with its host key (negotiated in the same message as the key exchange method) and the user proves possession of a private key; [OpenSSH](/software/openssh/)-style SSH certificates are a separate format whose CA signature algorithm is a further thing to check.[^5]

## Post-quantum options

### Key agreement

| Method | Kind | Status in the IANA registry |
|---|---|---|
| [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/) | hybrid | {green}RFC 9941 (April 2026, Informational); SHOULD |
| [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) | hybrid | {green}RFC 10042 (August 2026, Informational); SHOULD |
| `mlkem768nistp256-sha256` | hybrid | {green}RFC 10042; SHOULD |
| `mlkem1024nistp384-sha384` | hybrid | {green}RFC 10042; SHOULD |
| `mlkem512-sha256`, `mlkem768-sha256`, `mlkem1024-sha384` | pure | individual draft `draft-harrison-mlkem-ssh-01`; MAY |

Sources:[^1][^2][^6].

### Peer authentication

| Algorithm | Kind | Status |
|---|---|---|
| [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) | {green}composite (hybrid) | draft-ietf-sshm-composite-sigs-00, 2026-08-21 |
| `ssh-mldsa87-p384` | {green}composite (hybrid) | same draft |
| `ssh-mldsa-44`, `ssh-mldsa-65`, `ssh-mldsa-87` | pure | individual draft `draft-sfluhrer-ssh-mldsa-08` |

Sources:[^3][^4].

## Downgrade and enforcement

- A client that lists only hybrid key exchange methods cannot be given a classical one, because the server must choose from the client's list; a server that lists only hybrid methods refuses clients that have none.[^5]
- The same applies to host key algorithms and to the key types accepted for user authentication. How to set the lists is implementation-specific; see [OpenSSH](/software/openssh/).
- The protocol does not tell a user that a classical method was chosen; any warning is an implementation feature.

## Implementations

- Software: [OpenSSH](/software/openssh/), [libssh](/software/libssh/), [libssh2](/software/libssh2/), [Go x/crypto/ssh](/software/go/), [Gitea and Forgejo](/software/gitea/).
- Code forges: [GitHub](/github/ssh/), [GitLab](/gitlab/ssh/), [Bitbucket](/atlassian/bitbucket/), [Codeberg](/codeberg/), [SourceHut](/sourcehut/), [Azure DevOps](/microsoft/azure-devops/), [AWS CodeCommit](/aws/codecommit/), [Launchpad](/canonical/).
- What each server offers today is recorded on the [proofs page](/proofs/#ssh-servers).

## References

[^1]: [RFC 9941](https://www.rfc-editor.org/rfc/rfc9941.html), SSH Key Exchange Method Using Hybrid Streamlined NTRU Prime sntrup761 and X25519 with SHA-512, April 2026. Accessed 2026-12-05.
[^2]: [RFC 10042](https://www.rfc-editor.org/rfc/rfc10042.html), PQ/T Hybrid Key Exchange with ML-KEM for Use in SSH, August 2026. Accessed 2026-12-05.
[^3]: [draft-ietf-sshm-composite-sigs-00](https://datatracker.ietf.org/doc/draft-ietf-sshm-composite-sigs/00/), Post-Quantum Composite Signatures in SSH, 2026-08-21. Accessed 2026-12-05.
[^4]: IANA, [SSH Public Key Algorithm Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-19). Accessed 2026-12-05.
[^5]: [RFC 4253](https://www.rfc-editor.org/rfc/rfc4253.html), The Secure Shell (SSH) Transport Layer Protocol, section 7.1. Accessed 2026-12-05.
[^6]: IANA, [SSH Key Exchange Method Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-16). Accessed 2026-12-05.
