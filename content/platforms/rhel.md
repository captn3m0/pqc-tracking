---
title: Red Hat Enterprise Linux and derivatives
description: Library versions, crypto-policies subpolicies and FIPS behaviour for post-quantum algorithms on RHEL, CentOS Stream, AlmaLinux and Rocky Linux.
vendor: Red Hat
website: https://www.redhat.com/
reviewed: 2026-12-05
---

On RHEL the system-wide cryptographic policy, not only the library version, decides which post-quantum algorithms [OpenSSL](/software/openssl/), [OpenSSH](/software/openssh/), [GnuTLS](/software/gnutls/) and [NSS](/software/nss/) use. The upstream version thresholds are therefore a weaker guide here than on [Debian](/platforms/debian/) or [Ubuntu](/platforms/ubuntu/). RHEL's policy tooling comes from the same upstream project as [Fedora](/platforms/fedora/).

## Summary

- RHEL 10.1 and later: the predefined policies `LEGACY`, `DEFAULT`, `FUTURE` and `FIPS` enable hybrid ML-KEM key agreement and pure [ML-DSA](/algorithms/ml-dsa/) signatures. State: **default**. The `NO-PQ` subpolicy turns them off (**can be disabled**). [3]
- RHEL 9.7 and later: the `PQ` subpolicy enables the same algorithms. State: **available**, needs `update-crypto-policies --set DEFAULT:PQ`. [6]
- RHEL 10.0: post-quantum algorithms were a Technology Preview behind the `TEST-PQ` subpolicy in the `crypto-policies-pq-preview` package. [2]
- RHEL 10.1 and 9.7 rebase OpenSSL to 3.5. RHEL 8 is on OpenSSL 1.1.1k and is **classical**. [3] [6] [11]
- OpenSSH on RHEL 10 and 9.8 is version 9.9p1 with Red Hat additions: `mlkem768nistp256-sha256` and `mlkem1024nistp384-sha384` from RHEL 10.2, also in FIPS mode; on 9.8 `mlkem768x25519-sha256` is enabled by the `PQ` subpolicy. [4] [5] [8]
- AlmaLinux 10.3 and 9.9, Rocky Linux 10, and CentOS Stream 10 packages show OpenSSL 3.5.9, OpenSSH 9.9p1, GnuTLS 3.8.10 and NSS 3.124.0 (checked 2026-12-05). [9] [10] [12] [13]

## Releases

General availability dates are from Red Hat's release table. [7] Where Red Hat's release notes state a version, the cell cites them. Where they do not, the cell cites the AlmaLinux or Rocky Linux repository built from the same release. Those are rebuilds by other organisations, not Red Hat package pages.

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| RHEL 10.3 (2026-11-10) | 3.5.9 [9] [12] | 9.9p1 [9] [12] | 3.8.10 [9] [12] | 3.124.0 [9] [12] |
| RHEL 10.1 (2025-11-11) | 3.5 [3] | not stated | 3.8.10 [3] | 3.112 [3] |
| RHEL 10.0 (2025-05-20) | not stated | 9.9 [1] | 3.8.9 [1] | 3.112 [1] |
| RHEL 9.9 (2026-11-10) | 3.5.9 [10] | 9.9p1 [10] | 3.8.10 [10] | 3.124.0 [10] |
| RHEL 9.8 (2026-05-19) | 3.5 (since 9.7) [6] | 9.9 [8] | 3.8.10 [8] | not stated |
| RHEL 9.7 (2025-11-11) | 3.5 [6] | 8.7, per the 9.8 notes [8] | not stated | 3.112 [6] |
| RHEL 8.10 | 1.1.1k [11] | 8.0p1 [11] | 3.6.16 [11] | 3.124.0 [11] |

RHEL 10.2 (2026-05-19) is not a row: its release notes give no version for these four libraries. [4] CentOS Stream 10 carries OpenSSL 3.5.9, OpenSSH 9.9p1, GnuTLS 3.8.10 and NSS 3.124.0. [13] The RHEL 8.10 row cites the AlmaLinux 8 repository only.

## What that means for hybrid key agreement

Derived from the [OpenSSL](/software/openssl/) and [OpenSSH](/software/openssh/) pages, not from a Red Hat claim: OpenSSL 3.5 puts X25519MLKEM768 first in its built-in default group list, and OpenSSH 10.0 does the same for `mlkem768x25519-sha256`. The version strings on RHEL do not fit those thresholds. OpenSSH on RHEL 10 reports 9.9p1 although upstream 9.9 does not prefer the ML-KEM hybrid by default. On RHEL the groups come from crypto-policies, so use the policy statements below.

