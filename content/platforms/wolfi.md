---
title: Wolfi and Chainguard images
description: Package versions in the rolling Wolfi distribution, Chainguard's published OpenSSL algorithm tables, and FIPS image variants.
vendor: Chainguard
website: https://wolfi.dev/
---

[Wolfi](https://wolfi.dev/) is the rolling Linux distribution that Chainguard builds its container images from. This page covers its package versions, Chainguard's published OpenSSL algorithm tables and the FIPS image variants.

Wolfi's `openssl` package is [3.6.5](https://packages.wolfi.dev/os/x86_64/APKINDEX.tar.gz) and a separate `openssl-4.0` package is 4.0.4, so [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default for TLS 1.3 on both. [Chainguard marks it "First"](https://www.chainguard.dev/docs/chainguard/chainguard-os/openssl-3.6.md) (most preferred) with `x25519` as "Preshare", the group whose key share is sent in the first ClientHello. OpenSSH is 10.6_p2, above the 10.0 threshold for `mlkem768x25519-sha256` and the 10.6 threshold for `ssh-mldsa44-ed25519`. Chainguard OS ships a crypto policy. The pages say most listed algorithms need "manual overrides, configuration, and reduction of default security level of 2", and do not state the policy file location or syntax. The [FIPS provider 3.4 for OpenSSL 3.6](https://www.chainguard.dev/docs/chainguard/chainguard-os/openssl-3.6.md) lists no post-quantum groups or signatures, while the [FIPS provider 3.6](https://www.chainguard.dev/docs/chainguard/chainguard-os/openssl-4.0.md), listed beside OpenSSL 4.0, has hybrid and pure ML-KEM groups and ML-DSA. [No Chainguard roadmap](https://edu.chainguard.dev/llms.txt), commitment or backport statement about post-quantum cryptography was found.

## Releases

Wolfi has no releases; this is the [rolling package index](https://packages.wolfi.dev/os/x86_64/APKINDEX.tar.gz) as fetched on 2026-12-05. The newest `openssl-4.0` build was built on 2026-12-04 (UTC).

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Wolfi, rolling | 3.6.5-r7 ([`openssl`](https://packages.wolfi.dev/os/x86_64/APKINDEX.tar.gz)); 4.0.4-r0 (`openssl-4.0`) | 10.6_p2-r0 | 3.8.14-r2 | 3.135-r0 |

Wolfi's `openssl-3.6` meta package selects the 3.6 stream.

## Chainguard OpenSSL tables

[Chainguard defines](https://www.chainguard.dev/docs/chainguard/chainguard-os/openssl-3.6.md) "Default" as "negotiated by default under the shipped Chainguard OS crypto policy" and "First" as "the most preferred group". Non-FIPS build:

| Algorithm | Job | OpenSSL 3.6 | OpenSSL 4.0 |
|---|---|---|---|
| `X25519MLKEM768` | hybrid key agreement | {green}First | {green}First |
| `SecP256r1MLKEM768`, `SecP384r1MLKEM1024` | hybrid key agreement | Default | Default |
| `MLKEM1024` | pure key agreement | Default | Default |
| `MLKEM512`, `MLKEM768` | pure key agreement | Available | Available |
| `mldsa44`, `mldsa65`, `mldsa87` | signature | Default | Default |
| `x25519` | classical key agreement | Preshare | Preshare |

## System-wide policy and FIPS

- [The shipped policy](https://www.chainguard.dev/docs/chainguard/chainguard-os/openssl-3.6.md) "sets the minimum protocol version to TLS 1.2".
- [Chainguard offers](https://edu.chainguard.dev/chainguard/fips/fips-images/) "700+ FIPS image variants" using "NIST-validated cryptographic modules including the OpenSSL FIPS provider and Bouncy Castle FIPS for Java"; FIPS images are not in the free tier.

| Algorithm | FIPS provider 3.4 (with OpenSSL 3.6) | FIPS provider 3.6 (with OpenSSL 4.0) |
|---|---|---|
| `X25519MLKEM768`, `SecP256r1MLKEM768`, `SecP384r1MLKEM1024` | not listed | Default |
| `MLKEM1024` | not listed | {green}First |
| `mldsa44`, `mldsa65`, `mldsa87` | not listed | Default |

- Classical groups: the [non-FIPS tables](https://www.chainguard.dev/docs/chainguard/chainguard-os/openssl-3.6.md) mark `secp256r1`, `secp384r1`, `secp521r1` and `x448` Default; no setting that removes them is described. See [OpenSSL](/software/openssl/#disabling-classical-algorithms).

## Backports and differences from upstream

- [Chainguard removed Brainpool curves](https://www.chainguard.dev/docs/chainguard/chainguard-os/openssl-4.0.md) from its default OpenSSL 4.0 configuration on 2026-10-07 after "a report about Palo Alto Networks firewalls blocking connections advertising Brainpool groups".
- A search of [the Chainguard documentation index](https://edu.chainguard.dev/llms.txt) for "quantum", "PQC" and "ML-KEM" found only the two OpenSSL configuration pages.

## Container base images

- [Chainguard's Wolfi overview](https://www.chainguard.dev/docs/open-source/wolfi/overview.md) names the base image `cgr.dev/chainguard/wolfi-base`; no tag maps to a Wolfi release, and the overview's `VERSION_ID="20230201"` is an example, not a current tag.
- Which images carry OpenSSL 3.6 or 4.0 is not stated on the pages checked.
