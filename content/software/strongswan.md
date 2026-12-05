---
title: strongSwan
description: IPsec implementation with an IKEv2 daemon that supports ML-KEM through multiple key exchanges.
vendor: strongSwan
website: https://www.strongswan.org/
purl: pkg:generic/strongswan
---

[strongSwan](https://www.strongswan.org/) is an IPsec implementation. Its IKEv2 daemon supports ML-KEM through multiple key exchanges.

Since 6.0.0 (2024-12-03), hybrid [ML-KEM](/algorithms/ml-kem/) can be added as an extra key exchange after an initial classical one (RFC 9370), for example `x25519-ke1_mlkem768`. It needs configuration in the proposal. For [IKEv2](/protocols/ikev2/) "an initial classic key exchange is necessary", and a pure ML-KEM exchange is not documented. The initial classical exchange cannot be removed, but leaving out `keX_none` makes the additional rounds mandatory. [ML-DSA](/algorithms/ml-dsa/) signatures are in progress. They appear in `NEWS` for 6.2.0, which is not released, and the newest release is 6.1.0 (2026-09-07), with no ML-DSA entry.

{: .guidance }
> To require the ML-KEM round, list `ke1_mlkem768` or `ke1_mlkem1024` in every proposal and do not add `ke1_none`, for example `x25519-ke1_mlkem768`.

{: .blocked }
> ML-DSA and composite signatures wait on strongSwan 6.2.0, which has no release.

## Cryptographic operations

- **IKE_SA and CHILD_SA key exchange** (key agreement, `proposals` and `esp_proposals`): "up to seven additional key exchanges may be negotiated", [keyword prefix](https://docs.strongswan.org/docs/latest/config/proposals.html) `keX_`, X from 1 to 7. `x25519-ke1_mlkem768` "adds ML-KEM-768 as additional key exchange method after the initial key exchange with X25519" (hybrid with [X25519](/algorithms/x25519/)).
- Keywords `mlkem512`, `mlkem768`, `mlkem1024` come from the `ml` plugin. [6.0.0 notes](https://github.com/strongswan/strongswan/blob/e7573555010415c0e743dbaed72cf77a98d406b4/NEWS): ML-KEM via "the botan, wolfssl, openssl (only via AWS-LC) and the new ml plugins"; 6.0.2 adds "ML-KEM is supported via OpenSSL 3.5+".
- "Peers have to agree on a KE method for each round unless no algorithms are defined by both or keX_none is configured to make a particular round explicitly optional".
- **Defaults**: for ESP, "since 6.0.2, all supported key exchange methods, the same that are proposed for IKEv2, are included in the proposals, as well as none to make PFS optional"; IKEv2 defaults "include all algorithms supported by the loaded plugins that are not marked with s". Whether a stock build's default proposal has an ML-KEM round is not verified.
- **Authentication** (certificates, PSK or EAP): 6.2.0 `NEWS` says "Added support for ML-DSA via the botan, ml, openssl, pkcs11 and wolfssl plugins", and the `compsigs` plugin adds "RFC 10073-style composite keys and signatures"; not released as of 2026-12-05.
- The CNSA 2.0 section lists ML-DSA-87 (FIPS 204) as the suite's recommended signature, not what a release supports.

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Multiple key exchanges (RFC 9370); ML-KEM from `botan`, `wolfssl`, `openssl` (via AWS-LC) and new `ml` plugins | 6.0.0 | 2024-12-03 | `pkg:generic/strongswan@6.0.0` | [release notes](https://github.com/strongswan/strongswan/blob/e7573555010415c0e743dbaed72cf77a98d406b4/NEWS) |
| `ha` plugin supports multiple key exchanges | 6.0.1 | 2025-03-11 | `pkg:generic/strongswan@6.0.1` | [release notes](https://github.com/strongswan/strongswan/blob/e7573555010415c0e743dbaed72cf77a98d406b4/NEWS) |
| ML-KEM via OpenSSL 3.5+; default AH/ESP proposals list all key exchange methods plus `none` | 6.0.2 | 2025-07-14 | `pkg:generic/strongswan@6.0.2` | [release notes](https://github.com/strongswan/strongswan/blob/e7573555010415c0e743dbaed72cf77a98d406b4/NEWS) |
| ML-DSA via `botan`, `ml`, `openssl`, `pkcs11`, `wolfssl`; `compsigs` plugin | 6.2.0 | not released | `pkg:generic/strongswan@6.2.0` | [release notes](https://github.com/strongswan/strongswan/blob/e7573555010415c0e743dbaed72cf77a98d406b4/NEWS) |

Newest release 6.1.0, [published 2026-09-07](https://github.com/strongswan/strongswan/releases).

## Configuration

### Enabling PQC

In `swanctl.conf` (strings composed from the documented keywords, not a [documented configuration](https://docs.strongswan.org/docs/latest/config/proposals.html)):

```
proposals = aes256gcm16-prfsha384-x25519-ke1_mlkem768
esp_proposals = aes256gcm16-x25519-ke1_mlkem768
```

The peer must support RFC 9370 (strongSwan from 6.0.0) and a plugin providing the ML-KEM keyword [must be loaded](https://github.com/strongswan/strongswan/blob/e7573555010415c0e743dbaed72cf77a98d406b4/NEWS).

### Disabling classical algorithms

- [The IKE_SA_INIT exchange stays classical](https://docs.strongswan.org/docs/latest/config/proposals.html): "to use this with IKEv2, an initial classic key exchange is necessary".
- A peer offering no ML-KEM round has no proposal in common and the exchange fails.
- The CNSA 2.0 section pairs ECDH with NIST P-384 and `mlkem1024`; composed, not run by this survey:

```
proposals = aes256gcm16-prfsha384-ecp384-ke1_mlkem1024
esp_proposals = aes256gcm16-ecp384-ke1_mlkem1024
```

## Vendor commitments

None found in the documentation, the blog or [`NEWS`](https://github.com/strongswan/strongswan/blob/e7573555010415c0e743dbaed72cf77a98d406b4/NEWS).

## Distributions

Not verified.
