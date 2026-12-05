---
title: openSUSE
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions openSUSE Tumbleweed and Leap ship, and what that means for hybrid key agreement.
vendor: openSUSE Project
website: https://www.opensuse.org/
reviewed: 2026-12-05
---

openSUSE has a rolling distribution, Tumbleweed, and the point release Leap. Package names differ from other platforms: OpenSSL is `openssl-3` and `libopenssl3`, GnuTLS is `libgnutls30`, NSS is `mozilla-nss`.

## Summary

- Tumbleweed, Leap 16.0 and Leap 16.1 ship OpenSSL 3.5, so [X25519MLKEM768](/algorithms/x25519mlkem768/) is **default** for TLS 1.3 by the upstream threshold, derived from [OpenSSL](/software/openssl/). [1] [2] [3]
- Leap 15.6 ships OpenSSL 3.1.4, which is **classical** for TLS key agreement. [4]
- OpenSSH is 10.6p2 on Tumbleweed, 10.3p1 on Leap 16.1, 10.0p2 on Leap 16.0 and 9.6p1 on Leap 15.6. [1] [2] [3] [4]
- The Leap 16.0 and 16.1 release notes mention neither post-quantum cryptography nor system-wide crypto policies (checked 2026-12-05). [5] [6]
- openSUSE's distribution versions carry SUSE build numbers; whether SUSE patches change OpenSSL defaults was not checked.

## Releases

Versions are the newest `x86_64` rpm in each repository listing on download.opensuse.org, checked 2026-12-05. The package names are `openssl-3`, `openssh`, `libgnutls30` and `mozilla-nss`.

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Tumbleweed (rolling) | 3.5.3 [1] | 10.6p2 [1] | 3.8.13 [1] | 3.133 [1] |
| Leap 16.1 | 3.5.0 [2] | 10.3p1 [2] | 3.8.10 [2] | 3.125.1 [2] |
| Leap 16.0 | 3.5.0 [3] | 10.0p2 [3] | 3.8.10 [3] | 3.125.1 [3] |
| Leap 15.6 | 3.1.4 [4] | 9.6p1 [4] | 3.8.3 [4] | 3.90.2 [4] |

The Leap rows come from the `distribution/leap/<version>/repo/oss` directories. The Leap 15.6 listing also contains `libopenssl1_1` 1.1.1w; the update repository was not parsed, so newer 15.6 builds may exist. [4] The paths `update/leap/16.0/oss/x86_64/` and `update/leap/16.1/oss/x86_64/` returned 404, so no separate Leap 16 update listing was read. The Tumbleweed repository also lists `openssl-3-fips-provider`. [1] The support status of Leap 15.6 was not verified; the openSUSE lifetime page refused the request (checked 2026-12-05).

## What that means for hybrid key agreement

Derived from the thresholds on the [OpenSSL](/software/openssl/) and [OpenSSH](/software/openssh/) pages. It is not an openSUSE statement.

| Release | TLS 1.3: X25519MLKEM768 default (OpenSSL 3.5.0 or later) | SSH: hybrid key exchange default |
|---|---|---|
| Tumbleweed | yes, 3.5.3 | yes, `mlkem768x25519-sha256`; 10.6p2 also enables `ssh-mldsa44-ed25519` |
| Leap 16.1 | yes, 3.5.0 | yes, `mlkem768x25519-sha256` |
| Leap 16.0 | yes, 3.5.0 | yes, `mlkem768x25519-sha256` |
| Leap 15.6 | no, 3.1.4 | yes, `sntrup761x25519-sha512` (OpenSSH 9.0 or later) |

SUSE-patched builds can differ from the upstream version number.

## System-wide policy

No openSUSE crypto-policy mechanism for post-quantum algorithms is described in the Leap 16.0 and 16.1 release notes (checked 2026-12-05). [5] [6] Configuration is per library: `Groups` for OpenSSL ([OpenSSL](/software/openssl/#disabling-classical-algorithms)) and `KexAlgorithms` for OpenSSH ([OpenSSH](/software/openssh/#disabling-classical-algorithms)).

## Backports and differences from upstream

None documented in the sources checked (checked 2026-12-05).

## Vendor commitments

Nothing published in the release notes checked (checked 2026-12-05). [5] [6]

## Container base images

The registry registry.opensuse.org lists these tags (checked 2026-12-05). [7]

| Image and tag | Release |
|---|---|
| `opensuse/leap:16.1` | Leap 16.1 |
| `opensuse/leap:16`, `opensuse/leap:16.0` | Leap 16.0 or later 16 release; the tags were not mapped further |
| `opensuse/leap:15.6`, `opensuse/leap:15` | Leap 15.6 |
| `opensuse/leap:latest` | not mapped |
| `opensuse/tumbleweed:latest` | Tumbleweed |

These are not Docker official images. The mapping of `16`, `15` and `latest` to a release was not verified.

## References

1. openSUSE Tumbleweed repository, x86_64 package listing. https://download.opensuse.org/tumbleweed/repo/oss/x86_64/ (accessed 2026-12-05)
2. openSUSE Leap 16.1 repository, x86_64 package listing. https://download.opensuse.org/distribution/leap/16.1/repo/oss/x86_64/ (accessed 2026-12-05)
3. openSUSE Leap 16.0 repository, x86_64 package listing. https://download.opensuse.org/distribution/leap/16.0/repo/oss/x86_64/ (accessed 2026-12-05)
4. openSUSE Leap 15.6 repository, x86_64 package listing. https://download.opensuse.org/distribution/leap/15.6/repo/oss/x86_64/ (accessed 2026-12-05)
5. openSUSE Leap 16.0 release notes. https://doc.opensuse.org/release-notes/x86_64/openSUSE/Leap/16.0/release-notes-leap-160.txt (accessed 2026-12-05)
6. openSUSE Leap 16.1 release notes. https://doc.opensuse.org/release-notes/x86_64/openSUSE/Leap/16.1/release-notes-leap-161.txt (accessed 2026-12-05)
7. openSUSE container registry, tag lists. https://registry.opensuse.org/v2/opensuse/leap/tags/list and https://registry.opensuse.org/v2/opensuse/tumbleweed/tags/list (accessed 2026-12-05)
