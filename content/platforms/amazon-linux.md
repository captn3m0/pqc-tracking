---
title: Amazon Linux
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions Amazon Linux 2023 and the 2027 preview ship.
vendor: Amazon Web Services
website: https://aws.amazon.com/linux/
---

[Amazon Linux](https://aws.amazon.com/linux/) is the Linux distribution from Amazon Web Services for use on its cloud. This page covers Amazon Linux 2023 and the 2027 preview.

Both ship OpenSSL 3.5.8, so [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default for TLS 1.3 by the upstream threshold.[^1][^3] Both ship OpenSSH 9.9p1, below 10.0, so the default SSH hybrid is `sntrup761x25519-sha512` and `mlkem768x25519-sha256` is available but needs configuration.[^2][^3] The 2023 user guide says "AL2023 includes OpenSSH 8.7" while the release notes list 9.9p1, and neither is dated.[^2] `crypto-policies` is installed (20260224 on 2023, 20260811 on 2027), but whether it ships `NO-PQ` or `TEST-PQ` is not documented (checked 2026-12-05).[^3][^4] No backports are documented, and AWS's post-quantum page covers AWS services, not Amazon Linux.[^8] Amazon Linux 2 reached end of support on 2026-06-30.[^7]

## Releases

Newest release in the AWS release notes that lists each package, checked 2026-12-05; 2023.12 releases are in the notes index.[^6]

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Amazon Linux 2027, preview 2027.0.20261204 | 3.5.8[^3] | 9.9p1[^3] | 3.8.10[^3] | 3.124.0[^3] |
| Amazon Linux 2023, 2023.12 | 3.5.8[^1] | 9.9p1[^2] | 3.8.10[^4] | 3.124.0[^5] |

- 2023.12 builds: `openssl-3.5.8-1.amzn2023.0.5` (2023.12.20261204)[^1], `openssh-9.9p1-16.amzn2023.0.1` (2023.12.20261102)[^2], `gnutls-3.8.10-4.amzn2023.0.3` (2023.12.20261117)[^4], `nss-3.124.0-1.amzn2023.0.3` (2023.12.20261109)[^5].
- 2027 builds: `openssl-3.5.8-5.amzn2027`, `openssh-9.9p1-34.amzn2027`, `gnutls-3.8.10-48.amzn2027`, `nss-3.124.0-7.amzn2027`.[^3]

## System-wide policy

- Subpolicies such as `NO-PQ` or `TEST-PQ` (see [Fedora](/platforms/fedora/)) and the AL2023 default policy are not documented in the pages checked (checked 2026-12-05).
- FIPS: the notes list `openssl-fips-provider-latest` for 2023 and 2027;[^1][^3] what its validated module supports was not checked.

## Container base images

The official Docker image `amazonlinux` lists these tags (checked 2026-12-05).[^9]

| Tag | Release |
|---|---|
| `2023`, `latest`, `2023.12.20261127.0` | Amazon Linux 2023 |
| `2027`, `2027.0.20261127.0` | Amazon Linux 2027 (preview in the AWS release notes) |
| `2`, `2.0.20261127.0` | Amazon Linux 2 (end of support 2026-06-30) |

## References

[^1]: Amazon Linux 2023 release notes, 2023.12.20261204, updated packages. https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261204.md (accessed 2026-12-05)
[^2]: Amazon Linux 2023 release notes, 2023.12.20261102, updated packages; user guide, "Security updates and features". https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261102.md and https://docs.aws.amazon.com/linux/al2023/ug/security-features.md (accessed 2026-12-05)
[^3]: Amazon Linux 2027 release notes, preview 2027.0.20261204, 2027.0.20261117, 2027.0.20261112. https://docs.aws.amazon.com/linux/al2027/release-notes/relnotes-2027.0.20261204.md (accessed 2026-12-05)
[^4]: Amazon Linux 2023 release notes, 2023.12 package list and 2023.12.20261117. https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.md (accessed 2026-12-05)
[^5]: Amazon Linux 2023 release notes, 2023.12.20261109. https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261109.md (accessed 2026-12-05)
[^6]: Amazon Linux 2023 release notes index, 2023.12 releases. https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.md (accessed 2026-12-05)
[^7]: Amazon Linux 2 FAQs, "Amazon Linux 2 reached its end of support on 2026-06-30." https://aws.amazon.com/amazon-linux-2/faqs/ (accessed 2026-12-05)
[^8]: AWS, Post-quantum cryptography. https://aws.amazon.com/security/post-quantum-cryptography/ (accessed 2026-12-05)
[^9]: Docker official images, `library/amazonlinux`, commit 4487920. https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/amazonlinux (accessed 2026-12-05)
