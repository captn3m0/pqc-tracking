---
title: Cloudflare DNS
description: DNSSEC signing for hosted zones, validation on the 1.1.1.1 resolver, and Registrar.
vendor: Cloudflare
website: https://developers.cloudflare.com/dns/
---

[Cloudflare DNS](https://developers.cloudflare.com/dns/) hosts DNS zones and signs them with DNSSEC, and its 1.1.1.1 resolver validates DNSSEC signatures for clients.

Hosted zones are signed with DNSSEC algorithm 13, [ECDSA P-256](/algorithms/ecdsa-p256/) with SHA-256, which is classical.[^1] Since 2026-09-10 the 1.1.1.1 resolver validates signatures made with [ML-DSA](/algorithms/ml-dsa/)-44 by default, and when a parent zone signals a post-quantum algorithm it requires a valid ML-DSA-44 path and does not fall back to a classical one.[^2] ML-DSA-44 signing for hosted zones and matching DS record support in Cloudflare Registrar are planned with no date.[^2] No other signing algorithm is documented for hosted zones, so the classical algorithm cannot be disabled (checked 2026-12-05).[^1]

{: .target }
> All Cloudflare products are to be "fully post-quantum" in 2027.[^3]

## Cryptographic operations

- **Signing (Cloudflare signs):** algorithm 13 only; see [DNSSEC](/protocols/dnssec/).[^1] DNSSEC "is not subject to 'harvest now, decrypt later' attacks".[^2]
- **Validation on 1.1.1.1 (Cloudflare verifies):** ML-DSA-44 is DNSSEC algorithm 18, with a 1,312-byte public key and 2,420-byte signature. If the parent publishes a post-quantum DS record, "a conventional path is no longer sufficient"; classical-signed zones "continue to validate as before".[^2]
- **DoH/DoT to 1.1.1.1:** key agreement groups not stated first-party (checked 2026-12-05); see the proof.

## Versions

| Change | Date | Source |
|---|---|---|
| 1.1.1.1 validates ML-DSA-44 DNSSEC signatures by default | 2026-09-10 |[^2] |

## Configuration

{: .guidance }
> Nothing to enable on 1.1.1.1; test with `dig @1.1.1.1 valid.mldsa44.dnstest.dev +dnssec`.[^2]

- Zone owners cannot yet sign a hosted zone with ML-DSA-44.
- Disabling classical: not possible for signing (checked 2026-12-05).[^1] Validation strictness is set by the parent's DS records, and holds only if ML-DSA-44 deployment extends "from the trust anchor through every delegation".[^2]

## Vendor commitments

- 2026-09-10: ML-DSA-44 signing for Authoritative DNS and DS support in Registrar, free, no date.[^2]
- 2026-12-03: all products "fully post-quantum" in 2027.[^3]

## Proofs

```proof
one-one-one-one-doh
```

## References

[^1]: Cloudflare Docs, "DNSSEC". https://developers.cloudflare.com/dns/dnssec/ (accessed 2026-12-05).
[^2]: Cloudflare Blog, "1.1.1.1 now supports post-quantum DNSSEC, all 2,420 bytes of it", 2026-09-10. https://blog.cloudflare.com/post-quantum-dnssec-1111/ (accessed 2026-12-05).
[^3]: Cloudflare Blog, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027", 2026-12-03. https://blog.cloudflare.com/project-quantum-leap/ (accessed 2026-12-05).
