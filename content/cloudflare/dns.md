---
title: Cloudflare DNS
description: DNSSEC signing for hosted zones, validation on the 1.1.1.1 resolver, and Registrar.
vendor: Cloudflare
website: https://developers.cloudflare.com/dns/
reviewed: 2026-12-05
---

Cloudflare signs DNSSEC for zones it hosts, validates DNSSEC on its public resolver 1.1.1.1, and runs a domain registrar. The three are at different stages.

## Summary

- Zone signing: classical. Cloudflare signs hosted zones with DNSSEC algorithm 13, [ECDSA P-256](/algorithms/ecdsa-p256/) with SHA-256.[^1]
- 1.1.1.1 validates signatures made with ML-DSA-44 ([ML-DSA](/algorithms/ml-dsa/)) by default, since 2026-09-10.[^2]
- When a parent zone signals a post-quantum algorithm, 1.1.1.1 requires a valid ML-DSA-44 path and does not fall back to a classical one.[^2]
- Planned, no date: ML-DSA-44 signing for hosted zones and matching DS record support in Cloudflare Registrar.[^2]
- No other signing algorithm is documented for hosted zones, so the classical algorithm cannot be disabled (checked 2026-12-05).[^1]

## Cryptographic operations

### DNSSEC signing for hosted zones

Cloudflare is the signer for zones on its authoritative DNS. The documentation calls algorithm 13 "Cloudflare's preferred cipher choice", also known as "ECDSA Curve P-256 with SHA-256".[^1] The documentation offers no other signing algorithm. See [DNSSEC](/protocols/dnssec/).

DNSSEC signatures authenticate records and do not encrypt them. Cloudflare notes that DNSSEC "is not subject to 'harvest now, decrypt later' attacks".[^2]

### DNSSEC validation on 1.1.1.1

Cloudflare is the verifier. "1.1.1.1 now validates DNSSEC signatures made with ML-DSA-44". The post says ML-DSA-44 has been assigned DNSSEC algorithm number 18, with a 1,312-byte public key and a 2,420-byte signature.[^2]

The resolver applies a stricter rule than standard validation when a zone's parent publishes a DS record for a post-quantum algorithm: "It requires at least one valid post-quantum validation path; a conventional path is no longer sufficient. If no ML-DSA-44 path validates, validation fails. This is not (yet) normal DNSSEC validation behavior".[^2]

Existing zones signed with classical algorithms "continue to validate as before".[^2]

### Encrypted transport to 1.1.1.1

1.1.1.1 accepts DNS over HTTPS and DNS over TLS. Nothing first-party was found that states the key agreement groups offered on those endpoints (checked 2026-12-05). The proof below records what the DNS over HTTPS endpoint negotiated.

### Registrar

Support for ML-DSA-44 DS records in Cloudflare Registrar is planned and not yet available.[^2]

## Versions

| Change | Date | Source |
|---|---|---|
| 1.1.1.1 validates ML-DSA-44 DNSSEC signatures by default | 2026-09-10 |[^2] |

## Configuration

### Enabling PQC

Users of 1.1.1.1 need to do nothing: "ML-DSA-44 validation happens automatically when a zone publishes the necessary DNSSEC records".[^2]

To see it work:

```
dig @1.1.1.1 valid.mldsa44.dnstest.dev +dnssec
```

Zone owners cannot yet sign a Cloudflare-hosted zone with ML-DSA-44.

### Disabling classical algorithms

**Zone signing: not possible.** Zones are signed with algorithm 13, and no setting to change it is documented (checked 2026-12-05).[^1]

**Validation: decided by the zone's parent, not by the user.** 1.1.1.1 refuses a classical-only answer only for zones whose authenticated DS record set lists a post-quantum algorithm.[^2] Cloudflare describes the limit of this: "The downgrade signal is only post-quantum secure if ML-DSA-44 deployment and downgrade protection extend from the trust anchor through every delegation."[^2]

## Vendor commitments

- **Made 2026-09-10.** "Our next step is adding ML-DSA-44 signing support to Cloudflare Authoritative DNS and corresponding DS record support to Cloudflare Registrar, which will be available to all customers for free." No date.[^2]
- **Company-wide, made 2026-12-03.** All products "fully post-quantum" in 2027.[^3]

## Proofs

```proof
one-one-one-one-doh
```

## References

[^1]: Cloudflare Docs, "DNSSEC". https://developers.cloudflare.com/dns/dnssec/ (accessed 2026-12-05).
[^2]: Cloudflare Blog, "1.1.1.1 now supports post-quantum DNSSEC, all 2,420 bytes of it", 2026-09-10. https://blog.cloudflare.com/post-quantum-dnssec-1111/ (accessed 2026-12-05).
[^3]: Cloudflare Blog, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027", 2026-12-03. https://blog.cloudflare.com/project-quantum-leap/ (accessed 2026-12-05).
