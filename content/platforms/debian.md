---
title: Debian
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions each Debian release ships, and what that means for hybrid key agreement.
vendor: Debian
website: https://www.debian.org/
---

[Debian](https://www.debian.org/) is a community-maintained Linux distribution, and the base for many others, including Ubuntu.

Debian 13 (trixie) ships [OpenSSL 3.5.10](https://tracker.debian.org/pkg/openssl) and [OpenSSH 10.0p1](https://tracker.debian.org/pkg/openssh). It is the first Debian release where [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default for TLS 1.3 and [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) is the default for SSH key exchange, by the upstream thresholds. Debian 12 (bookworm) ships OpenSSL 3.0.22, which is classical for TLS key agreement, and OpenSSH 9.2p1, whose default hybrid is [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/). OpenSSH 10.6p2, which enables [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/), is in trixie-backports, forky and unstable. No system-wide policy was found, as the `apps/openssl.cnf` in trixie OpenSSL source 3.5.9 sets no `Groups` value, and no Debian statement about post-quantum cryptography was found.

To get hybrid key exchange by default for both TLS and SSH you need Debian 13 (trixie) or later; Debian 12 has it for SSH only, and Debian 11 and earlier have it for neither.

## Releases

Versions as published by Debian. [Debian lists trixie as stable](https://www.debian.org/releases/), bookworm as oldstable under LTS, and bullseye, buster and stretch as archived releases that only paid extended LTS (ELTS) covers. Rows for buster and stretch come from the security archive on archive.debian.org; ELTS builds are not public, so later builds keep these upstream versions.

| Release | Status | OpenSSL | OpenSSH | Hybrid TLS key agreement | Hybrid SSH key exchange | GnuTLS | NSS |
|---|---|---|---|---|---|---|---|
| Debian 14 (forky) | {plain}[testing, not yet a release](https://www.debian.org/releases/) | [3.6.5](https://tracker.debian.org/pkg/openssl) | [10.6p2](https://tracker.debian.org/pkg/openssh) | {green}default | {green}default (mlkem768x25519-sha256) | [3.8.14](https://tracker.debian.org/pkg/gnutls28) | [3.134](https://tracker.debian.org/pkg/nss) |
| Debian 13 (trixie) | {green}[supported](https://www.debian.org/releases/) | [3.5.10](https://tracker.debian.org/pkg/openssl) | [10.0p1](https://tracker.debian.org/pkg/openssh) | {green}default | {green}default (mlkem768x25519-sha256) | [3.8.9](https://tracker.debian.org/pkg/gnutls28) | [3.110](https://tracker.debian.org/pkg/nss) |
| Debian 12 (bookworm) | {orange}[LTS only since 2026-07-11](https://www.debian.org/releases/) | [3.0.22](https://tracker.debian.org/pkg/openssl) | [9.2p1](https://tracker.debian.org/pkg/openssh) | {red}no | {green}default (sntrup761x25519-sha512) | [3.7.9](https://tracker.debian.org/pkg/gnutls28) | [3.87.1](https://tracker.debian.org/pkg/nss) |
| Debian 11 (bullseye) | {orange}[ELTS only (Freexian) since 2026-08-31](https://www.debian.org/releases/) | [1.1.1w](https://packages.debian.org/bullseye/openssl) | [8.4p1](https://packages.debian.org/bullseye/openssh-server) | {red}no | {red}no | [3.7.1](https://packages.debian.org/bullseye/libgnutls30) | [3.61](https://packages.debian.org/bullseye/libnss3) |
| Debian 10 (buster) | {orange}[ELTS only (Freexian) since 2024-06-30](https://www.debian.org/releases/) | [1.1.1n](https://archive.debian.org/debian-security/dists/buster/updates/main/binary-amd64/Packages.gz) | [7.9p1](https://archive.debian.org/debian-security/dists/buster/updates/main/binary-amd64/Packages.gz) | {red}no | {red}no | [3.6.7](https://archive.debian.org/debian-security/dists/buster/updates/main/binary-amd64/Packages.gz) | [3.42.1](https://archive.debian.org/debian-security/dists/buster/updates/main/binary-amd64/Packages.gz) |
| Debian 9 (stretch) | {orange}[ELTS only (Freexian) since 2022-07-01](https://www.debian.org/releases/) | [1.1.0l](https://archive.debian.org/debian-security/dists/stretch/updates/main/binary-amd64/Packages.gz) | [7.4p1](https://archive.debian.org/debian-security/dists/stretch/updates/main/binary-amd64/Packages.gz) | {red}no | {red}no | [3.5.8](https://archive.debian.org/debian-security/dists/stretch/updates/main/binary-amd64/Packages.gz) | [3.26.2](https://archive.debian.org/debian-security/dists/stretch/updates/main/binary-amd64/Packages.gz) |

## Backports and policy

- trixie-backports carries OpenSSH 10.6p2 (accepted 2026-12-03); bookworm-backports carries [OpenSSH 10.0p1](https://tracker.debian.org/pkg/openssh), which makes `mlkem768x25519-sha256` the default there. Other packages have no backport row in [the tracker](https://tracker.debian.org/pkg/openssl).
- [The patch list](https://sources.debian.org/src/openssl/3.5.9-1~deb13u1/apps/openssl.cnf) of trixie OpenSSL source 3.5.9-1~deb13u1 has no patch about groups or ML-KEM. Debian's OpenSSH changelog was not checked.
- Each package reads its own configuration: `Groups` for [OpenSSL](/software/openssl/), `KexAlgorithms` for [OpenSSH](/software/openssh/#disabling-classical-algorithms).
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
