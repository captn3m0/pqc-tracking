---
title: Wolfi and Chainguard images
description: Package versions in the rolling Wolfi distribution, Chainguard's published OpenSSL algorithm tables, and FIPS image variants.
vendor: Chainguard
website: https://wolfi.dev/
reviewed: 2026-12-05
---

Wolfi is Chainguard's container-focused distribution. It has no numbered releases: its package index is rolling, and Chainguard Containers are built from it. Chainguard publishes tables of which TLS algorithms its OpenSSL builds negotiate by default.

## Summary

- Wolfi's `openssl` package is 3.6.5 and a separate `openssl-4.0` package is 4.0.4, so [X25519MLKEM768](/algorithms/x25519mlkem768/) is **default** for TLS 1.3 on both, derived from [OpenSSL](/software/openssl/). [1]
- Chainguard states X25519MLKEM768 is "First" (most preferred) in its OpenSSL 3.6 and 4.0 defaults, with `x25519` marked "Preshare", the group whose key share is sent in the first ClientHello. [2] [3]
- Chainguard lists the pure groups `MLKEM512` and `MLKEM768` as "Available" (needs configuration) and pure `MLKEM1024` as "Default" in OpenSSL 3.6 and 4.0. [2] [3]
- The Chainguard FIPS provider for OpenSSL 3.4 has no post-quantum groups or signatures listed. The FIPS provider 3.6, listed beside OpenSSL 4.0, has hybrid and pure ML-KEM groups and ML-DSA. [2] [3]
- OpenSSH in Wolfi is 10.6_p2. [1]
- No Chainguard roadmap or commitment about post-quantum cryptography was found (checked 2026-12-05). [6]

## Releases

Wolfi has no releases; the table gives the package index as fetched on 2026-12-05. The newest `openssl-4.0` build in the index was built on 2026-12-04 (UTC). [1]

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Wolfi, rolling | 3.6.5-r7 (`openssl`); 4.0.4-r0 (`openssl-4.0`) [1] | 10.6_p2-r0 [1] | 3.8.14-r2 [1] | 3.135-r0 [1] |

Wolfi's `openssl-3.6` meta package selects the 3.6 stream. [1]

## What that means for hybrid key agreement

Derived from the [OpenSSL](/software/openssl/) and [OpenSSH](/software/openssh/) pages:

- TLS 1.3: OpenSSL 3.6.5 and 4.0.4 are above the 3.5.0 threshold.
- SSH: OpenSSH 10.6_p2 is above the 10.0 threshold for `mlkem768x25519-sha256` and the 10.6 threshold for `ssh-mldsa44-ed25519`.

Chainguard documents the TLS behaviour directly. Its pages define "Default" as "negotiated by default under the shipped Chainguard OS crypto policy" and "First" as "the most preferred group". [2] [3] They list, for the non-FIPS build:

| Algorithm | Job | OpenSSL 3.6 | OpenSSL 4.0 |
|---|---|---|---|
| `X25519MLKEM768` | hybrid key agreement | First | First |
| `SecP256r1MLKEM768`, `SecP384r1MLKEM1024` | hybrid key agreement | Default | Default |
| `MLKEM1024` | pure key agreement | Default | Default |
| `MLKEM512`, `MLKEM768` | pure key agreement | Available | Available |
| `mldsa44`, `mldsa65`, `mldsa87` | signature | Default | Default |
| `x25519` | classical key agreement | Preshare | Preshare |

[2] [3]

## System-wide policy

Chainguard OS ships a crypto policy. The pages refer to "the shipped policy, which sets the minimum protocol version to TLS 1.2", and say most listed algorithms need "manual overrides, configuration, and reduction of default security level of 2". [2] The location and syntax of the policy file are not stated on those pages (checked 2026-12-05).

FIPS mode and FIPS images: Chainguard offers "700+ FIPS image variants" using "NIST-validated cryptographic modules including the OpenSSL FIPS provider and Bouncy Castle FIPS for Java". FIPS images are not in the free tier. [4] The comparison of FIPS provider versions:

| Algorithm | FIPS provider 3.4 (with OpenSSL 3.6) | FIPS provider 3.6 (with OpenSSL 4.0) |
|---|---|---|
| `X25519MLKEM768`, `SecP256r1MLKEM768`, `SecP384r1MLKEM1024` | not listed | Default |
| `MLKEM1024` | not listed | First |
| `mldsa44`, `mldsa65`, `mldsa87` | not listed | Default |

[2] [3]

Classical groups: the tables mark `secp256r1`, `secp384r1`, `secp521r1` and `x448` Default and `x25519` as the key-share group in the non-FIPS builds. The pages do not describe a setting that removes them (checked 2026-12-05). [2] [3] See [OpenSSL](/software/openssl/#disabling-classical-algorithms) for the library setting.

## Backports and differences from upstream

- Chainguard removed Brainpool curves from its default OpenSSL 4.0 configuration on 2026-10-07 after "a report about Palo Alto Networks firewalls blocking connections advertising Brainpool groups". [3]

## Vendor commitments

- Nothing published about post-quantum cryptography. A search of the Chainguard documentation index for "quantum", "PQC" and "ML-KEM" found only the two OpenSSL configuration pages above (checked 2026-12-05). [6]

## Container base images

- Chainguard's Wolfi overview names the base image `cgr.dev/chainguard/wolfi-base`. [5] No tag maps to a Wolfi release, because Wolfi has none. The overview's sample shows `VERSION_ID="20230201"`, an example from its own page and not a current tag. [5]
- Which images carry OpenSSL 3.6 or 4.0 is not stated on the pages checked.

## References

1. Wolfi package index, x86_64. https://packages.wolfi.dev/os/x86_64/APKINDEX.tar.gz (accessed 2026-12-05)
2. Chainguard documentation, "OpenSSL 3.6 Configuration", last modified 2026-09-28. https://www.chainguard.dev/docs/chainguard/chainguard-os/openssl-3.6.md (accessed 2026-12-05)
3. Chainguard documentation, "OpenSSL 4.0 Configuration", last modified 2026-09-28, with changelog entry 2026-10-07. https://www.chainguard.dev/docs/chainguard/chainguard-os/openssl-4.0.md (accessed 2026-12-05)
4. Chainguard documentation, "Chainguard FIPS containers". https://edu.chainguard.dev/chainguard/fips/fips-images/ (accessed 2026-12-05)
5. Chainguard documentation, "Wolfi overview". https://www.chainguard.dev/docs/open-source/wolfi/overview.md (accessed 2026-12-05)
6. Chainguard documentation index, searched for "quantum", "pqc" and "ml-kem". https://edu.chainguard.dev/llms.txt (accessed 2026-12-05)
