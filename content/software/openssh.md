---
title: OpenSSH
description: SSH client and server from the OpenBSD project.
vendor: OpenBSD
website: https://www.openssh.com/
purl: pkg:generic/openssh
reviewed: 2026-12-05
---

OpenSSH is the most widely deployed implementation of the [SSH](/protocols/ssh/) protocol. It provides the `ssh` client, the `sshd` server and tools such as `ssh-keygen`.

## Summary

- Key agreement: hybrid post-quantum key exchange is the **default**. [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) has been first in the default list since 10.0, and [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/) has been the default since 9.0.
- Authentication: the hybrid signature algorithm [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) is enabled from 10.6 for host keys, user keys and, from 10.6p2, certificate authority signatures. Keys of this type must be generated; existing keys are unchanged.
- Classical key exchange **can be disabled** by the administrator or the user with `KexAlgorithms`. Classical signature algorithms can be disabled with `HostKeyAlgorithms`, `PubkeyAcceptedAlgorithms` and `CASignatureAlgorithms`.
- Since 10.1 the client warns, and since 10.6 the server logs, when a connection does not use a post-quantum key agreement.
- In progress, not released: OpenBSD -current prefers the hybrid signature algorithm by default and adds a second hybrid, `ssh-mldsa87-p384`. See [Open work](#open-work).
- All post-quantum algorithms in OpenSSH are hybrid. No pure post-quantum key exchange or signature is offered (checked 2026-12-05).

## Cryptographic operations

### Key exchange

Client and server negotiate a key exchange algorithm at the start of each connection. The client's preference order decides; the server only lists what it permits.[^7][^8]

The default list in both `ssh` and `sshd` is, in order:[^7][^8]

```
mlkem768x25519-sha256,
sntrup761x25519-sha512,sntrup761x25519-sha512@openssh.com,
curve25519-sha256,curve25519-sha256@libssh.org,
ecdh-sha2-nistp256,ecdh-sha2-nistp384,ecdh-sha2-nistp521,
diffie-hellman-group-exchange-sha256,
diffie-hellman-group16-sha512,
diffie-hellman-group18-sha512,
diffie-hellman-group14-sha256
```

The first two entries are hybrid: ML-KEM-768 with [X25519](/algorithms/x25519/), and Streamlined NTRU Prime 761 with X25519. The rest are classical. `sshd` also supports `mlkem768nistp256-sha256`, which is not in the default list.[^8]

### Host authentication

The server proves its identity by signing with a host key. The default `HostKeyAlgorithms` list contains [Ed25519](/algorithms/ed25519/), [ECDSA](/algorithms/ecdsa-p256/) (P-256, P-384, P-521), [RSA](/algorithms/rsa/) with SHA-2, security-key variants, and `ssh-mldsa44-ed25519`, which is last in the list.[^7][^8] A server only uses the hybrid algorithm if it has a host key of that type.

### User authentication

The user proves their identity by signing with a private key. The same signature algorithms apply, governed by `PubkeyAcceptedAlgorithms`. DSA keys are **removed** as of 10.0.[^3]

### Certificates

OpenSSH certificates are signed by a certificate authority key. The default `CASignatureAlgorithms` list is `ssh-ed25519`, the three ECDSA curves, the two security-key types, `rsa-sha2-512`, `rsa-sha2-256` and `ssh-mldsa44-ed25519`.[^7][^8]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| `sntrup761x25519-sha512@openssh.com` added to the default key exchange list | 8.9 | 2022-02-23 | `pkg:generic/openssh@8.9p1` |[^1] |
| `sntrup761x25519-sha512@openssh.com` becomes the default key exchange | 9.0 | 2022-04-08 | `pkg:generic/openssh@9.0p1` |[^1] |
| `mlkem768x25519-sha256` added, available by default; sntrup761 gains the name `sntrup761x25519-sha512` | 9.9 | 2024-09-19 | `pkg:generic/openssh@9.9p1` |[^2] |
| `mlkem768x25519-sha256` becomes the default key exchange; DSA removed | 10.0 | 2025-04-09 | `pkg:generic/openssh@10.0p2` |[^3] |
| Client warns when a non-post-quantum key agreement is negotiated (`WarnWeakCrypto`); experimental XMSS keys removed | 10.1 | 2025-10-06 | `pkg:generic/openssh@10.1p1` |[^4] |
| Experimental composite signature of ML-DSA-44 and Ed25519, not enabled by default | 10.4 | 2026-07-06 | `pkg:generic/openssh@10.4p1` |[^5] |
| `ssh-mldsa44-ed25519` enabled; `WarnWeakCrypto` added to `sshd` | 10.6 | 2026-10-06 | `pkg:generic/openssh@10.6p1` |[^6] |
| `ssh-mldsa44-ed25519` allowed as a CA signature algorithm | 10.6p2 | 2026-11-05 | `pkg:generic/openssh@10.6p2` |[^6] |

The 10.0 notes say: "the hybrid post-quantum algorithm mlkem768x25519-sha256 is now used by default for key agreement."[^3]

The 10.6 notes say the algorithm "no longer uses the "@openssh.com" vendor extension suffix that the previous experimental implementation used. Keys generated with the previous experimental support must be regenerated and/or removed."[^6]

## Configuration

### Enabling PQC

Key exchange needs no configuration from 9.0. For 8.9, the hybrid algorithm is in the default list but not preferred; move it to the front in `ssh_config`:

```
KexAlgorithms ^sntrup761x25519-sha512@openssh.com
```

To use the hybrid signature algorithm, generate a key of that type (10.6 or later). The 10.4 notes give the key type name for `ssh-keygen`:[^5]

```
ssh-keygen -t mldsa44-ed25519
```

On a server, add the new host key with a `HostKey` line in `sshd_config`.[^8] On a client, add the public key to `authorized_keys` on the servers you use.

### Disabling classical algorithms

There is no single switch. Each algorithm list can be replaced with one that contains only hybrid algorithms. A list that begins with `-` removes the named algorithms from the default instead.[^7][^8]

Key exchange, in `ssh_config` (user or administrator) or `sshd_config` (administrator):

```
KexAlgorithms mlkem768x25519-sha256,sntrup761x25519-sha512,sntrup761x25519-sha512@openssh.com
```

Signatures, on 10.6 or later:

```
HostKeyAlgorithms ssh-mldsa44-ed25519-cert,ssh-mldsa44-ed25519
PubkeyAcceptedAlgorithms ssh-mldsa44-ed25519-cert,ssh-mldsa44-ed25519
CASignatureAlgorithms ssh-mldsa44-ed25519
```

A peer that supports none of the listed algorithms cannot connect.

`WarnWeakCrypto` controls the warning only; it does not block a connection. It is on by default. `WarnWeakCrypto no-pq-kex` turns off the post-quantum key exchange warning, and `WarnWeakCrypto no` turns off all such warnings.[^7][^8]

## Vendor commitments

- 2025-10-06, in the 10.1 release notes: "We expect to implement a new post-quantum signature scheme in the near future."[^4] Met by the experimental support in 10.4 and enabled in 10.6.[^5][^6]
- 2025-10-06, in the 10.1 release notes, on `WarnWeakCrypto`: "This option is likely to control additional weak crypto warnings in the future."[^4] Open.

## Open work

These changes are in OpenBSD -current and are in progress: they are not in any OpenSSH release (checked 2026-12-05). The newest release is 10.6p2.

- 2026-12-03: `ssh-keygen` generates ECDSA NIST P-384 keys by default. The commit message reads "switch default key type generated to ECDSA NISTP384".[^15]
- 2026-12-03: the default signature algorithm preference order changes "to prefer ML-DSA 44/ed25519 hybrid followed by ECDSA NISTP384". See [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/).[^16]
- 2026-12-04: a second hybrid signature type is added, "composite ML-DSA 87 / ECDSA p384 signatures based on draft-ietf-sshm-composite-sigs-01 as \"ssh-mldsa87-p384\" with the corresponding \"ssh-mldsa87-p384-cert\" certificate type". The commit message says it is "Not yet enabled by default."[^17]

The OpenBSD Journal summarised the three commits on 2026-12-05.[^18]

## Distributions

Versions shipped by distributions, checked 2026-12-05. A distribution may backport fixes without changing the upstream version number.

| Distribution | OpenSSH package version | Hybrid key exchange default | `ssh-mldsa44-ed25519` | Source |
|---|---|---|---|---|
| Debian 12 (bookworm) | 9.2p1 | sntrup761 | no |[^9] |
| Debian 13 (trixie) | 10.0p1 | mlkem768 | no |[^10] |
| Ubuntu 22.04 (jammy) | 8.9p1 | no (listed, not preferred) | no |[^11] |
| Ubuntu 24.04 (noble) | 9.6p1 | sntrup761 | no |[^12] |
| Ubuntu 26.04 (resolute) | 10.2p1 | mlkem768 | no |[^13] |
| Alpine 3.25 | 10.6p2 | mlkem768 | yes |[^14] |

The last two columns are derived from the upstream version in the Versions table, not from the distribution's own documentation.

## References

[^1]: OpenSSH release notes, 8.9 (2022-02-23) and 9.0 (2022-04-08). https://www.openssh.org/releasenotes.html#9.0 (accessed 2026-12-05)
[^2]: OpenSSH release notes, 9.9 (2024-09-19). https://www.openssh.org/releasenotes.html#9.9 (accessed 2026-12-05)
[^3]: OpenSSH release notes, 10.0 (2025-04-09). https://www.openssh.org/releasenotes.html#10.0 (accessed 2026-12-05)
[^4]: OpenSSH release notes, 10.1 (2025-10-06). https://www.openssh.org/releasenotes.html#10.1 (accessed 2026-12-05)
[^5]: OpenSSH release notes, 10.4 (2026-07-06). https://www.openssh.org/releasenotes.html#10.4 (accessed 2026-12-05)
[^6]: OpenSSH release notes, 10.6 (2026-10-06) and 10.6p2 (2026-11-05). https://www.openssh.org/releasenotes.html#10.6 (accessed 2026-12-05)
[^7]: ssh_config(5), OpenBSD manual pages. https://man.openbsd.org/ssh_config.5 (accessed 2026-12-05)
[^8]: sshd_config(5), OpenBSD manual pages. https://man.openbsd.org/sshd_config.5 (accessed 2026-12-05)
[^9]: Debian package openssh-client in bookworm. https://packages.debian.org/bookworm/openssh-client (accessed 2026-12-05)
[^10]: Debian package openssh-client in trixie. https://packages.debian.org/trixie/openssh-client (accessed 2026-12-05)
[^11]: Ubuntu package openssh-client in jammy. https://packages.ubuntu.com/jammy/openssh-client (accessed 2026-12-05)
[^12]: Ubuntu package openssh-client in noble. https://packages.ubuntu.com/noble/openssh-client (accessed 2026-12-05)
[^13]: Ubuntu package openssh-client in resolute. https://packages.ubuntu.com/resolute/openssh-client (accessed 2026-12-05)
[^14]: Alpine package openssh, branch v3.25. https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.25&arch=x86_64 (accessed 2026-12-05)
[^15]: OpenBSD CVS commit by Damien Miller, `ssh-keygen.c`, 2026-12-03. https://marc.info/?l=openbsd-cvs&m=179629061268047&w=2 (accessed 2026-12-05)
[^16]: OpenBSD CVS commit by Damien Miller, `myproposal.h`, 2026-12-03. https://marc.info/?l=openbsd-cvs&m=179629067868097&w=2 (accessed 2026-12-05)
[^17]: OpenBSD CVS commit by Damien Miller, composite ML-DSA 87 / ECDSA P-384 signatures, 2026-12-04. https://marc.info/?l=openbsd-cvs&m=179643138352662&w=2 (accessed 2026-12-05)
[^18]: OpenBSD Journal, "Cryptography changes in OpenSSH (in OpenBSD -current)", 2026-12-05. https://www.undeadly.org/cgi?action=article;sid=20261205121940 (accessed 2026-12-05)
