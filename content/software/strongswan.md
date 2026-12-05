---
title: strongSwan
description: IPsec implementation with an IKEv2 daemon that supports ML-KEM through multiple key exchanges.
vendor: strongSwan
website: https://www.strongswan.org/
purl: pkg:generic/strongswan
reviewed: 2026-12-05
---

strongSwan is an IPsec implementation. Its `charon` daemon speaks [IKEv2](/protocols/ikev2/) to set up IPsec security associations. Cryptographic algorithms come from plugins, and the `ml` plugin provides [ML-KEM](/algorithms/ml-kem/).

## Summary

- Key agreement: hybrid ML-KEM is **available** since 6.0.0 (2024-12-03). It is added to an initial classical exchange as an additional key exchange (RFC 9370), for example `x25519-ke1_mlkem768`. It needs configuration in the proposal.[^1][^2]
- The documentation says that for IKEv2 "an initial classic key exchange is necessary" when using ML-KEM. A pure ML-KEM IKEv2 exchange is not documented (checked 2026-12-05).[^2]
- Authentication: [ML-DSA](/algorithms/ml-dsa/) signatures are **in progress**. They appear in the `NEWS` file for 6.2.0, which is not released; the newest release is 6.1.0 (2026-09-07).[^1][^3] Releases up to 6.1.0 have no ML-DSA entry.[^1]
- Classical key exchange cannot be removed from the initial exchange; the additional rounds can be made mandatory by leaving out `keX_none`.[^2]

## Cryptographic operations

### IKE_SA and CHILD_SA key exchange

Key exchange in IKEv2 is key agreement, negotiated through `proposals` for the IKE SA and `esp_proposals` for CHILD SAs.[^2]

"With peers that support multiple IKEv2 key exchanges (RFC 9370), up to seven additional key exchanges may be negotiated". The algorithm keyword is prefixed with `keX_`, where X is from 1 to 7.[^2] The example given is `x25519-ke1_mlkem768`, which "adds ML-KEM-768 as additional key exchange method after the initial key exchange with X25519".[^2] This is hybrid key agreement: [X25519](/algorithms/x25519/) followed by ML-KEM-768.

The documented ML-KEM keywords are `mlkem512`, `mlkem768` and `mlkem1024`, listed in the documentation as provided by the `ml` plugin.[^2][^4] The 6.0.0 notes say ML-KEM is provided by "the botan, wolfssl, openssl (only via AWS-LC) and the new ml plugins", and the 6.0.2 notes add that "ML-KEM is supported via OpenSSL 3.5+".[^1]

"Peers have to agree on a KE method for each round unless no algorithms are defined by both or keX_none is configured to make a particular round explicitly optional".[^2]

### Defaults

For ESP, "since 6.0.2, all supported key exchange methods, the same that are proposed for IKEv2, are included in the proposals, as well as none to make PFS optional".[^2] For IKEv2 the default proposals "include all algorithms supported by the loaded plugins that are not marked with s" in the documentation tables.[^2] This page has not checked whether a default proposal sent by a stock build contains an ML-KEM round (not verified).

### Authentication

