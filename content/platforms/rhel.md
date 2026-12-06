---
title: Red Hat Enterprise Linux and derivatives
icon: redhat
description: Library versions, crypto-policies subpolicies and FIPS behaviour for post-quantum algorithms on RHEL, CentOS Stream, AlmaLinux and Rocky Linux.
vendor: Red Hat
website: https://www.redhat.com/
alternate_urls: /redhat, /red-hat, /almalinux, /rocky, /rocky-linux, /centos
---

[Red Hat Enterprise Linux](https://www.redhat.com/) (RHEL) is the commercial Linux distribution from Red Hat. CentOS Stream, AlmaLinux and Rocky Linux are derivatives that follow it, and all of them set cryptographic algorithms system-wide through `crypto-policies`.

On [RHEL 10.1 and later](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_1_new_features_and_enhancements_security), the `LEGACY`, `DEFAULT`, `FUTURE` and `FIPS` policies enable hybrid ML-KEM key agreement and pure [ML-DSA](/ml-dsa/) signatures by default, and the `NO-PQ` subpolicy turns them off. On [RHEL 9.7 and later](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.7_release_notes/new-features) the `PQ` subpolicy enables the same algorithms, which are available but need configuration. RHEL 10.0 had them as a [Technology Preview](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_technology_preview_features_security) behind `TEST-PQ` in the `crypto-policies-pq-preview` package. OpenSSL is rebased to 3.5 in RHEL 10.1 and 9.7, while RHEL 8 is on [OpenSSL 1.1.1k](https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/) and is classical. The policy, not the library version, sets the groups, so upstream thresholds do not apply. OpenSSH on RHEL 10 and 9.8 is 9.9p1 with Red Hat additions: `mlkem768nistp256-sha256` and `mlkem1024nistp384-sha384` [from RHEL 10.2](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_2_new_features_and_enhancements_security), also in FIPS mode, and [on 9.8](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.8_release_notes/new-features) `mlkem768x25519-sha256` is enabled by the `PQ` subpolicy. No dated Red Hat commitment was found. [AlmaLinux 10.3 and 9.9](https://repo.almalinux.org/almalinux/10.3/BaseOS/x86_64/os/Packages/), [Rocky Linux 10](https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/Packages/o/) and CentOS Stream 10 show OpenSSL 3.5.9, OpenSSH 9.9p1, GnuTLS 3.8.10 and NSS 3.124.0.

To get hybrid key exchange by default you need RHEL 10.1 or later; RHEL 9.7 and later have it after `update-crypto-policies --set DEFAULT:PQ`, and RHEL 8 and 7 have no hybrid key exchange.

{: .guidance }
> On [RHEL 9.7 and later](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.7_release_notes/new-features) run `update-crypto-policies --set DEFAULT:PQ` to enable the algorithms; on [RHEL 10.1 and later](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_1_new_features_and_enhancements_security) run `update-crypto-policies --set DEFAULT:NO-PQ` to turn them off.

## Releases

GA dates are from [Red Hat's release table](https://access.redhat.com/articles/3078). Cells cite Red Hat release notes where they state a version; otherwise the AlmaLinux or Rocky Linux repository built from the same release (rebuilds by other organisations, not Red Hat package pages). The RHEL 7.9 row cites the CentOS 7.9 updates repository. AlmaLinux, Rocky Linux and CentOS follow the same major versions; [CentOS 7 reached end of life on 2024-06-30](https://www.centos.org/centos-linux/) and [CentOS Linux 8 on 2021-12-31](https://www.centos.org/centos-linux-eol/).

| Release | Status | OpenSSL | OpenSSH | Hybrid TLS key agreement | Hybrid SSH key exchange | GnuTLS | NSS |
|---|---|---|---|---|---|---|---|
| RHEL 10.3 (2026-11-10) | {green}[supported](https://access.redhat.com/support/policy/updates/errata) | [3.5.9](https://repo.almalinux.org/almalinux/10.3/BaseOS/x86_64/os/Packages/) | [9.9p1](https://repo.almalinux.org/almalinux/10.3/BaseOS/x86_64/os/Packages/) | {green}default | {green}default (hybrid ML-KEM, set by crypto-policies) | [3.8.10](https://repo.almalinux.org/almalinux/10.3/BaseOS/x86_64/os/Packages/) | [3.124.0](https://repo.almalinux.org/almalinux/10.3/BaseOS/x86_64/os/Packages/) |
| RHEL 10.1 (2025-11-11) | {orange}[superseded by a later minor release](https://access.redhat.com/support/policy/updates/errata) | [3.5](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_1_new_features_and_enhancements_security) | not stated | {green}default | {green}default (hybrid ML-KEM, set by crypto-policies) | 3.8.10 | 3.112 |
| RHEL 10.0 (2025-05-20) | {orange}[superseded by a later minor release](https://access.redhat.com/support/policy/updates/errata) | not stated | [9.9](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_new_features_and_enhancements_security) | {orange}[available, needs configuration](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_technology_preview_features_security) (`TEST-PQ`) | {orange}available, needs configuration (`TEST-PQ`) | 3.8.9 | 3.112 |
| RHEL 9.9 (2026-11-10) | {green}[supported](https://access.redhat.com/support/policy/updates/errata) | [3.5.9](https://repo.almalinux.org/almalinux/9.9/BaseOS/x86_64/os/Packages/) | 9.9p1 | {orange}available, needs configuration (`PQ` subpolicy) | {orange}available, needs configuration (`PQ` subpolicy) | 3.8.10 | 3.124.0 |
| RHEL 9.8 (2026-05-19) | {orange}[superseded by a later minor release](https://access.redhat.com/support/policy/updates/errata) | [3.5 (since 9.7)](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.7_release_notes/new-features) | [9.9](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.8_release_notes/new-features) | {orange}available, needs configuration (`PQ` subpolicy) | {orange}available, needs configuration (`PQ` subpolicy) | 3.8.10 | not stated |
| RHEL 9.7 (2025-11-11) | {orange}[superseded by a later minor release](https://access.redhat.com/support/policy/updates/errata) | [3.5](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.7_release_notes/new-features) | [8.7, per the 9.8 notes](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.8_release_notes/new-features) | {orange}available, needs configuration (`PQ` subpolicy) | {grey}not documented | not stated | 3.112 |
| RHEL 8.10 | {green}[supported](https://access.redhat.com/support/policy/updates/errata) | [1.1.1k](https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/) | 8.0p1 | {red}no | {red}no | 3.6.16 | 3.124.0 |
| RHEL 7.9 | {orange}[ELS only since 2024-06-30](https://access.redhat.com/support/policy/updates/errata) | [1.0.2k](https://vault.centos.org/7.9.2009/updates/x86_64/Packages/) | [7.4p1](https://vault.centos.org/7.9.2009/updates/x86_64/Packages/) | {red}no | {red}no | [3.3.29](https://vault.centos.org/7.9.2009/updates/x86_64/Packages/) | [3.90.0](https://vault.centos.org/7.9.2009/updates/x86_64/Packages/) |

RHEL 10.2 (2026-05-19) is not a row: [its release notes](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_2_new_features_and_enhancements_security) give no version for these libraries. [CentOS Stream 10](https://mirror.stream.centos.org/10-stream/BaseOS/x86_64/os/Packages/) carries OpenSSL 3.5.9, OpenSSH 9.9p1, GnuTLS 3.8.10 and NSS 3.124.0. The RHEL 8.10 row cites the AlmaLinux 8 repository only.

## What Red Hat states

- TLS, [RHEL 10.1 and later](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_1_new_features_and_enhancements_security): "Hybrid Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM) and pure Module-Lattice-Based Digital Signature Standard (ML-DSA) post-quantum cryptographic algorithms are enabled in LEGACY, DEFAULT, and FUTURE cryptographic policies with the highest priorities."
- TLS, [RHEL 9.7 and later](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.7_release_notes/new-features): after `update-crypto-policies --set DEFAULT:PQ` the same algorithms are enabled "with the highest priorities"; the notes do not say what `DEFAULT` does without the subpolicy.
- SSH, [RHEL 9.8](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.8_release_notes/new-features): crypto-policies "adds support for the ML-KEM ... key exchange mlkem768x25519-sha256 algorithm for OpenSSH ... when you use the PQ system-wide cryptographic policy".
- SSH, [RHEL 10.2](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_2_new_features_and_enhancements_security): OpenSSH adds `mlkem768nistp256-sha256` and `mlkem1024nistp384-sha384`.
- SSH, [RHEL 10.3](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_3_new_features_and_enhancements_security): in FIPS mode these two "key exchange algorithms are available ... SSH clients now prefer these algorithms during key exchange".
- NSS, from RHEL 10.1: "The mlkem768x25519, secp256r1mlkem768, and secp384r1mlkem1024 hybrid ML-KEM groups are enabled for NSS TLS negotiations" in all policies.
- GnuTLS: ML-DSA is "enabled for GnuTLS TLS connections by default" from RHEL 10.1.

## System-wide policy

| Subpolicy | Release | Effect |
|---|---|---|
| `TEST-PQ` | 10.0 | {orange}Enables post-quantum algorithms as a Technology Preview; needs [`crypto-policies-pq-preview`](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_technology_preview_features_security). |
| `NO-PQ` | [10.1](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_1_new_features_and_enhancements_security) | "simplifies turning off the PQC algorithms". |
| `TEST-PQ` | [10.1 and later](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_1_new_features_and_enhancements_security) | "no longer enables PQC algorithms as a Technology Preview, but you can use it to enable pure ML-KEM in OpenSSL". |
| `PQ` | [9.7 and later](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.7_release_notes/new-features) | {green}Enables hybrid ML-KEM and pure ML-DSA in LEGACY, DEFAULT, FUTURE and FIPS. |

- Subpolicies are applied to a base policy with a colon, e.g. `update-crypto-policies --set DEFAULT:TEST-PQ`; the [9.7](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.7_release_notes/new-features) and [10.0 notes](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_technology_preview_features_security) show the syntax, and on 10.1 and later `NO-PQ` [follows the same syntax](https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/blob/607cae9101e6b6fe119c1d3d254e32192c642d33/update-crypto-policies.8.txt). The 10.0 notes tell the administrator to reboot after switching.
- FIPS: the `FIPS` policy enables hybrid ML-KEM and pure ML-DSA [from RHEL 10.1](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_1_new_features_and_enhancements_security); with 10.1 and 9.7, "OpenSSL is able to fetch the Elliptic Curve Diffie-Hellman (ECDH) part of the new hybrid post-quantum groups from the FIPS provider"; since 10.2 it enables the NIST-curve ML-KEM hybrids for OpenSSH, used "if the other peer also supports and prefers them".
- Classical algorithms: no documented subpolicy removes classical groups while keeping hybrid ones. OpenSSL group selection "prioritizes post-quantum groups over classical ones. The behavior of earlier releases can be achieved only by disabling all PQ groups."

## Backports and differences from upstream

- [RHEL 10.2](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_2_new_features_and_enhancements_security) adds `mlkem768nistp256-sha256` and `mlkem1024nistp384-sha384` to OpenSSH 9.9p1; upstream has them under other version numbers.
- `liboqs` and `oqsprovider` shipped in RHEL 10.0 as a [Technology Preview](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_technology_preview_features_security); [the 10.1 notes](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_1_new_features_and_enhancements_security) say "In RHEL 10.0, the oqsprovider library used a pre-standard format for the ML-KEM and ML-DSA private keys", so keys must be converted after the rebase to OpenSSL 3.5.
- [NSS in RHEL 10.0](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_new_features_and_enhancements_security) had experimental `X25519Kyber768Draft00`; "It will be removed in a future release."
- RPM: `pqrpm` and the multisig DNF plugin verify post-quantum signatures on RPM packages [from RHEL 9.7](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.7_release_notes/new-features) (package signing, not TLS or SSH).
- [GnuTLS gained ML-DSA signatures in RHEL 10.1](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_1_new_features_and_enhancements_security), and ML-KEM hybrid key exchange plus ML-DSA in [RHEL 9.8](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/9.8_release_notes/new-features) behind the `PQ` subpolicy.

## Vendor commitments

- No dated commitment in the release notes fetched. [The 10.0 notes](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_technology_preview_features_security) called all post-quantum algorithms in RHEL 10 a Technology Preview; [the 10.1 notes](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_1_new_features_and_enhancements_security) enabled them by default.

## Container base images

- Universal Base Image tags from the [Red Hat catalog](https://catalog.redhat.com/api/containers/v1/repositories/registry/registry.access.redhat.com/repository/ubi10/ubi/images): `ubi10` has `10.3` and `latest`; `ubi9` has `9.9` and `latest`; `ubi8` has `8.10` and `latest`.
- [AlmaLinux official image tags](https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/almalinux): `10`, `10.3`, `latest` for 10; `9`, `9.9` for 9; `8`, `8.10` for 8; also `10-kitten`.
- [Rocky Linux official image tags](https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/rockylinux): `10`, `10.3`, `latest`; `9`, `9.9`; `8`, `8.10`.
