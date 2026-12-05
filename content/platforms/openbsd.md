---
title: OpenBSD
description: Which LibreSSL and OpenSSH versions each OpenBSD release ships, from OpenBSD's release announcements.
vendor: OpenBSD
website: https://www.openbsd.org/
---

[OpenBSD](https://www.openbsd.org/) is a BSD operating system. It develops OpenSSH and ships [LibreSSL](/software/libressl/) as its TLS library, so the OpenSSL version thresholds do not apply to it.

OpenBSD 8.0 ships [LibreSSL 4.4.0](https://cdn.openbsd.org/pub/OpenBSD/8.0/ANNOUNCEMENT), whose release notes say "Use X25519MLKEM768 as the preferred group for TLSv1.3 connections in libtls". Release 7.9 ships [LibreSSL 4.3.0](https://cdn.openbsd.org/pub/OpenBSD/7.9/ANNOUNCEMENT), which added "Support for MLKEM768_X25519 keyshare in TLS". OpenSSH is 10.6 on 8.0 and 10.3 on 7.9, so [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) is the default in both, and the 8.0 announcement lists "experimental ssh(1) support for composite post-quantum mldsa44-ed25519 signature scheme" in 10.6. There is no system-wide policy, so configuration is per program. There are no backports, since the OpenSSH version is the upstream version, and changes in -current after 8.0 are in no release (see [OpenSSH](/software/openssh/#open-work)). [The 7.8 announcement](https://cdn.openbsd.org/pub/OpenBSD/7.8/ANNOUNCEMENT) repeats "We expect to implement a new post-quantum signature scheme in the near future", recorded on [OpenSSH](/software/openssh/#vendor-commitments).

To get hybrid key exchange by default for both TLS and SSH you need OpenBSD 8.0; releases 7.1 to 7.9 have it for SSH only, and what the TLS default is on 7.9 is not documented.

## Releases

[The OpenBSD mirror](https://cdn.openbsd.org/pub/OpenBSD/) lists `7.7`, `7.8`, `7.9` and `8.0`, and 7.8, 7.9 and 8.0 are dated 2025-10-16, 2026-05-18 and 2026-10-16. Older rows cite the release page for each version. [OpenBSD's FAQ](https://www.openbsd.org/faq/faq5.html) says "Only the two most recent OpenBSD releases receive security and reliability fixes for the base system", so a release is end of life when the release after next ships; the month in each row is when that later release shipped. GnuTLS and NSS are not in the base system (ports not checked).

| Release | Status | LibreSSL | OpenSSH | Hybrid TLS key agreement | Hybrid SSH key exchange |
|---|---|---|---|---|---|
| OpenBSD 8.0 | {green}[supported](https://www.openbsd.org/faq/faq5.html) | [4.4.0](https://cdn.openbsd.org/pub/OpenBSD/8.0/ANNOUNCEMENT) | [10.6](https://cdn.openbsd.org/pub/OpenBSD/8.0/ANNOUNCEMENT) | {green}default | {green}default (mlkem768x25519-sha256) |
| OpenBSD 7.9 | {green}[supported](https://www.openbsd.org/faq/faq5.html) | [4.3.0](https://cdn.openbsd.org/pub/OpenBSD/7.9/ANNOUNCEMENT) | [10.3](https://cdn.openbsd.org/pub/OpenBSD/7.9/ANNOUNCEMENT) | {grey}not stated | {green}default (mlkem768x25519-sha256) |
| OpenBSD 7.8 | {red}[end of life since 2026-10](https://www.openbsd.org/faq/faq5.html) | [4.2.0](https://cdn.openbsd.org/pub/OpenBSD/7.8/ANNOUNCEMENT) | [10.2](https://cdn.openbsd.org/pub/OpenBSD/7.8/ANNOUNCEMENT) | {red}no | {green}default (mlkem768x25519-sha256) |
| OpenBSD 7.7 | {red}[end of life since 2026-05](https://www.openbsd.org/faq/faq5.html) | [4.1.0](https://cdn.openbsd.org/pub/OpenBSD/7.7/ANNOUNCEMENT) | [10.0](https://cdn.openbsd.org/pub/OpenBSD/7.7/ANNOUNCEMENT) | {red}no | {green}default (mlkem768x25519-sha256) |
| OpenBSD 7.6 | {red}[end of life since 2025-10](https://www.openbsd.org/faq/faq5.html) | [4.0.0](https://www.openbsd.org/76.html) | [9.9](https://www.openbsd.org/76.html) | {red}no | {green}default (sntrup761x25519-sha512) |
| OpenBSD 7.5 | {red}[end of life since 2025-04](https://www.openbsd.org/faq/faq5.html) | [3.9.0](https://www.openbsd.org/75.html) | [9.7](https://www.openbsd.org/75.html) | {red}no | {green}default (sntrup761x25519-sha512) |
| OpenBSD 7.4 | {red}[end of life since 2024-10](https://www.openbsd.org/faq/faq5.html) | [3.8.2](https://www.openbsd.org/74.html) | [9.5](https://www.openbsd.org/74.html) | {red}no | {green}default (sntrup761x25519-sha512) |
| OpenBSD 7.3 | {red}[end of life since 2024-04](https://www.openbsd.org/faq/faq5.html) | [3.7.2](https://www.openbsd.org/73.html) | [9.3](https://www.openbsd.org/73.html) | {red}no | {green}default (sntrup761x25519-sha512) |
| OpenBSD 7.2 | {red}[end of life since 2023-10](https://www.openbsd.org/faq/faq5.html) | [3.6.0](https://www.openbsd.org/72.html) | [9.1](https://www.openbsd.org/72.html) | {red}no | {green}default (sntrup761x25519-sha512) |
| OpenBSD 7.1 | {red}[end of life since 2023-04](https://www.openbsd.org/faq/faq5.html) | [3.5.2](https://www.openbsd.org/71.html) | [9.0](https://www.openbsd.org/71.html) | {red}no | {green}default (sntrup761x25519-sha512) |
| OpenBSD 7.0 | {red}[end of life since 2022-10](https://www.openbsd.org/faq/faq5.html) | [3.4.1](https://www.openbsd.org/70.html) | [8.8](https://www.openbsd.org/70.html) | {red}no | {orange}available, not default (sntrup761) |

## TLS history

- 7.8 ([LibreSSL 4.2.0](https://cdn.openbsd.org/pub/OpenBSD/7.8/ANNOUNCEMENT)): "Added a public API for ML-KEM. This is not yet documented in a manpage and may not be in its final form. This will be used to support X25519MLKEM768 in libssl."
- The announcements do not say what `libssl` clients send by default on 7.9; see [LibreSSL](/software/libressl/).
- SSH settings: `KexAlgorithms` in `ssh_config` and `sshd_config` ([OpenSSH](/software/openssh/#disabling-classical-algorithms)). [The 8.0 list](https://cdn.openbsd.org/pub/OpenBSD/8.0/ANNOUNCEMENT) includes the fix "Fixed ssh(1) ML-KEM/ECDH interop problem."

## Container base images

No OpenBSD container base image was looked up (not checked).