IKEv2 authentication uses certificates, pre-shared keys or EAP. The 6.2.0 section of `NEWS` says "Added support for ML-DSA via the botan, ml, openssl, pkcs11 and wolfssl plugins" and "The new compsigs plugin adds support for RFC 10073-style composite keys and signatures by acting as wrapper and en-/decoder around implementations of ML-DSA and traditional algorithms."[^3] That version is not released as of 2026-12-05 (checked: the project's release list ends at 6.1.0).[^5][^6]

The documentation's CNSA 2.0 section lists ML-DSA-87 (FIPS 204) as the digital signature recommended for that suite. It lists what the suite recommends, not what a release supports.[^2]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Multiple key exchanges (RFC 9370); ML-KEM from the `botan`, `wolfssl`, `openssl` (via AWS-LC) and new `ml` plugins | 6.0.0 | 2024-12-03 | `pkg:generic/strongswan@6.0.0` |[^1][^5] |
| `ha` plugin supports multiple key exchanges | 6.0.1 | 2025-03-11 | `pkg:generic/strongswan@6.0.1` |[^1][^5] |
| ML-KEM via OpenSSL 3.5+; default AH/ESP proposals list all key exchange methods plus `none` | 6.0.2 | 2025-07-14 | `pkg:generic/strongswan@6.0.2` |[^1][^2][^5] |
| ML-DSA via `botan`, `ml`, `openssl`, `pkcs11`, `wolfssl`; `compsigs` plugin | 6.2.0 | not released | `pkg:generic/strongswan@6.2.0` |[^3] |

The newest release is 6.1.0, published 2026-09-07.[^5][^6]

## Configuration

### Enabling PQC

Add an additional key exchange to the proposals in `swanctl.conf`. The syntax below follows the documented example `x25519-ke1_mlkem768`.[^2] The strings are composed from the documented keywords, not copied from a documented configuration:

```
proposals = aes256gcm16-prfsha384-x25519-ke1_mlkem768
esp_proposals = aes256gcm16-x25519-ke1_mlkem768
```

The peer must support RFC 9370, which strongSwan does from 6.0.0, and a plugin that provides the ML-KEM keyword must be loaded.[^1][^4]

### Disabling classical algorithms

The initial key exchange in IKE_SA_INIT is classical: the documentation says "to use this with IKEv2, an initial classic key exchange is necessary".[^2] What can be done is to make the ML-KEM round mandatory, by listing `ke1_mlkem768` (or `ke1_mlkem1024`) in every proposal and not adding `ke1_none`. A peer that offers no ML-KEM round then has no proposal in common and the exchange fails.[^2]

The documentation's CNSA 2.0 section gives the pairing of ECDH with NIST P-384 and `mlkem1024`.[^2] Following that, the strings would be:

```
proposals = aes256gcm16-prfsha384-ecp384-ke1_mlkem1024
esp_proposals = aes256gcm16-ecp384-ke1_mlkem1024
```

These strings are composed from the documented keywords and have not been run by this survey. The initial exchange stays elliptic curve in either case.

## Vendor commitments

None found in the documentation, the blog or the `NEWS` file (checked 2026-12-05).[^1][^2][^6]

## Open work

- ML-DSA and composite signatures are listed in `NEWS` under 6.2.0, which has no release (checked 2026-12-05).[^3][^6]

## Distributions

Not verified. Which strongSwan version each distribution ships, and whether it is built with a plugin providing ML-KEM, was not checked.

## References

[^1]: strongSwan `NEWS` at commit e757355, sections 6.0.0, 6.0.1, 6.0.2 and 6.2.0. https://github.com/strongswan/strongswan/blob/e7573555010415c0e743dbaed72cf77a98d406b4/NEWS (accessed 2026-12-05)
[^2]: strongSwan documentation, Algorithm Proposals (Cipher Suites), sections "Using Multiple Key Exchanges", "Default Proposals" and "Commercial National Security Algorithm Suites". https://docs.strongswan.org/docs/latest/config/proposals.html (accessed 2026-12-05)
[^3]: strongSwan `NEWS` at commit e757355, section 6.2.0. https://github.com/strongswan/strongswan/blob/e7573555010415c0e743dbaed72cf77a98d406b4/NEWS (accessed 2026-12-05)
[^4]: strongSwan documentation, Plugins, row `ml` "Module-Lattice-based crypto (ML-KEM)". https://docs.strongswan.org/docs/latest/plugins/plugins.html (accessed 2026-12-05)
[^5]: strongSwan releases on GitHub, with publication dates. https://github.com/strongswan/strongswan/releases (accessed 2026-12-05)
[^6]: strongSwan blog, release announcements. https://strongswan.org/blog/ (accessed 2026-12-05)
