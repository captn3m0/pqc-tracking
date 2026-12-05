---
title: Alpine Linux
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions each Alpine release ships, and what that means for hybrid key agreement.
vendor: Alpine Linux
website: https://alpinelinux.org/
---

[Alpine Linux](https://alpinelinux.org/) is a Linux distribution built around a small base system, and is widely used as the base of container images.

All supported releases, 3.22 to 3.25, ship [OpenSSL 3.5.10](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64), so [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default for TLS 1.3, by the upstream threshold. [OpenSSH is 10.0p1](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.25&arch=x86_64) on 3.22, 10.2p1 on 3.23, 10.3p1 on 3.24 and 10.6p2 on 3.25, so [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) is the default on all four, and 3.25 also enables [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/). Alpine 3.21 shipped OpenSSL 3.3.7, which is classical for TLS key agreement, and reached [end of support](https://alpinelinux.org/releases/) on 2026-11-01. [No Alpine mechanism](https://wiki.alpinelinux.org/w/index.php?search=post-quantum&ns0=1&fulltext=1) that sets post-quantum algorithms for all libraries was found, so configuration is per library. No backports or vendor statements are published.

To get hybrid key exchange by default for both TLS and SSH you need Alpine 3.22 or later; Alpine 3.16 to 3.21 have it for SSH only, and Alpine 3.15 has neither by default.

## Releases

Versions from the Alpine package database, x86_64, and for 3.15 and 3.16 from the [archived repositories](https://dl-cdn.alpinelinux.org/alpine/v3.15/main/x86_64/), which `pkgs.alpinelinux.org` no longer lists; support dates from the [release branches page](https://alpinelinux.org/releases/). On 3.15 and 3.16 the `openssl` package is 1.1.1w, and `libssl3` 3.0.11 is a separate package. NSS is in `community` on 3.15 to 3.18.

| Release | Status | OpenSSL | OpenSSH | Hybrid TLS key agreement | Hybrid SSH key exchange | GnuTLS | NSS |
|---|---|---|---|---|---|---|---|
| edge | {plain}rolling, not a release | [3.5.10](https://pkgs.alpinelinux.org/packages?name=openssl&branch=edge&arch=x86_64) | [10.6_p2](https://pkgs.alpinelinux.org/packages?name=openssh&branch=edge&arch=x86_64) | {green}default | {green}default (mlkem768x25519-sha256) | [3.8.14](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=edge&arch=x86_64) | [3.134](https://pkgs.alpinelinux.org/packages?name=nss&branch=edge&arch=x86_64) |
| Alpine 3.25 | {green}[supported](https://alpinelinux.org/releases/) until 2028-11-01 | [3.5.10](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64) | [10.6_p2](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.25&arch=x86_64) | {green}default | {green}default (mlkem768x25519-sha256) | [3.8.14](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.25&arch=x86_64) | [3.134](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.25&arch=x86_64) |
| Alpine 3.24 | {green}[supported](https://alpinelinux.org/releases/) until 2028-06-01 | [3.5.10](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.24&arch=x86_64) | [10.3_p1](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.24&arch=x86_64) | {green}default | {green}default (mlkem768x25519-sha256) | [3.8.14](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.24&arch=x86_64) | [3.133](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.24&arch=x86_64) |
| Alpine 3.23 | {green}[supported](https://alpinelinux.org/releases/) until 2027-11-01 | [3.5.10](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.23&arch=x86_64) | [10.2_p1](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.23&arch=x86_64) | {green}default | {green}default (mlkem768x25519-sha256) | [3.8.14](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.23&arch=x86_64) | [3.123.1](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.23&arch=x86_64) |
| Alpine 3.22 | {green}[supported](https://alpinelinux.org/releases/) until 2027-05-01 | [3.5.10](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.22&arch=x86_64) | [10.0_p1](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.22&arch=x86_64) | {green}default | {green}default (mlkem768x25519-sha256) | [3.8.14](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.22&arch=x86_64) | [3.114](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.22&arch=x86_64) |
| Alpine 3.21 | {red}[end of life since 2026-11-01](https://alpinelinux.org/releases/) | [3.3.7](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.21&arch=x86_64) | [9.9_p2](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.21&arch=x86_64) | {red}no | {green}default (sntrup761x25519-sha512) | [3.8.14](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.21&arch=x86_64) | [3.109](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.21&arch=x86_64) |
| Alpine 3.20 | {red}[end of life since 2026-04-01](https://alpinelinux.org/releases/) | [3.3.7](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.20&arch=x86_64) | [9.7_p1](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.20&arch=x86_64) | {red}no | {green}default (sntrup761x25519-sha512) | [3.8.13](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.20&arch=x86_64) | [3.105](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.20&arch=x86_64) |
| Alpine 3.19 | {red}[end of life since 2025-11-01](https://alpinelinux.org/releases/) | [3.1.8](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.19&arch=x86_64) | [9.6_p1](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.19&arch=x86_64) | {red}no | {green}default (sntrup761x25519-sha512) | [3.8.4](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.19&arch=x86_64) | [3.99](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.19&arch=x86_64) |
| Alpine 3.18 | {red}[end of life since 2025-05-09](https://alpinelinux.org/releases/) | [3.1.8](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.18&arch=x86_64) | [9.3_p2](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.18&arch=x86_64) | {red}no | {green}default (sntrup761x25519-sha512) | [3.8.4](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.18&arch=x86_64) | [3.94](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.18&arch=x86_64) |
| Alpine 3.17 | {red}[end of life since 2024-11-22](https://alpinelinux.org/releases/) | [3.0.19](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.17&arch=x86_64) | [9.1_p1](https://pkgs.alpinelinux.org/packages?name=openssh&branch=v3.17&arch=x86_64) | {red}no | {green}default (sntrup761x25519-sha512) | [3.7.8](https://pkgs.alpinelinux.org/packages?name=gnutls&branch=v3.17&arch=x86_64) | [3.85](https://pkgs.alpinelinux.org/packages?name=nss&branch=v3.17&arch=x86_64) |
| Alpine 3.16 | {red}[end of life since 2024-05-23](https://alpinelinux.org/releases/) | [1.1.1w](https://dl-cdn.alpinelinux.org/alpine/v3.16/main/x86_64/) | [9.0_p1](https://dl-cdn.alpinelinux.org/alpine/v3.16/main/x86_64/) | {red}no | {green}default (sntrup761x25519-sha512) | [3.7.7](https://dl-cdn.alpinelinux.org/alpine/v3.16/main/x86_64/) | [3.78.1](https://dl-cdn.alpinelinux.org/alpine/v3.16/community/x86_64/) |
| Alpine 3.15 | {red}[end of life since 2023-11-01](https://alpinelinux.org/releases/) | [1.1.1w](https://dl-cdn.alpinelinux.org/alpine/v3.15/main/x86_64/) | [8.8_p1](https://dl-cdn.alpinelinux.org/alpine/v3.15/main/x86_64/) | {red}no | {orange}available, not default (sntrup761) | [3.7.1](https://dl-cdn.alpinelinux.org/alpine/v3.15/main/x86_64/) | [3.78.1](https://dl-cdn.alpinelinux.org/alpine/v3.15/community/x86_64/) |

## System-wide policy

- [A search of the Alpine wiki](https://wiki.alpinelinux.org/w/index.php?search=post-quantum&ns0=1&fulltext=1) for "post-quantum" returned one page, a WireGuard how-to mentioning the `rosenpass` package.
- Per-library settings: `Groups` for [OpenSSL](/software/openssl/), `KexAlgorithms` for [OpenSSH](/software/openssh/#disabling-classical-algorithms).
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