What Red Hat states:

- TLS, RHEL 10.1 and later: "Hybrid Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM) and pure Module-Lattice-Based Digital Signature Standard (ML-DSA) post-quantum cryptographic algorithms are enabled in LEGACY, DEFAULT, and FUTURE cryptographic policies with the highest priorities." [3]
- TLS, RHEL 9.7 and later: after `update-crypto-policies --set DEFAULT:PQ`, the same algorithms are enabled "with the highest priorities". The 9.7 notes do not say what the `DEFAULT` policy does without the subpolicy. [6]
- SSH, RHEL 9.8: crypto-policies "adds support for the ML-KEM ... key exchange mlkem768x25519-sha256 algorithm for OpenSSH ... when you use the PQ system-wide cryptographic policy". [8]
- SSH, RHEL 10.2: OpenSSH adds `mlkem768nistp256-sha256` and `mlkem1024nistp384-sha384`. [4]
- SSH, RHEL 10.3: in FIPS mode these two "key exchange algorithms are available ... SSH clients now prefer these algorithms during key exchange". [5]
- The mlkem768x25519 hybrid for NSS TLS negotiations is enabled in all policies from RHEL 10.1: "The mlkem768x25519, secp256r1mlkem768, and secp384r1mlkem1024 hybrid ML-KEM groups are enabled for NSS TLS negotiations." [3]
- GnuTLS: ML-DSA is "enabled for GnuTLS TLS connections by default" from RHEL 10.1. [3]

## System-wide policy

Policy names and subpolicies, from Red Hat's release notes:

| Subpolicy | Release | Effect |
|---|---|---|
| `TEST-PQ` | 10.0 | Enables post-quantum algorithms as a Technology Preview; needs `crypto-policies-pq-preview`. [2] |
| `NO-PQ` | 10.1 | "simplifies turning off the PQC algorithms". [3] |
| `TEST-PQ` | 10.1 and later | "no longer enables PQC algorithms as a Technology Preview, but you can use it to enable pure ML-KEM in OpenSSL". [3] |
| `PQ` | 9.7 and later | Enables hybrid ML-KEM and pure ML-DSA in LEGACY, DEFAULT, FUTURE and FIPS. [6] |

An administrator applies a subpolicy to a base policy with a colon, as the 9.7 and 10.0 notes show [2] [6]:

```
update-crypto-policies --set DEFAULT:PQ
update-crypto-policies --set DEFAULT:TEST-PQ
```

On RHEL 10.1 and later the same syntax with `NO-PQ` is the documented way to turn the algorithms off, following the subpolicy syntax of the upstream tool. [3] [14] The 10.0 notes tell the administrator to reboot after switching. [2]

FIPS mode:

- The `FIPS` policy enables hybrid ML-KEM and pure ML-DSA from RHEL 10.1. [3]
- With 10.1 and 9.7, "OpenSSL is able to fetch the Elliptic Curve Diffie-Hellman (ECDH) part of the new hybrid post-quantum groups from the FIPS provider". [3] [6]
- Since 10.2 the FIPS policy enables the NIST-curve ML-KEM hybrids for OpenSSH, used "if the other peer also supports and prefers them". [4]

Classical algorithms: the release notes document no subpolicy that removes classical groups while keeping hybrid ones (checked 2026-12-05). The OpenSSL group selection is described as one that "prioritizes post-quantum groups over classical ones. The behavior of earlier releases can be achieved only by disabling all PQ groups." [3]

## Backports and differences from upstream

- OpenSSH 9.9p1 gains `mlkem768nistp256-sha256` and `mlkem1024nistp384-sha384` in RHEL 10.2; upstream OpenSSH has them under other version numbers. [4]
- `liboqs` and `oqsprovider` shipped in RHEL 10.0 as a Technology Preview. [2] RHEL 10.1 notes: "In RHEL 10.0, the oqsprovider library used a pre-standard format for the ML-KEM and ML-DSA private keys", so keys must be converted after the rebase to OpenSSL 3.5. [3]
- NSS in RHEL 10.0 had experimental `X25519Kyber768Draft00`; the notes say "It will be removed in a future release." [1]
- RPM: `pqrpm` and the multisig DNF plugin verify post-quantum signatures on RPM packages from RHEL 9.7. This concerns package signing, not TLS or SSH. [6]
- GnuTLS gained ML-DSA signatures in RHEL 10.1, and ML-KEM hybrid key exchange plus ML-DSA in RHEL 9.8 behind the `PQ` subpolicy. [3] [8]

