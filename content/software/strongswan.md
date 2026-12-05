---
title: strongSwan
description: IPsec implementation with an IKEv2 daemon that supports ML-KEM through multiple key exchanges.
vendor: strongSwan
website: https://www.strongswan.org/
purl: pkg:generic/strongswan
---

[strongSwan](https://www.strongswan.org/) is an IPsec implementation. Its IKEv2 daemon supports ML-KEM through multiple key exchanges.

Since 6.0.0 (2024-12-03), hybrid [ML-KEM](/algorithms/ml-kem/) can be added as an extra key exchange after an initial classical one (RFC 9370), for example `x25519-ke1_mlkem768`. It needs configuration in the proposal.[^1][^2] For [IKEv2](/protocols/ikev2/) "an initial classic key exchange is necessary", and a pure ML-KEM exchange is not documented (checked 2026-12-05).[^2] The initial classical exchange cannot be removed, but leaving out `keX_none` makes the additional rounds mandatory.[^2] [ML-DSA](/algorithms/ml-dsa/) signatures are in progress. They appear in `NEWS` for 6.2.0, which is not released, and the newest release is 6.1.0 (2026-09-07), with no ML-DSA entry.[^1][^3]

{: .guidance }
> To require the ML-KEM round, list `ke1_mlkem768` or `ke1_mlkem1024` in every proposal and do not add `ke1_none`, for example `x25519-ke1_mlkem768`.[^2]

{: .blocked }
> ML-DSA and composite signatures wait on strongSwan 6.2.0, which has no release (checked 2026-12-05).[^3][^6]

## Cryptographic operations

- **IKE_SA and CHILD_SA key exchange** (key agreement, `proposals` and `esp_proposals`): "up to seven additional key exchanges may be negotiated", keyword prefix `keX_`, X from 1 to 7. `x25519-ke1_mlkem768` "adds ML-KEM-768 as additional key exchange method after the initial key exchange with X25519" (hybrid with [X25519](/algorithms/x25519/)).[^2]
- Keywords `mlkem512`, `mlkem768`, `mlkem1024` come from the `ml` plugin.[^2][^4] 6.0.0 notes: ML-KEM via "the botan, wolfssl, openssl (only via AWS-LC) and the new ml plugins"; 6.0.2 adds "ML-KEM is supported via OpenSSL 3.5+".[^1]
- "Peers have to agree on a KE method for each round unless no algorithms are defined by both or keX_none is configured to make a particular round explicitly optional".[^2]
- **Defaults**: for ESP, "since 6.0.2, all supported key exchange methods, the same that are proposed for IKEv2, are included in the proposals, as well as none to make PFS optional"; IKEv2 defaults "include all algorithms supported by the loaded plugins that are not marked with s". Whether a stock build's default proposal has an ML-KEM round is not verified.[^2]
- **Authentication** (certificates, PSK or EAP): 6.2.0 `NEWS` says "Added support for ML-DSA via the botan, ml, openssl, pkcs11 and wolfssl plugins", and the `compsigs` plugin adds "RFC 10073-style composite keys and signatures"; not released as of 2026-12-05.[^3][^5][^6]
- The CNSA 2.0 section lists ML-DSA-87 (FIPS 204) as the suite's recommended signature, not what a release supports.[^2]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Multiple key exchanges (RFC 9370); ML-KEM from `botan`, `wolfssl`, `openssl` (via AWS-LC) and new `ml` plugins | 6.0.0 | 2024-12-03 | `pkg:generic/strongswan@6.0.0` |[^1][^5] |
| `ha` plugin supports multiple key exchanges | 6.0.1 | 2025-03-11 | `pkg:generic/strongswan@6.0.1` |[^1][^5] |
| ML-KEM via OpenSSL 3.5+; default AH/ESP proposals list all key exchange methods plus `none` | 6.0.2 | 2025-07-14 | `pkg:generic/strongswan@6.0.2` |[^1][^2][^5] |
| ML-DSA via `botan`, `ml`, `openssl`, `pkcs11`, `wolfssl`; `compsigs` plugin | 6.2.0 | not released | `pkg:generic/strongswan@6.2.0` |[^3] |

Newest release 6.1.0, published 2026-09-07.[^5][^6]

## Configuration

### Enabling PQC

In `swanctl.conf` (strings composed from the documented keywords, not a documented configuration):[^2]

```
proposals = aes256gcm16-prfsha384-x25519-ke1_mlkem768
esp_proposals = aes256gcm16-x25519-ke1_mlkem768
```

The peer must support RFC 9370 (strongSwan from 6.0.0) and a plugin providing the ML-KEM keyword must be loaded.[^1][^4]

### Disabling classical algorithms

- The IKE_SA_INIT exchange stays classical: "to use this with IKEv2, an initial classic key exchange is necessary".[^2]
- A peer offering no ML-KEM round has no proposal in common and the exchange fails.[^2]
- The CNSA 2.0 section pairs ECDH with NIST P-384 and `mlkem1024`;[^2] composed, not run by this survey:

```
proposals = aes256gcm16-prfsha384-ecp384-ke1_mlkem1024
esp_proposals = aes256gcm16-ecp384-ke1_mlkem1024
```

## Vendor commitments

None found in the documentation, the blog or `NEWS` (checked 2026-12-05).[^1][^2][^6]

## Distributions

Not verified.

## References

[^1]: strongSwan `NEWS` at commit e757355, sections 6.0.0, 6.0.1, 6.0.2 and 6.2.0. https://github.com/strongswan/strongswan/blob/e7573555010415c0e743dbaed72cf77a98d406b4/NEWS (accessed 2026-12-05)
[^2]: strongSwan documentation, Algorithm Proposals (Cipher Suites), sections "Using Multiple Key Exchanges", "Default Proposals" and "Commercial National Security Algorithm Suites". https://docs.strongswan.org/docs/latest/config/proposals.html (accessed 2026-12-05)
[^3]: strongSwan `NEWS` at commit e757355, section 6.2.0. https://github.com/strongswan/strongswan/blob/e7573555010415c0e743dbaed72cf77a98d406b4/NEWS (accessed 2026-12-05)
[^4]: strongSwan documentation, Plugins, row `ml` "Module-Lattice-based crypto (ML-KEM)". https://docs.strongswan.org/docs/latest/plugins/plugins.html (accessed 2026-12-05)
[^5]: strongSwan releases on GitHub, with publication dates. https://github.com/strongswan/strongswan/releases (accessed 2026-12-05)
[^6]: strongSwan blog, release announcements. https://strongswan.org/blog/ (accessed 2026-12-05)
