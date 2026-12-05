---
title: Fedora
description: Library versions and crypto-policies behaviour for post-quantum algorithms on Fedora Linux.
vendor: Fedora Project
website: https://fedoraproject.org/
reviewed: 2026-12-05
---

Fedora is the upstream of the policy tooling that RHEL ships. The `fedora-crypto-policies` project defines the policy names and subpolicies, and Fedora applies them to [OpenSSL](/software/openssl/), [OpenSSH](/software/openssh/), [GnuTLS](/software/gnutls/) and [NSS](/software/nss/). See [RHEL](/platforms/rhel/) for Red Hat's own release notes.

## Summary

- Fedora 44 ships OpenSSL 3.5.9 and Fedora 45 ships OpenSSL 4.0.3. Both are at or above the 3.5.0 threshold for [X25519MLKEM768](/algorithms/x25519mlkem768/) as the OpenSSL default (derived from [OpenSSL](/software/openssl/)). [1]
- The `DEFAULT` and `FUTURE` policies list the hybrid groups `MLKEM768-X25519`, `P256-MLKEM768`, `P384-MLKEM1024` and `MLKEM1024-X448` before the classical groups, and list [ML-DSA](/algorithms/ml-dsa/) signatures before ECDSA, EdDSA and RSA. State: **default**. [2] [3]
- The subpolicy `NO-PQ` removes the ML-KEM groups, the ML-DSA, SPHINCS and FALCON signatures, and the `SNTRUP` and `KEM-ECDH` key exchange. State: **can be disabled**. [2] [3]
- Fedora 45 ships OpenSSH 10.6p1, which enables `ssh-mldsa44-ed25519`; Fedora 44 ships 10.2p1. [1]
- The `CNSA-1.0` policy has "no hybrid PQC". [4]
- A Fedora Change proposal to sign release artifacts with ML-DSA-87+Ed448 targets Fedora Linux 48 and was a proposal on 2026-11-30. [8]

## Releases

Newest stable build per release in Fedora's update system Bodhi, checked 2026-12-05. Fedora 44 and 45 are listed as current, Fedora 43 as archived. [5]

| Release | OpenSSL | OpenSSH | GnuTLS | NSS |
|---|---|---|---|---|
| Fedora 45 | 4.0.3 [1] | 10.6p1 [1] | 3.8.13 [1] | 3.134.0 [1] |
| Fedora 44 | 3.5.9 [1] | 10.2p1 [1] | 3.8.13 [1] | 3.134.0 [1] |
| Rawhide (Fedora 46) | 4.0.3 [1] | 10.6p2 [1] | 3.8.14 [1] | 3.134.0 [1] |

GnuTLS 3.8.14 for Fedora 44 was in testing, not stable, on 2026-12-05. [1]

## What that means for hybrid key agreement

Derived from the [OpenSSL](/software/openssl/) and [OpenSSH](/software/openssh/) pages:

- TLS 1.3: OpenSSL 3.5 or later makes X25519MLKEM768 first in the built-in default list. Fedora 44 (3.5.9) and 45 (4.0.3) are above that threshold.
- SSH: OpenSSH 10.0 or later makes `mlkem768x25519-sha256` the default key exchange. Fedora 44 (10.2p1) and 45 (10.6p1) are above that threshold.

Fedora's crypto-policies also set the groups for OpenSSL. The man page says: "OpenSSL: order of group values is only respected within PQ and classic group 'classes', and all PQ groups are automatically sorted higher than classic ones." Key shares are sent "for the one highest priority PQ group and the one highest priority classic group". For NSS the order of `group` values "is ignored and built-in order is used instead". [6]

## System-wide policy

The predefined policies are `DEFAULT`, `LEGACY`, `FUTURE`, `FIPS` and `CNSA-1.0`; policy files also include `BSI`, `EMPTY` and `NEXT`. [4] [6]

Contents at the development head, commit 607cae9 of 2026-12-04 [2]:

| Policy | Post-quantum content |
|---|---|
| `DEFAULT` | `group` lists `MLKEM768-X25519 P256-MLKEM768 P384-MLKEM1024 MLKEM1024-X448` before `X25519 SECP256R1 X448 SECP521R1 SECP384R1`; `sign` lists `MLDSA44 MLDSA65 MLDSA87` first |
| `FUTURE` | the same hybrid groups and `MLDSA` entries, with 3072-bit minimums |
| `FIPS` | the hybrid groups; for `openssl` `group@openssl = +P256-MLKEM768` "deprioritize X25519-MLKEM768"; for OpenSSH `group@openssh = -MLKEM768-X25519` |
| `CNSA-1.0` | "Curves: P-384 only (no Bernstein curves, no hybrid PQC)"; the page calls CNSA 2.0 with post-quantum algorithms "the recommended successor" [4] |

At the commits matching the release packages, `DEFAULT` carries the same group and signature lines: crypto-policies 20251128 for Fedora 44 (commit 19878fe) and 20260713 for Fedora 45 (commit c42da77). Both have the `NO-PQ` and `TEST-PQ` subpolicies. [3] [7]

Subpolicies:

