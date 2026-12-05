---
title: Alpine Linux
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions each Alpine release ships, and what that means for hybrid key agreement.
vendor: Alpine Linux
website: https://alpinelinux.org/
---

[Alpine Linux](https://alpinelinux.org/) is a Linux distribution built around a small base system, and is widely used as the base of container images.

All supported releases, 3.22 to 3.25, ship [OpenSSL 3.5.10](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64), so [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default for TLS 1.3, by the upstream threshold. [OpenSSH is 10.0p1](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.25&arch=x86_64) on 3.22, 10.2p1 on 3.23, 10.3p1 on 3.24 and 10.6p2 on 3.25, so [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) is the default on all four, and 3.25 also enables [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/). Alpine 3.21 shipped OpenSSL 3.3.7, which is classical for TLS key agreement, and reached [end of support](https://alpinelinux.org/releases/) on 2026-11-01. [No Alpine mechanism](https://wiki.alpinelinux.org/w/index.php?search=post-quantum&ns0=1&fulltext=1) that sets post-quantum algorithms for all libraries was found, so configuration is per library. No backports or vendor statements are published.

## Releases

Versions from the Alpine package database, x86_64; support dates from the [release branches page](https://alpinelinux.org/releases/). Alpine 3.21 ("on request" support) has [OpenSSL 3.3.7](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64) and [OpenSSH 9.9_p2](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.25&arch=x86_64).

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Alpine 3.25 (branch 2026-12-03; support until 2028-11-01) | [3.5.10](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64) | [10.6_p2](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.25&arch=x86_64) | [3.8.14](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.25&arch=x86_64) | [3.134](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.25&arch=x86_64) |
| Alpine 3.24 (support until 2028-06-01) | [3.5.10](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64) | [10.3_p1](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.25&arch=x86_64) | [3.8.14](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.25&arch=x86_64) | [3.133](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.25&arch=x86_64) |
| Alpine 3.23 (support until 2027-11-01) | [3.5.10](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64) | [10.2_p1](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.25&arch=x86_64) | [3.8.14](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.25&arch=x86_64) | [3.123.1](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.25&arch=x86_64) |
| Alpine 3.22 (support until 2027-05-01) | [3.5.10](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64) | [10.0_p1](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.25&arch=x86_64) | [3.8.14](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.25&arch=x86_64) | [3.114](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.25&arch=x86_64) |
| edge (rolling, not a release) | [3.5.10](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64) | [10.6_p2](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.25&arch=x86_64) | [3.8.14](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.25&arch=x86_64) | [3.134](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.25&arch=x86_64) |

## System-wide policy

- [A search of the Alpine wiki](https://wiki.alpinelinux.org/w/index.php?search=post-quantum&ns0=1&fulltext=1) for "post-quantum" returned one page, a WireGuard how-to mentioning the `rosenpass` package.
- Per-library settings: `Groups` for [OpenSSL](/software/openssl/#disabling-classical-algorithms), `KexAlgorithms` for [OpenSSH](/software/openssh/#disabling-classical-algorithms).
- Alpine's package patches and default configuration files were not compared with upstream (not checked).

## Container base images

The [official Docker image](https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/alpine) `alpine` lists these tags.

| Tag | Release |
|---|---|
| `3.25.0`, `3.25`, `3`, `latest` | Alpine 3.25 |
| `3.24.4`, `3.24` | Alpine 3.24 |
| `3.23.8`, `3.23` | Alpine 3.23 |
| `3.22.8`, `3.22` | Alpine 3.22 |
| `edge`, `20261128` | edge |
