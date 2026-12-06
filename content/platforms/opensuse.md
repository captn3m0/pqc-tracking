---
title: openSUSE
icon: opensuse
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions openSUSE Tumbleweed and Leap ship, and what that means for hybrid key agreement.
vendor: openSUSE Project
website: https://www.opensuse.org/
alternate_urls: /suse, /leap, /tumbleweed
---

[openSUSE](https://www.opensuse.org/) is a community Linux distribution with a rolling release, Tumbleweed, and the Leap releases, which are versioned. This page covers Tumbleweed and Leap 15.3 to 16.1.

[Tumbleweed](https://download.opensuse.org/tumbleweed/repo/oss/x86_64/), [Leap 16.0](https://download.opensuse.org/distribution/leap/16.0/repo/oss/x86_64/) and [Leap 16.1](https://download.opensuse.org/distribution/leap/16.1/repo/oss/x86_64/) ship OpenSSL 3.5, so [X25519MLKEM768](/x25519mlkem768/) is the default for TLS 1.3 by the upstream threshold. [Leap 15.6](https://download.opensuse.org/distribution/leap/15.6/repo/oss/x86_64/) ships OpenSSL 3.1.4, which is classical for TLS key agreement. OpenSSH is 10.6p2 on Tumbleweed (which also enables `ssh-mldsa44-ed25519`), 10.3p1 on Leap 16.1 and 10.0p2 on Leap 16.0, all with `mlkem768x25519-sha256` as the default. Leap 15.6 has 9.6p1 with `sntrup761x25519-sha512`. The Leap 16.0 and 16.1 release notes mention neither post-quantum cryptography nor crypto policies. No backports or vendor statements are published, and whether SUSE patches change OpenSSL defaults was not checked.

To get hybrid key exchange by default for both TLS and SSH you need Leap 16.0 or later, or Tumbleweed; Leap 15.6 has it for SSH only, and Leap 15.3 to 15.5 have neither.

## Releases

Newest `x86_64` rpm in each repository listing on download.opensuse.org; packages `openssl-3` (`openssl-1_1` on 15.3), `openssh`, `libgnutls30`, `mozilla-nss`. End-of-life dates are those in [endoflife.date's openSUSE data](https://endoflife.date/opensuse), because openSUSE's own Lifetime page refused the request.

| Release | Status | OpenSSL | OpenSSH | Hybrid TLS key agreement | Hybrid SSH key exchange | GnuTLS | NSS |
|---|---|---|---|---|---|---|---|
| Tumbleweed | {plain}[rolling](https://download.opensuse.org/tumbleweed/repo/oss/x86_64/) | [3.5.3](https://download.opensuse.org/tumbleweed/repo/oss/x86_64/) | 10.6p2 | {green}default | {green}default (mlkem768x25519-sha256) | 3.8.13 | 3.133 |
| Leap 16.1 | {green}[supported](https://en.opensuse.org/Lifetime) | [3.5.0](https://download.opensuse.org/distribution/leap/16.1/repo/oss/x86_64/) | 10.3p1 | {green}default | {green}default (mlkem768x25519-sha256) | 3.8.10 | 3.125.1 |
| Leap 16.0 | {green}[supported](https://en.opensuse.org/Lifetime) | [3.5.0](https://download.opensuse.org/distribution/leap/16.0/repo/oss/x86_64/) | 10.0p2 | {green}default | {green}default (mlkem768x25519-sha256) | 3.8.10 | 3.125.1 |
| Leap 15.6 | {red}[end of life since 2026-04-30](https://en.opensuse.org/Lifetime) | [3.1.4](https://download.opensuse.org/distribution/leap/15.6/repo/oss/x86_64/) | 9.6p1 | {red}no | {green}default (sntrup761x25519-sha512) | 3.8.3 | 3.90.2 |
| Leap 15.5 | {red}[end of life since 2024-12-31](https://en.opensuse.org/Lifetime) | [3.0.8](https://download.opensuse.org/distribution/leap/15.5/repo/oss/x86_64/) | 8.4p1 | {red}no | {red}no | 3.7.3 | 3.79.4 |
| Leap 15.4 | {red}[end of life since 2023-12-07](https://en.opensuse.org/Lifetime) | [3.0.1](https://download.opensuse.org/distribution/leap/15.4/repo/oss/x86_64/) | 8.4p1 | {red}no | {red}no | 3.7.3 | 3.68.3 |
| Leap 15.3 | {red}[end of life since 2022-12-31](https://en.opensuse.org/Lifetime) | [1.1.1d](https://download.opensuse.org/distribution/leap/15.3/repo/oss/x86_64/) | 8.4p1 | {red}no | {red}no | 3.6.7 | 3.53.1 |

- Leap rows come from `distribution/leap/<version>/repo/oss`; [the 15.6 listing](https://download.opensuse.org/distribution/leap/15.6/repo/oss/x86_64/) also has `libopenssl1_1` 1.1.1w. The update repositories were not parsed (`update/leap/16.0/oss/x86_64/` and `update/leap/16.1/oss/x86_64/` returned 404), so newer builds may exist.
- [Tumbleweed](https://download.opensuse.org/tumbleweed/repo/oss/x86_64/) also lists `openssl-3-fips-provider`.

## System-wide policy

[Configuration is per library](https://doc.opensuse.org/release-notes/x86_64/openSUSE/Leap/16.0/release-notes-leap-160.txt): `Groups` for [OpenSSL](/openssl/), `KexAlgorithms` for [OpenSSH](/openssh/#disabling-classical-algorithms).

## Container base images

The registry [registry.opensuse.org](https://registry.opensuse.org/v2/opensuse/leap/tags/list) lists these tags. They are not Docker official images.

| Image and tag | Release |
|---|---|
| `opensuse/leap:16.1` | Leap 16.1 |
| `opensuse/leap:16`, `opensuse/leap:16.0` | Leap 16.0 or later 16 release; the tags were not mapped further |
| `opensuse/leap:15.6`, `opensuse/leap:15` | Leap 15.6 |
| `opensuse/leap:latest` | not mapped |
| `opensuse/tumbleweed:latest` | Tumbleweed |