- `NO-PQ`: "A subpolicy that's meant to disable everything TEST-PQ enables." It sets `group = -*MLKEM*`, `sign = -*SPHINCS* -*FALCON* -*MLDSA* -*SLHDSA*` and `key_exchange = -SNTRUP -KEM-ECDH`. The comment adds "May disappear with the next update." [2]
- `TEST-PQ`: "An experimental subpolicy enabling all the currently available post-quantum and hybrid algorithms. Not for production use." It adds pure `MLKEM512`, `MLKEM768` and `MLKEM1024`, further hybrids, and composite signatures such as `MLDSA44-ED25519`. [2]

An administrator switches policy by appending subpolicies to a base policy [9]:

```
update-crypto-policies --set DEFAULT:NO-PQ
update-crypto-policies --set DEFAULT:TEST-PQ
```

The man page's own example of the syntax is `update-crypto-policies --set DEFAULT:NO-SHA1:GOST`. [9] The `NO-PQ` and `TEST-PQ` lines apply that syntax; they were not run here.

Classical groups: no subpolicy in the repository removes classical groups while keeping hybrid ones (checked 2026-12-05). [2]

FIPS mode: the `FIPS` policy is applied when the kernel boots with `fips=1`. [6]

## Backports and differences from upstream

No Fedora-specific post-quantum backport is documented in the sources checked (checked 2026-12-05). Fedora tracks upstream rebases: the Fedora 44 OpenSSL update note reads "Rebase to OpenSSL 3.5.9". [10]

## Vendor commitments

- Proposed, not approved: Change "Post-Quantum Cryptography OpenPGP Signatures", owner Jeremy Cline, targeted release Fedora Linux 48, last updated 2026-11-30, FESCo issue #3723. It would switch the OpenPGP key used for release artifacts "from RSA-4096 to the quantum-resistant ML-DSA-87+Ed448 hybrid key algorithm", with an RSA 4096 key also generated as a fallback. The page says it "will only be implemented if approved by the Fedora Engineering Steering Committee". [8]

## Container base images

The official Docker image `fedora` lists these tags (checked 2026-12-05). [11]

| Tag | Release |
|---|---|
| `43` | Fedora 43 (archived) |
| `44` | Fedora 44 |
| `45`, `latest` | Fedora 45 |
| `46`, `rawhide` | Rawhide |

## References

1. Fedora Bodhi, newest stable updates for openssl, openssh, gnutls and nss on F44, F45 and F46. https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F45&status=stable (accessed 2026-12-05); other packages and releases with the same query parameters. The build names are `openssl-3.5.9-1.fc44`, `openssl-4.0.3-1.fc45`, `openssh-10.2p1-16.fc44`, `openssh-10.6p1-1.fc45`, `openssh-10.6p2-1.fc46`, `gnutls-3.8.13-1.fc44`, `gnutls-3.8.13-3.fc45`, `gnutls-3.8.14-1.fc46`, `nss-3.134.0-1.fc44`, `nss-3.134.0-1.fc45`, `nss-3.134.0-1.fc46`.
2. fedora-crypto-policies at commit 607cae9, `policies/DEFAULT.pol`, `FUTURE.pol`, `FIPS.pol`, `modules/NO-PQ.pmod`, `modules/TEST-PQ.pmod`. https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/tree/607cae9101e6b6fe119c1d3d254e32192c642d33/policies (accessed 2026-12-05)
3. fedora-crypto-policies at commit 19878fe (Fedora 44 build 20251128), `policies/`. https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/tree/19878fea4c5f62208655e32269842bce55c819b2/policies (accessed 2026-12-05)
4. fedora-crypto-policies at commit 607cae9, `crypto-policies.7.txt`, policy descriptions of FIPS and CNSA-1.0. https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/blob/607cae9101e6b6fe119c1d3d254e32192c642d33/crypto-policies.7.txt (accessed 2026-12-05)
5. Fedora Bodhi, release states: F44 and F45 current, F43 archived, F46 pending. https://bodhi.fedoraproject.org/releases/F45 (accessed 2026-12-05)
6. fedora-crypto-policies at commit 607cae9, `crypto-policies.7.txt`, sections on covered applications, FIPS and OpenSSL and NSS group handling. https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/blob/607cae9101e6b6fe119c1d3d254e32192c642d33/crypto-policies.7.txt (accessed 2026-12-05)
7. fedora-crypto-policies at commit c42da77 (Fedora 45 build 20260713), `policies/`. https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/tree/c42da772d5fcedc55aee8f2a3348e7d718551910/policies (accessed 2026-12-05)
8. Fedora Project Wiki, Changes/Post-Quantum Cryptography OpenPGP Signatures, last updated 2026-11-30. https://fedoraproject.org/wiki/Changes/Post-Quantum_Cryptography_OpenPGP_Signatures (accessed 2026-12-05)
9. fedora-crypto-policies at commit 607cae9, `update-crypto-policies.8.txt`. https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/blob/607cae9101e6b6fe119c1d3d254e32192c642d33/update-crypto-policies.8.txt (accessed 2026-12-05)
10. Fedora Bodhi, update notes for openssl on F44, "Rebase to OpenSSL 3.5.9". https://bodhi.fedoraproject.org/updates/?packages=openssl&releases=F44&status=stable (accessed 2026-12-05)
11. Docker official images, `library/fedora`, commit 4487920. https://github.com/docker-library/official-images/blob/4487920cec492d70ce10bf7e1a5cf8a6fd463014/library/fedora (accessed 2026-12-05)
