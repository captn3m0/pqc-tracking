---
title: Ubuntu
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions each Ubuntu release ships, and what that means for hybrid key agreement.
vendor: Canonical
website: https://ubuntu.com/
---

[Ubuntu](https://ubuntu.com/) is a Debian-based Linux distribution from Canonical, with a new release every six months and long-term support releases every two years.

Ubuntu 26.04 (resolute) ships [OpenSSL 3.5.5](https://packages.ubuntu.com/resolute/openssl) and [OpenSSH 10.2p1](https://packages.ubuntu.com/resolute/openssh-client), so [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default for TLS 1.3 and [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) is the default for SSH key exchange, by the upstream thresholds. [Release 26.10](https://packages.ubuntu.com/stonking/openssl) ships OpenSSL 4.0.3. Ubuntu 22.04 and 24.04 ship [OpenSSL 3.0.2](https://packages.ubuntu.com/jammy/openssl) and [3.0.13](https://packages.ubuntu.com/noble/openssl), which are classical for TLS key agreement. OpenSSH 9.6p1 on 24.04 defaults to [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/), and 8.9p1 on 22.04 lists the hybrid but does not prefer it. No system-wide policy appears in the sources checked, so settings are per library.

{: .blocked }
> [Canonical wrote](https://discourse.ubuntu.com/t/post-quantum-support-in-the-upcoming-26-04-lts/76840) on 2026-02-28 that there were "no plans to backport PQ algorithms to Noble", so 24.04 stays on its current algorithms.

## Releases

Versions on packages.ubuntu.com; each page shows the newest version in the release, including security and updates pockets.

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Ubuntu 26.10 (stonking) | [4.0.3](https://packages.ubuntu.com/stonking/openssl) | 10.5p1 | 3.8.13 | 3.127 |
| Ubuntu 26.04 LTS (resolute) | [3.5.5](https://packages.ubuntu.com/resolute/openssl) | [10.2p1](https://packages.ubuntu.com/resolute/openssh-client) | [3.8.12](https://packages.ubuntu.com/resolute/libgnutls30t64) | [3.120](https://packages.ubuntu.com/resolute/libnss3) |
| Ubuntu 24.04 LTS (noble) | [3.0.13](https://packages.ubuntu.com/noble/openssl) | 9.6p1 | 3.8.3 | 3.98 |
| Ubuntu 22.04 LTS (jammy) | [3.0.2](https://packages.ubuntu.com/jammy/openssl) | 8.9p1 | 3.7.3 | 3.98 |

- [The 26.10 row](https://packages.ubuntu.com/stonking/openssl) cites the openssl, openssh-client, libgnutls30t64 and libnss3 pages in stonking.
- OpenSSH 10.5p1 on 26.10 predates 10.6, which enables `ssh-mldsa44-ed25519`.
- [The Ubuntu releases wiki](https://wiki.ubuntu.com/Releases) says "The latest release, Ubuntu 26.04, is named "Resolute Raccoon"". The [Docker official image](https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/ubuntu) tags 26.10 as `rolling` and 27.04 (tenacious) as `devel`.

## Canonical statements

From [a Canonical engineer's post](https://discourse.ubuntu.com/t/post-quantum-support-in-the-upcoming-26-04-lts/76840), 2026-02-12:

- On 25.10 or later, "if you SSH to a server running OpenSSH 10.0(+), it will use post-quantum key exchange by default".
- "If you SSH to 24.04 (Noble), the default algorithm is sntrup761x25519-sha512."
- A `curl` run on 24.04 against `pq.cloudflareresearch.com` negotiated `X25519`; on 25.10 with OpenSSL 3.5.3 it negotiated `X25519MLKEM768`.
- "I'll see if I can backport the new algorithm to Noble after 26.04 is released", about `mlkem768x25519-sha256`; no backport appears in the noble OpenSSH changelog below.
- No dated Canonical commitment with a target date was found.

## System-wide policy

Per-library settings: `Groups` for [OpenSSL](/software/openssl/#disabling-classical-algorithms), `KexAlgorithms` for [OpenSSH](/software/openssh/#disabling-classical-algorithms). The Ubuntu `openssl.cnf` was not checked.

## Backports and differences from upstream

- Noble OpenSSL 3.0.13-0ubuntu3.16: [changelog](https://changelogs.ubuntu.com/changelogs/pool/main/o/openssl/openssl_3.0.13-0ubuntu3.16/changelog) has no mention of ML-KEM, ML-DSA, Kyber or oqs.
- Noble OpenSSH 1:9.6p1-3ubuntu13.20: [changelog](https://changelogs.ubuntu.com/changelogs/pool/main/o/openssh/openssh_9.6p1-3ubuntu13.20/changelog) has no mention of `mlkem`.
- Resolute OpenSSL 3.5.5-1ubuntu3.7: [changelog](https://changelogs.ubuntu.com/changelogs/pool/main/o/openssl/openssl_3.5.5-1ubuntu3.7/changelog) has no mention of ML-KEM or ML-DSA changes.

## Container base images

The [official Docker image](https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/ubuntu) `ubuntu` lists these tags.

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
