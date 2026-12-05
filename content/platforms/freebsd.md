---
title: FreeBSD
description: Which OpenSSL and OpenSSH versions the FreeBSD base system ships in each supported release.
vendor: The FreeBSD Project
website: https://www.freebsd.org/
reviewed: 2026-12-05
---

FreeBSD ships [OpenSSL](/software/openssl/) and [OpenSSH](/software/openssh/) inside the base system, under `crypto/` in the source tree. GnuTLS and NSS are not looked up here because they would come from ports, not the base system (not checked).

## Summary

- FreeBSD 15.1 ships OpenSSL 3.5.9 in the base system, so [X25519MLKEM768](/algorithms/x25519mlkem768/) is **default** for TLS 1.3 by the upstream threshold, derived from [OpenSSL](/software/openssl/). [1]
- FreeBSD 14.5 and 14.4 ship OpenSSL 3.0.22 and are **classical** for TLS key agreement. [2] [3]
- All three supported releases ship OpenSSH 10.0p2 with a FreeBSD patch level of `FreeBSD-20250801`, and its default key exchange list starts with [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/). [1] [2] [3]
- No FreeBSD document about post-quantum policy was looked up beyond the release notes of 15.1, which mention only an OpenSSL update to 3.5.6 (checked 2026-12-05). [4]

## Releases

FreeBSD lists 15.1, 14.5 and 14.4 as supported, with end-of-life dates 2027-03-31, 2027-06-30 and 2026-12-31. 15.0 reached end of life on 2026-09-30. [5] Versions come from the security branch of each release on the FreeBSD source mirror, at the commits named in the references. They are branch heads on 2026-12-05 and can be newer than the release as first shipped.

| Release | OpenSSL | OpenSSH |
|---|---|---|
| FreeBSD 15.1 (2026-06-16) | 3.5.9 [1] | 10.0p2 [1] |
| FreeBSD 14.5 (2026-09-08) | 3.0.22 [2] | 10.0p2 [2] |
| FreeBSD 14.4 (2026-03-10) | 3.0.22 [3] | 10.0p2 [3] |

## What that means for hybrid key agreement

Derived from the thresholds on the [OpenSSL](/software/openssl/) and [OpenSSH](/software/openssh/) pages:

- TLS 1.3: only 15.1 has OpenSSL 3.5.0 or later.
- SSH: OpenSSH 10.0 or later makes `mlkem768x25519-sha256` the default key exchange. `myproposal.h` in the three security branches lists `mlkem768x25519-sha256` first in `KEX_SERVER_KEX`, followed by `sntrup761x25519-sha512`, `sntrup761x25519-sha512@openssh.com`, `curve25519-sha256`, `curve25519-sha256@libssh.org` and the three NIST ECDH curves. [1] [2] [3]
- OpenSSH 10.0p2 is below 10.6, so `ssh-mldsa44-ed25519` is not enabled.

## System-wide policy

No FreeBSD system-wide policy for selecting post-quantum algorithms was found (checked 2026-12-05). The shipped `sshd_config` states "Note that some of FreeBSD's defaults differ from OpenBSD's, and FreeBSD has a few additional options." [1] The FreeBSD `openssl.cnf` was not checked.

## Backports and differences from upstream

- OpenSSH is vendor-imported with a FreeBSD version addendum, `FreeBSD-20250801`. [1]
- The release notes for 15.1 list an erratum notice "Update OpenSSL to 3.0.20 and 3.5.6" and state "OpenSSL has been updated to version 3.5.6." [4]

## Vendor commitments

Nothing published (checked 2026-12-05). [4]

## Container base images

FreeBSD publishes OCI images by release at download.freebsd.org: directories `14.4-RELEASE`, `14.5-RELEASE`, `15.0-RELEASE` and `15.1-RELEASE` (checked 2026-12-05). [6] They are not Docker official images, and no Docker tag mapping was looked up.

## References

1. FreeBSD source mirror, branch `releng/15.1` at commit 3eb35a5: `crypto/openssl/VERSION.dat`, `crypto/openssh/version.h`, `crypto/openssh/myproposal.h`, `crypto/openssh/sshd_config`. https://github.com/freebsd/freebsd-src/tree/3eb35a58c777061124012cd868fda7e47771c022/crypto (accessed 2026-12-05)
2. FreeBSD source mirror, branch `releng/14.5` at commit 6883ae7: same files. https://github.com/freebsd/freebsd-src/tree/6883ae722e14b743f10db462bb09a58a26dc4743/crypto (accessed 2026-12-05)
3. FreeBSD source mirror, branch `releng/14.4` at commit e827cf5: same files. https://github.com/freebsd/freebsd-src/tree/e827cf55582ace2b80a5c8af8b4b1999497381bf/crypto (accessed 2026-12-05)
4. FreeBSD 15.1-RELEASE release notes. https://www.freebsd.org/releases/15.1R/relnotes/ (accessed 2026-12-05)
5. FreeBSD Release Information, supported releases and end-of-life dates. https://www.freebsd.org/releases/ (accessed 2026-12-05)
6. FreeBSD OCI image directory. https://download.freebsd.org/releases/OCI-IMAGES/ (accessed 2026-12-05)
