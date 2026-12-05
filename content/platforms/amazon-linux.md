---
title: Amazon Linux
description: Which OpenSSL, OpenSSH, GnuTLS and NSS versions Amazon Linux 2023 and the 2027 preview ship.
vendor: Amazon Web Services
website: https://aws.amazon.com/linux/
---

[Amazon Linux](https://aws.amazon.com/linux/) is the Linux distribution from Amazon Web Services for use on its cloud. This page covers Amazon Linux 2023 and the 2027 preview.

Both ship [OpenSSL 3.5.8](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261204.md), so [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default for TLS 1.3 by the upstream threshold. Both ship [OpenSSH 9.9p1](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261102.md), below 10.0, so the default SSH hybrid is `sntrup761x25519-sha512` and `mlkem768x25519-sha256` is available but needs configuration. The 2023 user guide says "AL2023 includes OpenSSH 8.7" while the release notes list 9.9p1, and neither is dated. `crypto-policies` is installed ([20260224 on 2023](https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.md), [20260811 on 2027](https://docs.aws.amazon.com/linux/al2027/release-notes/relnotes-2027.0.20261204.md)), but whether it ships `NO-PQ` or `TEST-PQ` is not documented. No backports are documented, and [AWS's post-quantum page](https://aws.amazon.com/security/post-quantum-cryptography/) covers AWS services, not Amazon Linux. Amazon Linux 2 reached [end of support](https://aws.amazon.com/amazon-linux-2/faqs/) on 2026-06-30.

## Releases

Newest release in the AWS release notes that lists each package; 2023.12 releases are in [the notes index](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.md).

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Amazon Linux 2027, preview 2027.0.20261204 | [3.5.8](https://docs.aws.amazon.com/linux/al2027/release-notes/relnotes-2027.0.20261204.md) | 9.9p1 | 3.8.10 | 3.124.0 |
| Amazon Linux 2023, 2023.12 | [3.5.8](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261204.md) | [9.9p1](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261102.md) | [3.8.10](https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.md) | [3.124.0](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261109.md) |

- 2023.12 builds: [`openssl-3.5.8-1.amzn2023.0.5`](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261204.md) (2023.12.20261204), [`openssh-9.9p1-16.amzn2023.0.1`](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261102.md) (2023.12.20261102), [`gnutls-3.8.10-4.amzn2023.0.3`](https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.md) (2023.12.20261117), [`nss-3.124.0-1.amzn2023.0.3`](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261109.md) (2023.12.20261109).
- [2027 builds](https://docs.aws.amazon.com/linux/al2027/release-notes/relnotes-2027.0.20261204.md): `openssl-3.5.8-5.amzn2027`, `openssh-9.9p1-34.amzn2027`, `gnutls-3.8.10-48.amzn2027`, `nss-3.124.0-7.amzn2027`.

## System-wide policy

- Subpolicies such as `NO-PQ` or `TEST-PQ` (see [Fedora](/platforms/fedora/)) and the AL2023 default policy are not documented in the pages checked.
- FIPS: the notes list [`openssl-fips-provider-latest`](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261204.md) for 2023 and 2027; what its validated module supports was not checked.

## Container base images

The [official Docker image](https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/amazonlinux) `amazonlinux` lists these tags.

| Tag | Release |
|---|---|
| `2023`, `latest`, `2023.12.20261127.0` | Amazon Linux 2023 |
| `2027`, `2027.0.20261127.0` | Amazon Linux 2027 (preview in the AWS release notes) |
| `2`, `2.0.20261127.0` | Amazon Linux 2 (end of support 2026-06-30) |
