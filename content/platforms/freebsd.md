---
title: FreeBSD
description: Which OpenSSL and OpenSSH versions the FreeBSD base system ships in each supported release.
vendor: The FreeBSD Project
website: https://www.freebsd.org/
---

[FreeBSD](https://www.freebsd.org/) is a BSD operating system that ships OpenSSL and OpenSSH in its base system, so their versions follow the release rather than a package repository.

FreeBSD 15.1 ships [OpenSSL 3.5.9](https://github.com/freebsd/freebsd-src/tree/3eb35a58c777061124012cd868fda7e47771c022/crypto), so [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default for TLS 1.3 by the upstream threshold. [Releases 14.5 and 14.4](https://github.com/freebsd/freebsd-src/tree/6883ae722e14b743f10db462bb09a58a26dc4743/crypto) ship OpenSSL 3.0.22 and are classical for TLS key agreement. All three supported releases ship OpenSSH 10.0p2 (`FreeBSD-20250801`), whose default key exchange list starts with [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/). That is below 10.6, so `ssh-mldsa44-ed25519` is not enabled. No system-wide policy was found, though the FreeBSD `openssl.cnf` was not checked. [The 15.1 release notes](https://www.freebsd.org/releases/15.1R/relnotes/) mention only an erratum "Update OpenSSL to 3.0.20 and 3.5.6" and that "OpenSSL has been updated to version 3.5.6", and no vendor statement is published.

To get hybrid key exchange by default for both TLS and SSH you need FreeBSD 15.1; 15.0 has it too but is end of life, and 14.x, 13.5 and 12.4 have it for SSH only.

## Releases

Supported: 15.1, 14.5 and 14.4, with [end-of-life dates](https://www.freebsd.org/releases/) 2027-03-31, 2027-06-30 and 2026-12-31; 15.0, 14.3, 13.5 and 12.4 are end of life. Versions are from each security branch on the FreeBSD source mirror at the commits linked in each row, as branch heads on 2026-12-05 (can be newer than the release as first shipped). The 14.3, 13.5 and 12.4 rows are the final branch heads. GnuTLS and NSS come from ports and were not checked.

| Release | Status | OpenSSL | OpenSSH | Hybrid TLS key agreement | Hybrid SSH key exchange |
|---|---|---|---|---|---|
| FreeBSD 15.1 (2026-06-16) | {green}[supported until 2027-03-31](https://www.freebsd.org/releases/) | [3.5.9](https://github.com/freebsd/freebsd-src/tree/3eb35a58c777061124012cd868fda7e47771c022/crypto) | [10.0p2](https://github.com/freebsd/freebsd-src/tree/3eb35a58c777061124012cd868fda7e47771c022/crypto) | {green}default | {green}default (mlkem768x25519-sha256) |
| FreeBSD 15.0 (2025-12-02) | {red}[end of life since 2026-09-30](https://www.freebsd.org/releases/) | [3.5.6](https://github.com/freebsd/freebsd-src/tree/2b7df8c16dc77a6774a4d309477b1238fe725d93/crypto) | [10.0p2](https://github.com/freebsd/freebsd-src/tree/2b7df8c16dc77a6774a4d309477b1238fe725d93/crypto) | {green}default | {green}default (mlkem768x25519-sha256) |
| FreeBSD 14.5 (2026-09-08) | {green}[supported until 2027-06-30](https://www.freebsd.org/releases/) | [3.0.22](https://github.com/freebsd/freebsd-src/tree/6883ae722e14b743f10db462bb09a58a26dc4743/crypto) | [10.0p2](https://github.com/freebsd/freebsd-src/tree/6883ae722e14b743f10db462bb09a58a26dc4743/crypto) | {red}no | {green}default (mlkem768x25519-sha256) |
| FreeBSD 14.4 (2026-03-10) | {green}[supported until 2026-12-31](https://www.freebsd.org/releases/) | [3.0.22](https://github.com/freebsd/freebsd-src/tree/e827cf55582ace2b80a5c8af8b4b1999497381bf/crypto) | [10.0p2](https://github.com/freebsd/freebsd-src/tree/e827cf55582ace2b80a5c8af8b4b1999497381bf/crypto) | {red}no | {green}default (mlkem768x25519-sha256) |
| FreeBSD 14.3 (2025-06-10) | {red}[end of life since 2026-06-30](https://www.freebsd.org/releases/) | [3.0.20](https://github.com/freebsd/freebsd-src/tree/833d39bd2e38421a14ea489a956261a0fa993fbc/crypto) | [9.9p2](https://github.com/freebsd/freebsd-src/tree/833d39bd2e38421a14ea489a956261a0fa993fbc/crypto) | {red}no | {green}default (mlkem768x25519-sha256) |
| FreeBSD 13.5 (2025-03-11) | {red}[end of life since 2026-04-30](https://www.freebsd.org/releases/) | [1.1.1w](https://github.com/freebsd/freebsd-src/tree/2e6399fe39b3497c7d949b905025082232418793/crypto) | [9.9p2](https://github.com/freebsd/freebsd-src/tree/2e6399fe39b3497c7d949b905025082232418793/crypto) | {red}no | {green}default (mlkem768x25519-sha256) |
| FreeBSD 12.4 (2022-12-05) | {red}[end of life since 2023-12-31](https://www.freebsd.org/releases/) | [1.1.1q](https://github.com/freebsd/freebsd-src/tree/b5ad6b488d9e62d820fe90fdce4aee4f4d3d7162/crypto) | [9.1p1](https://github.com/freebsd/freebsd-src/tree/b5ad6b488d9e62d820fe90fdce4aee4f4d3d7162/crypto) | {red}no | {green}default (sntrup761x25519-sha512) |

## SSH details

- [`myproposal.h`](https://github.com/freebsd/freebsd-src/tree/3eb35a58c777061124012cd868fda7e47771c022/crypto) in the three security branches lists `mlkem768x25519-sha256` first in `KEX_SERVER_KEX`, then `sntrup761x25519-sha512`, `sntrup761x25519-sha512@openssh.com`, `curve25519-sha256`, `curve25519-sha256@libssh.org` and the three NIST ECDH curves.
- OpenSSH is vendor-imported with the version addendum `FreeBSD-20250801`; the shipped `sshd_config` notes that "some of FreeBSD's defaults differ from OpenBSD's".

## Container base images

FreeBSD publishes [OCI images](https://download.freebsd.org/releases/OCI-IMAGES/) by release at download.freebsd.org: directories `14.4-RELEASE`, `14.5-RELEASE`, `15.0-RELEASE` and `15.1-RELEASE`. They are not Docker official images; no Docker tag mapping was looked up.
