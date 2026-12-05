---
title: Fedora
description: Library versions and crypto-policies behaviour for post-quantum algorithms on Fedora Linux.
vendor: Fedora Project
website: https://fedoraproject.org/
---

[Fedora](https://fedoraproject.org/) is a community Linux distribution sponsored by Red Hat, and the upstream for RHEL. It sets cryptographic algorithms system-wide through `crypto-policies`.

Fedora 44 ships OpenSSL 3.5.9 and Fedora 45 ships OpenSSL 4.0.3, both at or above the 3.5.0 threshold for [X25519MLKEM768](/algorithms/x25519mlkem768/) as the OpenSSL default. [OpenSSH is 10.2p1 on 44 and 10.6p1 on 45](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F45&status=stable), which enables `ssh-mldsa44-ed25519`, and `mlkem768x25519-sha256` is the default on both. The [`DEFAULT` and `FUTURE` policies](https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/tree/607cae9101e6b6fe119c1d3d254e32192c642d33/policies) list the hybrid groups `MLKEM768-X25519`, `P256-MLKEM768`, `P384-MLKEM1024` and `MLKEM1024-X448` before the classical groups, and [ML-DSA](/algorithms/ml-dsa/) signatures before ECDSA, EdDSA and RSA. The subpolicy `NO-PQ` removes the ML-KEM groups, the ML-DSA, SPHINCS and FALCON signatures, and the `SNTRUP` and `KEM-ECDH` key exchange, and the [`CNSA-1.0` policy](https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/blob/607cae9101e6b6fe119c1d3d254e32192c642d33/crypto-policies.7.txt) has "no hybrid PQC". No Fedora-specific backport is documented. [A Change proposal](https://fedoraproject.org/wiki/Changes/Post-Quantum_Cryptography_OpenPGP_Signatures) to sign release artifacts with ML-DSA-87+Ed448 targets Fedora Linux 48 and was a proposal on 2026-11-30.

To get hybrid key exchange by default for both TLS and SSH you need Fedora 44 or later, the supported releases; Fedora 43 has it too but reached end of life on 2026-12-02, and Fedora 42 and earlier have it for SSH only.

{: .guidance }
> To disable the post-quantum algorithms system-wide, run [`update-crypto-policies --set DEFAULT:NO-PQ`](https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/blob/607cae9101e6b6fe119c1d3d254e32192c642d33/update-crypto-policies.8.txt).

## Releases

Newest stable build per release in Fedora's update system Bodhi. [Fedora 44 and 45 are listed as current](https://bodhi.fedoraproject.org/releases/F45); the end-of-life dates are the EOL auto-closure dates in the Fedora release schedules linked from each row.

| Release | Status | OpenSSL | OpenSSH | Hybrid TLS key agreement | Hybrid SSH key exchange | GnuTLS | NSS |
|---|---|---|---|---|---|---|---|
| Rawhide (Fedora 46) | {plain}development | [4.0.3](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F45&status=stable) | 10.6p2 | {green}default | {green}default (mlkem768x25519-sha256) | 3.8.14 | 3.134.0 |
| Fedora 45 | {green}[supported](https://docs.fedoraproject.org/en-US/releases/) | [4.0.3](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F45&status=stable) | [10.6p1](https://bodhi.fedoraproject.org/updates/?packages=openssh&releases=F45&status=stable) | {green}default | {green}default (mlkem768x25519-sha256) | [3.8.13](https://bodhi.fedoraproject.org/updates/?packages=gnutls&releases=F45&status=stable) | [3.134.0](https://bodhi.fedoraproject.org/updates/?packages=nss&releases=F45&status=stable) |
| Fedora 44 | {green}[supported](https://docs.fedoraproject.org/en-US/releases/) | [3.5.9](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F44&status=stable) | [10.2p1](https://bodhi.fedoraproject.org/updates/?packages=openssh&releases=F44&status=stable) | {green}default | {green}default (mlkem768x25519-sha256) | [3.8.13](https://bodhi.fedoraproject.org/updates/?packages=gnutls&releases=F44&status=stable) | [3.134.0](https://bodhi.fedoraproject.org/updates/?packages=nss&releases=F44&status=stable) |
| Fedora 43 | {red}[end of life since 2026-12-02](https://fedorapeople.org/groups/schedule/f-45/f-45-key-tasks.html) | [3.5.9](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F43&status=stable) | [10.0p1](https://bodhi.fedoraproject.org/updates/?packages=openssh&releases=F43&status=stable) | {green}default | {green}default (mlkem768x25519-sha256) | [3.8.13](https://bodhi.fedoraproject.org/updates/?packages=gnutls&releases=F43&status=stable) | [3.134.0](https://bodhi.fedoraproject.org/updates/?packages=nss&releases=F43&status=stable) |
| Fedora 42 | {red}[end of life since 2026-05-27](https://fedorapeople.org/groups/schedule/f-44/f-44-key-tasks.html) | [3.2.6](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F42&status=stable) | [9.9p1](https://bodhi.fedoraproject.org/updates/?packages=openssh&releases=F42&status=stable) | {red}no | {green}default (sntrup761x25519-sha512) | [3.8.11](https://bodhi.fedoraproject.org/updates/?packages=gnutls&releases=F42&status=stable) | [3.123.1](https://bodhi.fedoraproject.org/updates/?packages=nss&releases=F42&status=stable) |
| Fedora 41 | {red}[end of life since 2025-12-15](https://fedorapeople.org/groups/schedule/f-43/f-43-key-tasks.html) | [3.2.6](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F41&status=stable) | [9.9p1](https://bodhi.fedoraproject.org/updates/?packages=openssh&releases=F41&status=stable) | {red}no | {green}default (sntrup761x25519-sha512) | [3.8.10](https://bodhi.fedoraproject.org/updates/?packages=gnutls&releases=F41&status=stable) | [3.117.0](https://bodhi.fedoraproject.org/updates/?packages=nss&releases=F41&status=stable) |
| Fedora 40 | {red}[end of life since 2025-05-13](https://fedorapeople.org/groups/schedule/f-42/f-42-key-tasks.html) | [3.2.4](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F40&status=stable) | [9.6p1](https://bodhi.fedoraproject.org/updates/?packages=openssh&releases=F40&status=stable) | {red}no | {green}default (sntrup761x25519-sha512) | [3.8.9](https://bodhi.fedoraproject.org/updates/?packages=gnutls&releases=F40&status=stable) | [3.110.0](https://bodhi.fedoraproject.org/updates/?packages=nss&releases=F40&status=stable) |

[GnuTLS 3.8.14 for Fedora 44](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F45&status=stable) was in testing, not stable, on 2026-12-05.

## System-wide policy

[Predefined policies](https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/blob/607cae9101e6b6fe119c1d3d254e32192c642d33/crypto-policies.7.txt): `DEFAULT`, `LEGACY`, `FUTURE`, `FIPS`, `CNSA-1.0`; policy files also include `BSI`, `EMPTY` and `NEXT`. The `FIPS` policy is applied when the kernel boots with `fips=1`.

Post-quantum content at the development head, [commit 607cae9](https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/tree/607cae9101e6b6fe119c1d3d254e32192c642d33/policies) of 2026-12-04:

| Policy | Post-quantum content |
|---|---|
| `DEFAULT` | {green}`group` lists `MLKEM768-X25519 P256-MLKEM768 P384-MLKEM1024 MLKEM1024-X448` before `X25519 SECP256R1 X448 SECP521R1 SECP384R1`; `sign` lists `MLDSA44 MLDSA65 MLDSA87` first |
| `FUTURE` | {green}the same hybrid groups and `MLDSA` entries, with 3072-bit minimums |
| `FIPS` | {green}the hybrid groups; for `openssl` `group@openssl = +P256-MLKEM768` "deprioritize X25519-MLKEM768"; for OpenSSH `group@openssh = -MLKEM768-X25519` |
| [`CNSA-1.0`](https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/blob/607cae9101e6b6fe119c1d3d254e32192c642d33/crypto-policies.7.txt) | {red}"Curves: P-384 only (no Bernstein curves, no hybrid PQC)"; the page calls CNSA 2.0 with post-quantum algorithms "the recommended successor" |

- `DEFAULT` carries the same group and signature lines at crypto-policies 20251128 for Fedora 44 ([commit 19878fe](https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/tree/19878fea4c5f62208655e32269842bce55c819b2/policies)) and 20260713 for Fedora 45 ([commit c42da77](https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/tree/c42da772d5fcedc55aee8f2a3348e7d718551910/policies)); both have `NO-PQ` and `TEST-PQ`.
- `NO-PQ`: "A subpolicy that's meant to disable everything TEST-PQ enables." It sets `group = -*MLKEM*`, `sign = -*SPHINCS* -*FALCON* -*MLDSA* -*SLHDSA*` and `key_exchange = -SNTRUP -KEM-ECDH`; the comment adds "May disappear with the next update."
- `TEST-PQ`: "An experimental subpolicy enabling all the currently available post-quantum and hybrid algorithms. Not for production use." It adds pure `MLKEM512`, `MLKEM768` and `MLKEM1024`, further hybrids, and composite signatures such as `MLDSA44-ED25519`.
- Subpolicies are appended to a base policy, as in `update-crypto-policies --set DEFAULT:TEST-PQ`; [the man page's own example](https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/blob/607cae9101e6b6fe119c1d3d254e32192c642d33/update-crypto-policies.8.txt) is `DEFAULT:NO-SHA1:GOST`. The `NO-PQ` and `TEST-PQ` lines were not run here.
- No subpolicy in the repository removes classical groups while keeping hybrid ones.
- OpenSSL: "order of group values is only respected within PQ and classic group 'classes', and all PQ groups are automatically sorted higher than classic ones"; key shares are sent "for the one highest priority PQ group and the one highest priority classic group". NSS: the order of `group` values "is ignored and built-in order is used instead".

## Vendor commitments

- Proposed, not approved: Change "[Post-Quantum Cryptography OpenPGP Signatures](https://fedoraproject.org/wiki/Changes/Post-Quantum_Cryptography_OpenPGP_Signatures)", owner Jeremy Cline, targeted release Fedora Linux 48, last updated 2026-11-30, FESCo issue #3723. It would switch the OpenPGP key for release artifacts "from RSA-4096 to the quantum-resistant ML-DSA-87+Ed448 hybrid key algorithm", with an RSA 4096 fallback key; it "will only be implemented if approved by the Fedora Engineering Steering Committee".
- Fedora tracks upstream rebases: [the Fedora 44 OpenSSL update note](https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F44&status=stable) reads "Rebase to OpenSSL 3.5.9".

## Container base images

The [official Docker image](https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/fedora) `fedora` lists these tags.

| Tag | Release |
|---|---|
| `43` | Fedora 43 (archived) |
| `44` | Fedora 44 |
| `45`, `latest` | Fedora 45 |
| `46`, `rawhide` | Rawhide |