## Vendor commitments

- No dated Red Hat commitment with a target date was found in the release notes fetched (checked 2026-12-05). The 10.0 notes called all post-quantum algorithms in RHEL 10 a Technology Preview, and the 10.1 notes enabled them by default. [2] [3]

## Container base images

- Universal Base Image tags from the Red Hat catalog (checked 2026-12-05): `ubi10` has `10.3` and `latest`; `ubi9` has `9.9` and `latest`; `ubi8` has `8.10` and `latest`. [15]
- AlmaLinux official image tags: `10`, `10.3`, `latest` for 10; `9`, `9.9` for 9; `8`, `8.10` for 8; also `10-kitten`. [16]
- Rocky Linux official image tags: `10`, `10.3`, `latest`; `9`, `9.9`; `8`, `8.10`. [17]

## References

1. Red Hat Enterprise Linux 10.0 release notes, Security, new features. https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_new_features_and_enhancements_security (accessed 2026-12-05)
2. Red Hat Enterprise Linux 10.0 release notes, Security, Technology Preview. https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_technology_preview_features_security (accessed 2026-12-05)
3. Red Hat Enterprise Linux 10.1 release notes, Security, new features. https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_1_new_features_and_enhancements_security (accessed 2026-12-05)
4. Red Hat Enterprise Linux 10.2 release notes, Security, new features. https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_2_new_features_and_enhancements_security (accessed 2026-12-05)
5. Red Hat Enterprise Linux 10.3 release notes, Security, new features. https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_3_new_features_and_enhancements_security (accessed 2026-12-05)
6. Red Hat Enterprise Linux 9.7 release notes, new features. https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.7_release_notes/new-features (accessed 2026-12-05)
7. Red Hat Enterprise Linux Release Dates. https://access.redhat.com/articles/3078 (accessed 2026-12-05)
8. Red Hat Enterprise Linux 9.8 release notes, new features. https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.8_release_notes/new-features (accessed 2026-12-05)
9. AlmaLinux 10.3 repository, BaseOS and AppStream package listings. https://repo.almalinux.org/almalinux/10.3/BaseOS/x86_64/os/Packages/ and https://repo.almalinux.org/almalinux/10.3/AppStream/x86_64/os/Packages/ (accessed 2026-12-05)
10. AlmaLinux 9.9 repository, BaseOS and AppStream package listings. https://repo.almalinux.org/almalinux/9.9/BaseOS/x86_64/os/Packages/ and https://repo.almalinux.org/almalinux/9.9/AppStream/x86_64/os/Packages/ (accessed 2026-12-05)
11. AlmaLinux 8 repository, BaseOS and AppStream package listings. https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/ and https://repo.almalinux.org/almalinux/8/AppStream/x86_64/os/Packages/ (accessed 2026-12-05)
12. Rocky Linux 10 repository package listings. https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/Packages/o/ and https://dl.rockylinux.org/pub/rocky/10/AppStream/x86_64/os/Packages/n/ (accessed 2026-12-05)
13. CentOS Stream 10 BaseOS and AppStream package listings. https://mirror.stream.centos.org/10-stream/BaseOS/x86_64/os/Packages/ (accessed 2026-12-05)
14. update-crypto-policies(8), subpolicy syntax, fedora-crypto-policies at commit 607cae9. https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/blob/607cae9101e6b6fe119c1d3d254e32192c642d33/update-crypto-policies.8.txt (accessed 2026-12-05)
15. Red Hat Ecosystem Catalog API, `ubi10/ubi`, `ubi9/ubi`, `ubi8/ubi` image tags. https://catalog.redhat.com/api/containers/v1/repositories/registry/registry.access.redhat.com/repository/ubi10/ubi/images (accessed 2026-12-05)
16. Docker official images, `library/almalinux`, commit 4487920. https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/almalinux (accessed 2026-12-05)
17. Docker official images, `library/rockylinux`, commit 4487920. https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/rockylinux (accessed 2026-12-05)
