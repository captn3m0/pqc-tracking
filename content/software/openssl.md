---
title: OpenSSL
description: TLS and general-purpose cryptography library used by most open source servers and clients.
vendor: OpenSSL Foundation
website: https://www.openssl-library.org/
purl: pkg:generic/openssl
---

[OpenSSL](https://www.openssl-library.org/) is a TLS and general-purpose cryptography library. It sits behind [curl](/software/curl/), [nginx](/software/nginx/), [PHP](/software/php/), [Node.js](/software/nodejs/) and [Python](/software/python/), and their post-quantum support follows the OpenSSL version they build against.

[ML-KEM](/algorithms/ml-kem/), [ML-DSA](/algorithms/ml-dsa/) and [SLH-DSA](/algorithms/slh-dsa/) were added in [3.5.0](https://github.com/openssl/openssl/blob/master/CHANGES.md#openssl-35) on 2025-04-08, together with the hybrid TLS groups [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/). Versions before 3.5 are classical unless a third-party provider is loaded.

X25519MLKEM768 has been first in the default TLS 1.3 group list since 3.5.0, so a client sends key shares for it and X25519 without configuration; [4.0.0](https://github.com/openssl/openssl/blob/master/CHANGES.md#openssl-40) (2026-04-14) added `SecP256r1MLKEM768` and `curveSM2MLKEM768` to that list. ML-DSA is also first in the default signature list, but a server needs an ML-DSA certificate and key to use it.

To offer hybrid groups only, set `Groups = X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024`; a peer supporting none of them [fails the handshake](https://docs.openssl.org/3.5/man3/SSL_CONF_cmd/).

## Distributions

OpenSSL series shipped by distributions. The yes/no column is derived from the upstream series in the Versions section, not from a distribution claim; distributions can change defaults through their own configuration.

| Distribution and release | OpenSSL version | Series has hybrid key agreement by default | Notes | Source |
|---|---|---|---|---|
| [Debian 12 (bookworm)](/platforms/debian/) | 3.0.22 | no | | [package page](https://packages.debian.org/bookworm/openssl) |
| [Debian 13 (trixie)](/platforms/debian/) | 3.5.10 | yes | No Debian policy sets `Groups`. | [package page](https://packages.debian.org/trixie/openssl) |
| [Debian 14 (forky)](/platforms/debian/), testing | 3.6.5 | yes | Not yet a release. | [package page](https://tracker.debian.org/pkg/openssl) |
| [Ubuntu 22.04 (jammy)](/platforms/ubuntu/) | 3.0.2 | no | | [package page](https://packages.ubuntu.com/jammy/openssl) |
| [Ubuntu 24.04 (noble)](/platforms/ubuntu/) | 3.0.13 | no | | [package page](https://packages.ubuntu.com/noble/openssl) |
| [Ubuntu 26.04 (resolute)](/platforms/ubuntu/) | 3.5.5 | yes | | [package page](https://packages.ubuntu.com/resolute/openssl) |
| [Ubuntu 26.10 (stonking)](/platforms/ubuntu/) | 4.0.3 | yes | | [package page](https://packages.ubuntu.com/stonking/openssl) |
| [RHEL 10.3](/platforms/rhel/) | 3.5.9 | yes | crypto-policies set the groups; hybrid groups are in `DEFAULT`, `NO-PQ` removes them. Version is from AlmaLinux and Rocky. | [package page](https://repo.almalinux.org/almalinux/10.3/BaseOS/x86_64/os/Packages/) |
| [RHEL 10.1](/platforms/rhel/) | 3.5 | yes | Same policy behaviour as 10.3. | [release notes](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_1_new_features_and_enhancements_security) |
| [RHEL 10.0](/platforms/rhel/) | not stated | {grey}not derivable | Post-quantum algorithms are a Technology Preview behind `TEST-PQ`. | [release notes](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_new_features_and_enhancements_security) |
| [RHEL 9.9](/platforms/rhel/) | 3.5.9 | yes | crypto-policies: enable with `update-crypto-policies --set DEFAULT:PQ`. Version is from AlmaLinux. | [package page](https://repo.almalinux.org/almalinux/9.9/BaseOS/x86_64/os/Packages/) |
| [RHEL 9.8](/platforms/rhel/) | 3.5 | yes | As 9.9; the 3.5 series since 9.7. | [release notes](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.7_release_notes/new-features) |
| [RHEL 9.7](/platforms/rhel/) | 3.5 | yes | As 9.9. | [release notes](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.7_release_notes/new-features) |
| [RHEL 8.10](/platforms/rhel/) | 1.1.1k | no | Version is from AlmaLinux 8. | [package page](https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/) |
| [Fedora 45](/platforms/fedora/) | 4.0.3 | yes | crypto-policies list the hybrid groups first in `DEFAULT`; `NO-PQ` removes them. | [release notes](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F45&status=stable) |
| [Fedora 44](/platforms/fedora/) | 3.5.9 | yes | As Fedora 45. | [release notes](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F45&status=stable) |
| [Fedora Rawhide (46)](/platforms/fedora/) | 4.0.3 | yes | As Fedora 45. | [release notes](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F45&status=stable) |
| [Alpine 3.22 to 3.25 and edge](/platforms/alpine/) | 3.5.10 | yes | All five branches. | [package page](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64) |
| [Alpine 3.21](/platforms/alpine/) | 3.3.7 | no | End of support 2026-11-01. | [package page](https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64) |
| [Wolfi](/platforms/wolfi/), rolling | 3.6.5-r7 (`openssl`); 4.0.4-r0 (`openssl-4.0`) | yes | No numbered releases. | [package page](https://packages.wolfi.dev/os/x86_64/APKINDEX.tar.gz) |
| [Amazon Linux 2023](/platforms/amazon-linux/), 2023.12 | 3.5.8 | yes | | [release notes](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261204.md) |
| [Amazon Linux 2027](/platforms/amazon-linux/), preview | 3.5.8 | yes | Preview. | [release notes](https://docs.aws.amazon.com/linux/al2027/release-notes/relnotes-2027.0.20261204.md) |
| [openSUSE Tumbleweed](/platforms/opensuse/) | 3.5.3 | yes | | [docs](https://download.opensuse.org/tumbleweed/repo/oss/x86_64/) |
| [openSUSE Leap 16.1](/platforms/opensuse/) | 3.5.0 | yes | | [docs](https://download.opensuse.org/tumbleweed/repo/oss/x86_64/) |
| [openSUSE Leap 16.0](/platforms/opensuse/) | 3.5.0 | yes | | [docs](https://download.opensuse.org/tumbleweed/repo/oss/x86_64/) |
| [openSUSE Leap 15.6](/platforms/opensuse/) | 3.1.4 | no | The listing also has `libopenssl1_1` 1.1.1w. | [docs](https://download.opensuse.org/tumbleweed/repo/oss/x86_64/) |
| [FreeBSD 15.1](/platforms/freebsd/) | 3.5.9 | yes | OpenSSL is in the base system. | [docs](https://github.com/freebsd/freebsd-src/blob/3eb35a58c777061124012cd868fda7e47771c022/crypto/openssl/VERSION.dat) |
| [FreeBSD 14.5](/platforms/freebsd/) | 3.0.22 | no | | [docs](https://github.com/freebsd/freebsd-src/blob/3eb35a58c777061124012cd868fda7e47771c022/crypto/openssl/VERSION.dat) |
| [FreeBSD 14.4](/platforms/freebsd/) | 3.0.22 | no | | [docs](https://github.com/freebsd/freebsd-src/blob/3eb35a58c777061124012cd868fda7e47771c022/crypto/openssl/VERSION.dat) |
| Arch Linux | 4.1.1 | yes | Rolling; `core` package. | [docs](https://archlinux.org/packages/core/x86_64/openssl/) |
| Homebrew `openssl@4` (alias `openssl`) | 4.1.1 | yes | | [docs](https://formulae.brew.sh/api/formula/openssl@4.json) |
| Homebrew `openssl@3` | 3.5.10 | yes | | [docs](https://formulae.brew.sh/api/formula/openssl@4.json) |
| Docker `node:26.14.0-trixie` | 3.5.9 | yes | Node.js bundles its own OpenSSL, not the system one. | [docs](https://github.com/nodejs/docker-node/blob/124c15078a1583bc7507428f416af056abb0ee2b/26/trixie/Dockerfile) |
| Docker `httpd:2.4.71-trixie` | 3.5.x (Debian 13 package) | yes | Built on `debian:trixie-slim` with `libssl-dev`; version not read from the image. | [docs](https://github.com/docker-library/httpd/blob/45703a26c13a9fee3022a5e91ce0cbe8de9898e5/2.4/Dockerfile) |
| Docker `httpd:2.4.71-alpine3.24` | 3.5.x (Alpine 3.24 package) | yes | Built with `openssl-dev`; version not read from the image. | [docs](https://github.com/docker-library/httpd/blob/45703a26c13a9fee3022a5e91ce0cbe8de9898e5/2.4/alpine/Dockerfile) |
| Docker `php:8.6.0-cli-trixie` | 3.5.x (Debian 13 package) | yes | Built with `libssl-dev` and `--with-openssl`; version not read from the image. | [docs](https://github.com/docker-library/php/blob/3b25f4162a9bd144d3f447d03cb8fe16c0d2c9cc/8.6/trixie/cli/Dockerfile) |
| Docker `python:3.16.0a2-alpine3.24` | 3.5.x (Alpine 3.24 package) | yes | Built with `openssl-dev`; version not read from the image. | [docs](https://github.com/docker-library/python/blob/3a144d79062aa1f59d2e4e99fc96aec3b5871e72/3.16-rc/alpine3.24/Dockerfile) |

OpenBSD is not a row: its base system uses [LibreSSL (4.4.0 in 8.0)](https://cdn.openbsd.org/pub/OpenBSD/8.0/ANNOUNCEMENT), see [OpenBSD](/platforms/openbsd/).
