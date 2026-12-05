---
title: openSUSE
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions openSUSE Tumbleweed and Leap ship, and what that means for hybrid key agreement.
vendor: openSUSE Project
website: https://www.opensuse.org/
---

[openSUSE](https://www.opensuse.org/) is a community Linux distribution with a rolling release, Tumbleweed, and the Leap releases, which are versioned. This page covers Tumbleweed and Leap 15.6, 16.0 and 16.1.

Tumbleweed, Leap 16.0 and Leap 16.1 ship OpenSSL 3.5, so [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default for TLS 1.3 by the upstream threshold. Leap 15.6 ships OpenSSL 3.1.4, which is classical for TLS key agreement.[^1][^2][^3][^4] OpenSSH is 10.6p2 on Tumbleweed (which also enables `ssh-mldsa44-ed25519`), 10.3p1 on Leap 16.1 and 10.0p2 on Leap 16.0, all with `mlkem768x25519-sha256` as the default. Leap 15.6 has 9.6p1 with `sntrup761x25519-sha512`.[^1][^2][^3][^4] The Leap 16.0 and 16.1 release notes mention neither post-quantum cryptography nor crypto policies (checked 2026-12-05).[^5][^6] No backports or vendor statements are published, and whether SUSE patches change OpenSSL defaults was not checked.

## Releases

Newest `x86_64` rpm in each repository listing on download.opensuse.org, checked 2026-12-05; packages `openssl-3`, `openssh`, `libgnutls30`, `mozilla-nss`.

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Tumbleweed (rolling) | 3.5.3[^1] | 10.6p2[^1] | 3.8.13[^1] | 3.133[^1] |
| Leap 16.1 | 3.5.0[^2] | 10.3p1[^2] | 3.8.10[^2] | 3.125.1[^2] |
| Leap 16.0 | 3.5.0[^3] | 10.0p2[^3] | 3.8.10[^3] | 3.125.1[^3] |
| Leap 15.6 | 3.1.4[^4] | 9.6p1[^4] | 3.8.3[^4] | 3.90.2[^4] |

- Leap rows come from `distribution/leap/<version>/repo/oss`; the 15.6 listing also has `libopenssl1_1` 1.1.1w. The update repositories were not parsed (`update/leap/16.0/oss/x86_64/` and `update/leap/16.1/oss/x86_64/` returned 404), so newer builds may exist.[^4]
- Tumbleweed also lists `openssl-3-fips-provider`.[^1]
- Leap 15.6 support status was not verified; the openSUSE lifetime page refused the request (checked 2026-12-05).

## System-wide policy

Configuration is per library: `Groups` for [OpenSSL](/software/openssl/#disabling-classical-algorithms), `KexAlgorithms` for [OpenSSH](/software/openssh/#disabling-classical-algorithms).[^5][^6]

## Container base images

The registry registry.opensuse.org lists these tags (checked 2026-12-05).[^7] They are not Docker official images.

| Image and tag | Release |
|---|---|
| `opensuse/leap:16.1` | Leap 16.1 |
| `opensuse/leap:16`, `opensuse/leap:16.0` | Leap 16.0 or later 16 release; the tags were not mapped further |
| `opensuse/leap:15.6`, `opensuse/leap:15` | Leap 15.6 |
| `opensuse/leap:latest` | not mapped |
| `opensuse/tumbleweed:latest` | Tumbleweed |

## References

[^1]: openSUSE Tumbleweed repository, x86_64 package listing. https://download.opensuse.org/tumbleweed/repo/oss/x86_64/ (accessed 2026-12-05)
[^2]: openSUSE Leap 16.1 repository, x86_64 package listing. https://download.opensuse.org/distribution/leap/16.1/repo/oss/x86_64/ (accessed 2026-12-05)
[^3]: openSUSE Leap 16.0 repository, x86_64 package listing. https://download.opensuse.org/distribution/leap/16.0/repo/oss/x86_64/ (accessed 2026-12-05)
[^4]: openSUSE Leap 15.6 repository, x86_64 package listing. https://download.opensuse.org/distribution/leap/15.6/repo/oss/x86_64/ (accessed 2026-12-05)
[^5]: openSUSE Leap 16.0 release notes. https://doc.opensuse.org/release-notes/x86_64/openSUSE/Leap/16.0/release-notes-leap-160.txt (accessed 2026-12-05)
[^6]: openSUSE Leap 16.1 release notes. https://doc.opensuse.org/release-notes/x86_64/openSUSE/Leap/16.1/release-notes-leap-161.txt (accessed 2026-12-05)
[^7]: openSUSE container registry, tag lists. https://registry.opensuse.org/v2/opensuse/leap/tags/list and https://registry.opensuse.org/v2/opensuse/tumbleweed/tags/list (accessed 2026-12-05)
