---
title: Debian
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions each Debian release ships, and what that means for hybrid key agreement.
vendor: Debian
website: https://www.debian.org/
---

[Debian](https://www.debian.org/) is a community-maintained Linux distribution, and the base for many others, including Ubuntu.

Debian 13 (trixie) ships [OpenSSL 3.5.10](https://tracker.debian.org/pkg/openssl) and [OpenSSH 10.0p1](https://tracker.debian.org/pkg/openssh). It is the first Debian release where [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default for TLS 1.3 and [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) is the default for SSH key exchange, by the upstream thresholds. Debian 12 (bookworm) ships OpenSSL 3.0.22, which is classical for TLS key agreement, and OpenSSH 9.2p1, whose default hybrid is [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/). OpenSSH 10.6p2, which enables [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/), is in trixie-backports, forky and unstable. No system-wide policy was found, as the `apps/openssl.cnf` in trixie OpenSSL source 3.5.9 sets no `Groups` value, and no Debian statement about post-quantum cryptography was found.

## Releases

Versions as published by Debian. [Debian lists trixie as stable](https://www.debian.org/releases/) and bookworm as oldstable.

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Debian 13 (trixie), stable | [3.5.10](https://tracker.debian.org/pkg/openssl) | [10.0p1](https://tracker.debian.org/pkg/openssh) | [3.8.9](https://tracker.debian.org/pkg/gnutls28) | [3.110](https://tracker.debian.org/pkg/nss) |
| Debian 12 (bookworm), oldstable | [3.0.22](https://tracker.debian.org/pkg/openssl) | [9.2p1](https://tracker.debian.org/pkg/openssh) | [3.7.9](https://tracker.debian.org/pkg/gnutls28) | [3.87.1](https://tracker.debian.org/pkg/nss) |
| Debian 14 (forky), testing, not yet a release | [3.6.5](https://tracker.debian.org/pkg/openssl) | [10.6p2](https://tracker.debian.org/pkg/openssh) | [3.8.14](https://tracker.debian.org/pkg/gnutls28) | [3.134](https://tracker.debian.org/pkg/nss) |

## Backports and policy

- trixie-backports carries OpenSSH 10.6p2 (accepted 2026-12-03); bookworm-backports carries [OpenSSH 10.0p1](https://tracker.debian.org/pkg/openssh), which makes `mlkem768x25519-sha256` the default there. Other packages have no backport row in [the tracker](https://tracker.debian.org/pkg/openssl).
- [The patch list](https://sources.debian.org/src/openssl/3.5.9-1~deb13u1/apps/openssl.cnf) of trixie OpenSSL source 3.5.9-1~deb13u1 has no patch about groups or ML-KEM. Debian's OpenSSH changelog was not checked.
- Each package reads its own configuration: `Groups` for [OpenSSL](/software/openssl/#disabling-classical-algorithms), `KexAlgorithms` for [OpenSSH](/software/openssh/#disabling-classical-algorithms).
- [A search of the Debian wiki](https://wiki.debian.org/FrontPage?action=fullsearch&value=post-quantum&titlesearch=Titles) for "post-quantum" returned no results.

## Container base images

The [official Docker image](https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/debian) `debian` lists these tags; slim variants add `-slim` to the suite name.

| Tag | Release |
|---|---|
| `trixie`, `13`, `13.8`, `latest`, `stable` | Debian 13 |
| `bookworm`, `12`, `12.15`, `oldstable` | Debian 12 |
| `forky`, `testing` | Debian 14 (testing) |

## Proofs

```proof
curl-debian-bookworm
```

```proof
curl-debian-trixie
```
