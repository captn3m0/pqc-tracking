---
title: Debian
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions each Debian release ships, and what that means for hybrid key agreement.
vendor: Debian
website: https://www.debian.org/
reviewed: 2026-12-05
---

## Summary

- Debian 13 (trixie) ships OpenSSL 3.5.10 and OpenSSH 10.0p1, the first Debian release where [X25519MLKEM768](/algorithms/x25519mlkem768/) is **default** for TLS 1.3 and [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) is **default** for SSH key exchange (upstream thresholds).[^1][^2]
- Debian 12 (bookworm) ships OpenSSL 3.0.22, **classical** for TLS key agreement, and OpenSSH 9.2p1, whose default hybrid is [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/).[^1][^2]
- System-wide policy: none found; the `apps/openssl.cnf` in trixie OpenSSL source 3.5.9 sets no `Groups` value (checked 2026-12-05).[^11][^12]
- Backports: OpenSSH 10.6p2, which enables [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/), is in trixie-backports, forky and unstable; no other Debian-specific post-quantum change is documented.[^2]
- Vendor statements: no Debian commitment or documentation about post-quantum cryptography was found (checked 2026-12-05).[^12]

## Releases

Versions as published by Debian, checked 2026-12-05. Debian lists trixie as stable[^9] and bookworm as oldstable.[^1]

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Debian 13 (trixie), stable | 3.5.10[^1][^5] | 10.0p1[^2][^6] | 3.8.9[^3][^7] | 3.110[^4][^8] |
| Debian 12 (bookworm), oldstable | 3.0.22[^1][^10] | 9.2p1[^2][^13] | 3.7.9[^3][^14] | 3.87.1[^4][^15] |
| Debian 14 (forky), testing, not yet a release | 3.6.5[^1] | 10.6p2[^2] | 3.8.14[^3] | 3.134[^4] |

## Backports and policy

- trixie-backports carries OpenSSH 10.6p2 (accepted 2026-12-03); bookworm-backports carries OpenSSH 10.0p1, which makes `mlkem768x25519-sha256` the default there.[^2] Other packages have no backport row in the tracker.[^1][^3][^4]
- The patch list of trixie OpenSSL source 3.5.9-1~deb13u1 has no patch about groups or ML-KEM (checked 2026-12-05).[^11] Debian's OpenSSH changelog was not checked.
- Each package reads its own configuration: `Groups` for [OpenSSL](/software/openssl/#disabling-classical-algorithms), `KexAlgorithms` for [OpenSSH](/software/openssh/#disabling-classical-algorithms).
- A search of the Debian wiki for "post-quantum" returned no results.[^12]

## Container base images

The official Docker image `debian` lists these tags (checked 2026-12-05); slim variants add `-slim` to the suite name.[^16]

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

## References

[^1]: Debian Package Tracker, openssl, versions panel. https://tracker.debian.org/pkg/openssl (accessed 2026-12-05)
[^2]: Debian Package Tracker, openssh, versions panel and news. https://tracker.debian.org/pkg/openssh (accessed 2026-12-05)
[^3]: Debian Package Tracker, gnutls28, versions panel. https://tracker.debian.org/pkg/gnutls28 (accessed 2026-12-05)
[^4]: Debian Package Tracker, nss, versions panel. https://tracker.debian.org/pkg/nss (accessed 2026-12-05)
[^5]: Debian package openssl in trixie, 3.5.10-1~deb13u1. https://packages.debian.org/trixie/openssl (accessed 2026-12-05)
[^6]: Debian package openssh-client in trixie, 1:10.0p1-7+deb13u4. https://packages.debian.org/trixie/openssh-client (accessed 2026-12-05)
[^7]: Debian package libgnutls30t64 in trixie, 3.8.9-3+deb13u4. https://packages.debian.org/trixie/libgnutls30t64 (accessed 2026-12-05)
[^8]: Debian package libnss3 in trixie, 2:3.110-1+deb13u5. https://packages.debian.org/trixie/libnss3 (accessed 2026-12-05)
[^9]: Debian Releases, "The current stable distribution of Debian is version 13, codenamed trixie". https://www.debian.org/releases/ (accessed 2026-12-05)
[^10]: Debian package openssl in bookworm, 3.0.22-1~deb12u2. https://packages.debian.org/bookworm/openssl (accessed 2026-12-05)
[^11]: Debian source openssl 3.5.9-1~deb13u1, `apps/openssl.cnf` and `debian/patches/series`. https://sources.debian.org/src/openssl/3.5.9-1~deb13u1/apps/openssl.cnf (accessed 2026-12-05)
[^12]: Debian Wiki full-text search for "post-quantum": no results. https://wiki.debian.org/FrontPage?action=fullsearch&value=post-quantum&titlesearch=Titles (accessed 2026-12-05)
[^13]: Debian package openssh-client in bookworm, 1:9.2p1-2+deb12u10. https://packages.debian.org/bookworm/openssh-client (accessed 2026-12-05)
[^14]: Debian package libgnutls30 in bookworm, 3.7.9-2+deb12u7. https://packages.debian.org/bookworm/libgnutls30 (accessed 2026-12-05)
[^15]: Debian package libnss3 in bookworm, 2:3.87.1-1+deb12u4. https://packages.debian.org/bookworm/libnss3 (accessed 2026-12-05)
[^16]: Docker official images, `library/debian`, commit 4487920. https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/debian (accessed 2026-12-05)
