---
title: FreeBSD
description: Which OpenSSL and OpenSSH versions the FreeBSD base system ships in each supported release.
vendor: The FreeBSD Project
website: https://www.freebsd.org/
---

[FreeBSD](https://www.freebsd.org/) is a BSD operating system that ships OpenSSL and OpenSSH in its base system, so their versions follow the release rather than a package repository.

FreeBSD 15.1 ships OpenSSL 3.5.9, so [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default for TLS 1.3 by the upstream threshold. Releases 14.5 and 14.4 ship OpenSSL 3.0.22 and are classical for TLS key agreement.[^1][^2][^3] All three supported releases ship OpenSSH 10.0p2 (`FreeBSD-20250801`), whose default key exchange list starts with [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/). That is below 10.6, so `ssh-mldsa44-ed25519` is not enabled.[^1][^2][^3] No system-wide policy was found, though the FreeBSD `openssl.cnf` was not checked. The 15.1 release notes mention only an erratum "Update OpenSSL to 3.0.20 and 3.5.6" and that "OpenSSL has been updated to version 3.5.6", and no vendor statement is published (checked 2026-12-05).[^4]

## Releases

Supported: 15.1, 14.5 and 14.4, with end-of-life dates 2027-03-31, 2027-06-30 and 2026-12-31; 15.0 reached end of life on 2026-09-30.[^5] Versions are from each security branch on the FreeBSD source mirror at the commits in the references, as branch heads on 2026-12-05 (can be newer than the release as first shipped). GnuTLS and NSS come from ports and were not checked.

| Release | OpenSSL | OpenSSH |
|---|---|---|
| FreeBSD 15.1 (2026-06-16) | 3.5.9[^1] | 10.0p2[^1] |
| FreeBSD 14.5 (2026-09-08) | 3.0.22[^2] | 10.0p2[^2] |
| FreeBSD 14.4 (2026-03-10) | 3.0.22[^3] | 10.0p2[^3] |

## SSH details

- `myproposal.h` in the three security branches lists `mlkem768x25519-sha256` first in `KEX_SERVER_KEX`, then `sntrup761x25519-sha512`, `sntrup761x25519-sha512@openssh.com`, `curve25519-sha256`, `curve25519-sha256@libssh.org` and the three NIST ECDH curves.[^1][^2][^3]
- OpenSSH is vendor-imported with the version addendum `FreeBSD-20250801`; the shipped `sshd_config` notes that "some of FreeBSD's defaults differ from OpenBSD's".[^1]

## Container base images

FreeBSD publishes OCI images by release at download.freebsd.org: directories `14.4-RELEASE`, `14.5-RELEASE`, `15.0-RELEASE` and `15.1-RELEASE` (checked 2026-12-05).[^6] They are not Docker official images; no Docker tag mapping was looked up.

## References

[^1]: FreeBSD source mirror, branch `releng/15.1` at commit 3eb35a5: `crypto/openssl/VERSION.dat`, `crypto/openssh/version.h`, `crypto/openssh/myproposal.h`, `crypto/openssh/sshd_config`. https://github.com/freebsd/freebsd-src/tree/3eb35a58c777061124012cd868fda7e47771c022/crypto (accessed 2026-12-05)
[^2]: FreeBSD source mirror, branch `releng/14.5` at commit 6883ae7: same files. https://github.com/freebsd/freebsd-src/tree/6883ae722e14b743f10db462bb09a58a26dc4743/crypto (accessed 2026-12-05)
[^3]: FreeBSD source mirror, branch `releng/14.4` at commit e827cf5: same files. https://github.com/freebsd/freebsd-src/tree/e827cf55582ace2b80a5c8af8b4b1999497381bf/crypto (accessed 2026-12-05)
[^4]: FreeBSD 15.1-RELEASE release notes. https://www.freebsd.org/releases/15.1R/relnotes/ (accessed 2026-12-05)
[^5]: FreeBSD Release Information, supported releases and end-of-life dates. https://www.freebsd.org/releases/ (accessed 2026-12-05)
[^6]: FreeBSD OCI image directory. https://download.freebsd.org/releases/OCI-IMAGES/ (accessed 2026-12-05)
