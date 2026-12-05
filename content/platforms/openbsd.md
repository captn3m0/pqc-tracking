---
title: OpenBSD
description: Which LibreSSL and OpenSSH versions each OpenBSD release ships, from OpenBSD's release announcements.
vendor: OpenBSD
website: https://www.openbsd.org/
reviewed: 2026-12-05
---

## Summary

- TLS: OpenBSD 8.0 ships LibreSSL 4.4.0, whose release notes say "Use X25519MLKEM768 as the preferred group for TLSv1.3 connections in libtls"; 7.9 ships LibreSSL 4.3.0, which added "Support for MLKEM768_X25519 keyshare in TLS".[^1][^2] The OpenSSL thresholds do not apply to [LibreSSL](/software/libressl/).
- SSH: 8.0 ships OpenSSH 10.6 and 7.9 ships 10.3, so [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) is **default** in both; the 8.0 announcement lists "experimental ssh(1) support for composite post-quantum mldsa44-ed25519 signature scheme" in 10.6.[^1][^2]
- System-wide policy: none found; configuration is per program (checked 2026-12-05).
- Backports: none; OpenSSH is developed in OpenBSD, so its version is the upstream version, and changes in -current after 8.0 are in no release (see [OpenSSH](/software/openssh/#open-work)).
- Vendor statements: none beyond what shipped; the 7.8 announcement repeats "We expect to implement a new post-quantum signature scheme in the near future", recorded on [OpenSSH](/software/openssh/#vendor-commitments).[^3]

## Releases

The OpenBSD mirror lists `7.8`, `7.9` and `8.0`, dated 2025-10-16, 2026-05-18 and 2026-10-16.[^4] OpenBSD's support-policy page was not reachable (checked 2026-12-05), so which are supported is not stated. GnuTLS and NSS are not in the base system (ports not checked).

| Release | LibreSSL | OpenSSH |
|---|---|---|
| OpenBSD 8.0 | 4.4.0[^1] | 10.6[^1] |
| OpenBSD 7.9 | 4.3.0[^2] | 10.3[^2] |
| OpenBSD 7.8 | 4.2.0[^3] | 10.2[^3] |

## TLS history

- 7.8 (LibreSSL 4.2.0): "Added a public API for ML-KEM. This is not yet documented in a manpage and may not be in its final form. This will be used to support X25519MLKEM768 in libssl."[^3]
- The announcements do not say what `libssl` clients send by default on 7.9; see [LibreSSL](/software/libressl/).
- SSH settings: `KexAlgorithms` in `ssh_config` and `sshd_config` ([OpenSSH](/software/openssh/#disabling-classical-algorithms)). The 8.0 list includes the fix "Fixed ssh(1) ML-KEM/ECDH interop problem."[^1]

## Container base images

No OpenBSD container base image was looked up (not checked).

## References

[^1]: OpenBSD 8.0 announcement, sections "LibreSSL version 4.4.0" and "OpenSSH 10.6". https://cdn.openbsd.org/pub/OpenBSD/8.0/ANNOUNCEMENT (accessed 2026-12-05)
[^2]: OpenBSD 7.9 announcement, sections "LibreSSL version 4.3.0" and "OpenSSH 10.3". https://cdn.openbsd.org/pub/OpenBSD/7.9/ANNOUNCEMENT (accessed 2026-12-05)
[^3]: OpenBSD 7.8 announcement, sections "LibreSSL version 4.2.0" and "OpenSSH 10.2". https://cdn.openbsd.org/pub/OpenBSD/7.8/ANNOUNCEMENT (accessed 2026-12-05)
[^4]: OpenBSD mirror directory index. https://cdn.openbsd.org/pub/OpenBSD/ (accessed 2026-12-05)
