---
title: DNSSEC
description: Where post-quantum signatures fit into DNSSEC.
---

DNSSEC adds signatures to DNS records so a resolver can check that an answer was not altered. It uses `DNSKEY`, `DS` and `RRSIG` records, each carrying an algorithm number, and has no key agreement.

The widely used algorithm numbers are classical: 8 (RSA with SHA-256), 13 ([ECDSA P-256](/algorithms/ecdsa-p256/)) and 15 ([Ed25519](/algorithms/ed25519/)).[^1] Algorithm 18 is assigned to [ML-DSA-44](/algorithms/ml-dsa/) against an Internet-Draft, with status MAY for both signing and validating.[^1][^2] Cloudflare's 1.1.1.1 resolver has validated ML-DSA-44 signatures since 2026-09-10.[^3]

{: .blocked }
> No post-quantum DNSSEC algorithm is specified in an RFC (checked 2026-12-05).[^1][^2]

## Post-quantum options

| Number | Mnemonic | Algorithm | Status in the IANA registry |
|---|---|---|---|
| 18 | `MLDSA44` | ML-DSA-44 | draft-westerbaan-dnssec-mldsa-03; MAY sign, MAY validate |
| 19 | `MTLMLDSA44` | MTL-ML-DSA-44 | draft-kaizer-dnsop-ml-dsa-mtl-dnssec-05; MAY sign, MAY validate |

Source:[^1]. No hybrid or composite DNSSEC algorithm is in the registry (checked 2026-12-05).[^1]

- draft-westerbaan-dnssec-mldsa-03 (2026-08-04, intended status Standards Track) "uses the ML-DSA-44 parameter set defined in FIPS 204"; a public key is 1312 octets and a signature 2420 octets.[^2]
- The -03 text still shows the algorithm number as "TBD1" and says its test vectors "provisionally use 18"; the registry lists 18 as assigned.[^1][^2]
- Revision -04 (2026-08-11) states: "The algorithm number associated with the use of ML-DSA-44 in DS, DNSKEY, and RRSIG resource records is 18."[^4] The registry entry cites -03, and Cloudflare's post links -04.[^1][^3]

Registry recommendations for the classical algorithms, as of 2026-12-05:[^1]

| Number | Algorithm | Use for signing | Implement for validation |
|---|---|---|---|
| 8 | RSA/SHA-256 | RECOMMENDED | MUST |
| 13 | ECDSA P-256 with SHA-256 | RECOMMENDED | MUST |
| 14 | ECDSA P-384 with SHA-384 | MAY | RECOMMENDED |
| 15 | Ed25519 | RECOMMENDED | RECOMMENDED |

## Downgrade and enforcement

A zone can be signed with more than one algorithm. The ML-DSA draft says of a zone signed with both a post-quantum and a classical algorithm:[^2]

> Section 5.11 of [RFC6840] recommends validators to accept any single valid path. Such lenient validators are vulnerable to a downgrade attack: if a zone is signed by ML-DSA-44 and a quantum-vulnerable algorithm, then a quantum attacker can strip the ML-DSA-44 signatures, and have the lenient validator accept the forged quantum-vulnerable signature.

- The draft names three cases where this does not apply: the validator accepts no quantum-vulnerable algorithms, the zone is signed only with ML-DSA-44, or the validator "insists on the presence of a valid ML-DSA-44 RRSIG when the availability is advertised in the zones DS".[^2]
- Enforcement therefore sits in what the zone operator signs with and in the policy of each validating resolver.
- Research: the IETF community wiki for the `pq-dnssec` mailing list collects work on post-quantum DNSSEC; it states that the group "is not an IETF Working Group and does not produce documents that are part of the IETF Standards Process".[^5]

## Implementations

- Cloudflare 1.1.1.1 (resolver, validation): the post of 2026-09-10 says "1.1.1.1 now validates DNSSEC signatures made with ML-DSA-44, a post-quantum signature algorithm standardized by the National Institute of Standards and Technology (NIST)."[^3]
  - It says IANA "recently assigned it DNSSEC algorithm number 18" and links draft-westerbaan-dnssec-mldsa; its link for the downgrade section is revision -04.[^3]
  - If a parent zone's DS record set contains a post-quantum algorithm, the resolver "requires at least one valid post-quantum validation path; a conventional path is no longer sufficient", which the post calls "not (yet) normal DNSSEC validation behavior".[^3]
  - Zones signed with classical algorithms "continue to validate as before"; signing of hosted zones and registrar DS support are described as the next step, not as available.[^3]
  - See [Cloudflare DNS](/cloudflare/dns/).

## References

[^1]: IANA, [DNS Security Algorithm Numbers](https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xhtml). Accessed 2026-12-05.
[^2]: [draft-westerbaan-dnssec-mldsa-03](https://datatracker.ietf.org/doc/draft-westerbaan-dnssec-mldsa/03/), Module-Lattice Digital Signature Algorithm for DNSSEC, 2026-08-04, sections 3, 5 and 7.2. Accessed 2026-12-05.
[^3]: Cloudflare, [1.1.1.1 now supports post-quantum DNSSEC, all 2,420 bytes of it](https://blog.cloudflare.com/post-quantum-dnssec-1111/), 2026-09-10. Accessed 2026-12-05.
[^4]: [draft-westerbaan-dnssec-mldsa-04](https://datatracker.ietf.org/doc/draft-westerbaan-dnssec-mldsa/04/), Module-Lattice Digital Signature Algorithm for DNSSEC, 2026-08-11, section 5. Accessed 2026-12-05.
[^5]: IETF Community Wiki, "PQ DNSSEC Research". https://wiki.ietf.org/en/group/pq-dnssec (accessed 2026-12-05)
