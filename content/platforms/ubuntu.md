---
title: Ubuntu
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions each Ubuntu release ships, and what that means for hybrid key agreement.
vendor: Canonical
website: https://ubuntu.com/
---

[Ubuntu](https://ubuntu.com/) is a Debian-based Linux distribution from Canonical, with a new release every six months and long-term support releases every two years.

Ubuntu 26.04 (resolute) ships OpenSSL 3.5.5 and OpenSSH 10.2p1, so [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default for TLS 1.3 and [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) is the default for SSH key exchange, by the upstream thresholds. Release 26.10 ships OpenSSL 4.0.3.[^1][^2][^5] Ubuntu 22.04 and 24.04 ship OpenSSL 3.0.2 and 3.0.13, which are classical for TLS key agreement.[^3][^4] OpenSSH 9.6p1 on 24.04 defaults to [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/), and 8.9p1 on 22.04 lists the hybrid but does not prefer it.[^4][^3] No system-wide policy appears in the sources checked, so settings are per library (checked 2026-12-05).[^10]

{: .blocked }
> Canonical wrote on 2026-02-28 that there were "no plans to backport PQ algorithms to Noble", so 24.04 stays on its current algorithms.[^10]

## Releases

Versions on packages.ubuntu.com, checked 2026-12-05; each page shows the newest version in the release, including security and updates pockets.

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Ubuntu 26.10 (stonking) | 4.0.3[^5] | 10.5p1[^5] | 3.8.13[^5] | 3.127[^5] |
| Ubuntu 26.04 LTS (resolute) | 3.5.5[^1] | 10.2p1[^2] | 3.8.12[^6] | 3.120[^7] |
| Ubuntu 24.04 LTS (noble) | 3.0.13[^4] | 9.6p1[^4] | 3.8.3[^4] | 3.98[^4] |
| Ubuntu 22.04 LTS (jammy) | 3.0.2[^3] | 8.9p1[^3] | 3.7.3[^3] | 3.98[^3] |

- The 26.10 row cites[^5] the openssl, openssh-client, libgnutls30t64 and libnss3 pages in stonking.
- OpenSSH 10.5p1 on 26.10 predates 10.6, which enables `ssh-mldsa44-ed25519`.
- The Ubuntu releases wiki says "The latest release, Ubuntu 26.04, is named "Resolute Raccoon"".[^8] The Docker official image tags 26.10 as `rolling` and 27.04 (tenacious) as `devel`.[^9]

## Canonical statements

From a Canonical engineer's post, 2026-02-12:[^10]

- On 25.10 or later, "if you SSH to a server running OpenSSH 10.0(+), it will use post-quantum key exchange by default".
- "If you SSH to 24.04 (Noble), the default algorithm is sntrup761x25519-sha512."
- A `curl` run on 24.04 against `pq.cloudflareresearch.com` negotiated `X25519`; on 25.10 with OpenSSL 3.5.3 it negotiated `X25519MLKEM768`.
- "I'll see if I can backport the new algorithm to Noble after 26.04 is released", about `mlkem768x25519-sha256`; no backport appears in the noble OpenSSH changelog below.
- No dated Canonical commitment with a target date was found (checked 2026-12-05).

## System-wide policy

Per-library settings: `Groups` for [OpenSSL](/software/openssl/#disabling-classical-algorithms), `KexAlgorithms` for [OpenSSH](/software/openssh/#disabling-classical-algorithms). The Ubuntu `openssl.cnf` was not checked.

## Backports and differences from upstream

- Noble OpenSSL 3.0.13-0ubuntu3.16: changelog has no mention of ML-KEM, ML-DSA, Kyber or oqs.[^11]
- Noble OpenSSH 1:9.6p1-3ubuntu13.20: changelog has no mention of `mlkem`.[^12]
- Resolute OpenSSL 3.5.5-1ubuntu3.7: changelog has no mention of ML-KEM or ML-DSA changes.[^13]
- All checked 2026-12-05.

## Container base images

The official Docker image `ubuntu` lists these tags (checked 2026-12-05).[^9]

| Tag | Release |
|---|---|
| `22.04`, `jammy` | Ubuntu 22.04 |
| `24.04`, `noble` | Ubuntu 24.04 |
| `26.04`, `resolute`, `latest` | Ubuntu 26.04 |
| `26.10`, `stonking`, `rolling` | Ubuntu 26.10 |
| `27.04`, `tenacious`, `devel` | Ubuntu 27.04 (development) |

## Proofs

```proof
curl-ubuntu-jammy
```

```proof
curl-ubuntu-noble
```

## References

[^1]: Ubuntu package openssl in resolute, 3.5.5-1ubuntu3.7. https://packages.ubuntu.com/resolute/openssl (accessed 2026-12-05)
[^2]: Ubuntu package openssh-client in resolute, 1:10.2p1-2ubuntu3.8. https://packages.ubuntu.com/resolute/openssh-client (accessed 2026-12-05)
[^3]: Ubuntu packages in jammy: openssl 3.0.2-0ubuntu1.30, openssh-client 1:8.9p1-3ubuntu0.18, libgnutls30 3.7.3-4ubuntu1.9, libnss3 2:3.98-0ubuntu0.22.04.5. https://packages.ubuntu.com/jammy/openssl , https://packages.ubuntu.com/jammy/openssh-client , https://packages.ubuntu.com/jammy/libgnutls30 , https://packages.ubuntu.com/jammy/libnss3 (accessed 2026-12-05)
[^4]: Ubuntu packages in noble: openssl 3.0.13-0ubuntu3.16, openssh-client 1:9.6p1-3ubuntu13.20, libgnutls30t64 3.8.3-1.1ubuntu3.6, libnss3 2:3.98-1ubuntu0.3. https://packages.ubuntu.com/noble/openssl , https://packages.ubuntu.com/noble/openssh-client , https://packages.ubuntu.com/noble/libgnutls30t64 , https://packages.ubuntu.com/noble/libnss3 (accessed 2026-12-05)
[^5]: Ubuntu packages in stonking: openssl 4.0.3-1ubuntu1, openssh-client 1:10.5p1-1ubuntu3.1, libgnutls30t64 3.8.13-1ubuntu1, libnss3 2:3.127-1ubuntu0.1. https://packages.ubuntu.com/stonking/openssl , https://packages.ubuntu.com/stonking/openssh-client , https://packages.ubuntu.com/stonking/libgnutls30t64 , https://packages.ubuntu.com/stonking/libnss3 (accessed 2026-12-05)
[^6]: Ubuntu package libgnutls30t64 in resolute, 3.8.12-2ubuntu1.1. https://packages.ubuntu.com/resolute/libgnutls30t64 (accessed 2026-12-05)
[^7]: Ubuntu package libnss3 in resolute, 2:3.120-1ubuntu2.2. https://packages.ubuntu.com/resolute/libnss3 (accessed 2026-12-05)
[^8]: Ubuntu Wiki, Releases. https://wiki.ubuntu.com/Releases (accessed 2026-12-05)
[^9]: Docker official images, `library/ubuntu`, commit 4487920. https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/ubuntu (accessed 2026-12-05)
[^10]: Ubuntu Discourse, "Post Quantum Support in the upcoming 26.04 LTS", posts of 2026-02-12 and 2026-02-28. https://discourse.ubuntu.com/t/post-quantum-support-in-the-upcoming-26-04-lts/76840 (accessed 2026-12-05)
[^11]: Ubuntu changelog, openssl 3.0.13-0ubuntu3.16. https://changelogs.ubuntu.com/changelogs/pool/main/o/openssl/openssl_3.0.13-0ubuntu3.16/changelog (accessed 2026-12-05)
[^12]: Ubuntu changelog, openssh 1:9.6p1-3ubuntu13.20. https://changelogs.ubuntu.com/changelogs/pool/main/o/openssh/openssh_9.6p1-3ubuntu13.20/changelog (accessed 2026-12-05)
[^13]: Ubuntu changelog, openssl 3.5.5-1ubuntu3.7. https://changelogs.ubuntu.com/changelogs/pool/main/o/openssl/openssl_3.5.5-1ubuntu3.7/changelog (accessed 2026-12-05)
