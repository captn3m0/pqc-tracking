---
title: Amazon Linux
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions Amazon Linux 2023 and the 2027 preview ship.
vendor: Amazon Web Services
website: https://aws.amazon.com/linux/
reviewed: 2026-12-05
---

Amazon Linux is the operating system AWS provides for EC2 and for container images. For AWS services themselves see [AWS](/aws/). This page covers the operating system packages.

## Summary

- Amazon Linux 2023 ships OpenSSL 3.5.8, so [X25519MLKEM768](/algorithms/x25519mlkem768/) is **default** for TLS 1.3 by the upstream threshold, derived from [OpenSSL](/software/openssl/). [1]
- Amazon Linux 2023 ships OpenSSH 9.9p1, which has `mlkem768x25519-sha256` available by default but `sntrup761x25519-sha512` as the default hybrid, per [OpenSSH](/software/openssh/). [2]
- The 2023 user guide says "AL2023 includes OpenSSH 8.7"; the release notes list 9.9p1. The two disagree and neither is dated. [2]
- Amazon Linux 2027 is a preview and carries the same OpenSSL series and OpenSSH version as 2023. [3]
- Amazon Linux 2 reached end of support on 2026-06-30. [7]
- No Amazon Linux statement on post-quantum cryptography was found (checked 2026-12-05). [8]

## Releases

Package versions in the AWS release notes for the newest release that lists each package, checked 2026-12-05. The 2023.12 releases are listed in the release notes index. [6]

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Amazon Linux 2027, preview 2027.0.20261204 | 3.5.8 [3] | 9.9p1 [3] | 3.8.10 [3] | 3.124.0 [3] |
| Amazon Linux 2023, 2023.12 | 3.5.8 [1] | 9.9p1 [2] | 3.8.10 [4] | 3.124.0 [5] |

Build suffixes: `openssl-3.5.8-1.amzn2023.0.5` in 2023.12.20261204 [1], `openssh-9.9p1-16.amzn2023.0.1` in 2023.12.20261102 [2], `gnutls-3.8.10-4.amzn2023.0.3` in 2023.12.20261117 [4], `nss-3.124.0-1.amzn2023.0.3` in 2023.12.20261109 [5]. For 2027: `openssl-3.5.8-5.amzn2027`, `openssh-9.9p1-34.amzn2027`, `gnutls-3.8.10-48.amzn2027`, `nss-3.124.0-7.amzn2027`. [3]

## What that means for hybrid key agreement

Derived from the thresholds on the [OpenSSL](/software/openssl/) and [OpenSSH](/software/openssh/) pages. It is not an Amazon statement.

- TLS 1.3: OpenSSL 3.5.0 or later has X25519MLKEM768 first in its default group list. Both 2023 and 2027 are above the threshold.
- SSH: OpenSSH 10.0 is the first version where `mlkem768x25519-sha256` is the default. 9.9p1 is below it, so `sntrup761x25519-sha512` is the default hybrid. A crypto-policies package is installed (see below), and whether it changes the SSH list was not checked.

## System-wide policy

The 2023.12 package list includes `crypto-policies` 20260224, and the 2027 notes list `crypto-policies` 20260811. [3] [4] Which subpolicies, such as `NO-PQ` or `TEST-PQ` (see [Fedora](/platforms/fedora/)), those builds ship, and what the AL2023 default policy sets, is not documented in the pages checked (checked 2026-12-05).

FIPS: the notes list the package `openssl-fips-provider-latest` for 2023 and 2027. [1] [3] What that package's validated module supports was not checked.

## Backports and differences from upstream

None documented in the sources checked (checked 2026-12-05).

## Vendor commitments

- Nothing published for the operating system. AWS's post-quantum cryptography page describes migration of AWS services and does not mention Amazon Linux (checked 2026-12-05). [8]

## Container base images

The official Docker image `amazonlinux` lists these tags (checked 2026-12-05). [9]

| Tag | Release |
|---|---|
| `2023`, `latest`, `2023.12.20261127.0` | Amazon Linux 2023 |
| `2027`, `2027.0.20261127.0` | Amazon Linux 2027 (preview in the AWS release notes) |
| `2`, `2.0.20261127.0` | Amazon Linux 2 (end of support 2026-06-30) |

## References

1. Amazon Linux 2023 release notes, 2023.12.20261204, updated packages. https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261204.md (accessed 2026-12-05)
2. Amazon Linux 2023 release notes, 2023.12.20261102, updated packages; user guide, "Security updates and features". https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261102.md and https://docs.aws.amazon.com/linux/al2023/ug/security-features.md (accessed 2026-12-05)
3. Amazon Linux 2027 release notes, preview 2027.0.20261204, 2027.0.20261117, 2027.0.20261112. https://docs.aws.amazon.com/linux/al2027/release-notes/relnotes-2027.0.20261204.md (accessed 2026-12-05)
4. Amazon Linux 2023 release notes, 2023.12 package list and 2023.12.20261117. https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.md (accessed 2026-12-05)
5. Amazon Linux 2023 release notes, 2023.12.20261109. https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261109.md (accessed 2026-12-05)
6. Amazon Linux 2023 release notes index, 2023.12 releases. https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.md (accessed 2026-12-05)
7. Amazon Linux 2 FAQs, "Amazon Linux 2 reached its end of support on 2026-06-30." https://aws.amazon.com/amazon-linux-2/faqs/ (accessed 2026-12-05)
8. AWS, Post-quantum cryptography. https://aws.amazon.com/security/post-quantum-cryptography/ (accessed 2026-12-05)
9. Docker official images, `library/amazonlinux`, commit 4487920. https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/amazonlinux (accessed 2026-12-05)
