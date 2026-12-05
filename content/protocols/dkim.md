---
title: DKIM
description: Where post-quantum signatures fit into DomainKeys Identified Mail, and what is only a draft.
reviewed: 2026-12-05
---

## Summary

- DKIM signs email. A sending domain publishes a public key in a DNS TXT record and attaches a signature to each message. It has signatures only; there is no key agreement.
- Two signature algorithms are standardised: `rsa-sha256` (RFC 6376) and `ed25519-sha256` (RFC 8463). Both are classical.[^1][^2]
- No post-quantum DKIM signature algorithm is standardised (checked 2026-12-05).
- Two Internet-Drafts propose [ML-DSA](/algorithms/ml-dsa/): the DKIM2 specification, which defines an `mldsa44` signing algorithm for the new DKIM2 format, and an informational individual draft that discusses ML-DSA and FN-DSA for DKIM version 1.[^3][^4][^5]
- Public key size is the constraint the documents discuss: an ML-DSA-44 public key is 1312 octets, and the DKIM2 DNS draft requires a key of exactly that length.[^4][^5]

## Where public-key cryptography is used

### Key agreement

None. DKIM does not encrypt.

### Peer authentication

None in the handshake sense. A receiving server verifies a signature that the sending domain's key made over selected headers and the body.[^1]

### Certificate chain

None. The verification key is fetched from DNS, from a TXT record at a selector name under `_domainkey`.[^6]

### Stored signatures

A DKIM signature is carried in the message header and is stored with the message. It can be verified later, for example from an archive. The individual draft names this as why long-lived keys matter: "an attacker with a CRQC could derive a private signing key from a published public key and sign messages in the name of a domain".[^5]

## Post-quantum options

### Standardised

| Algorithm | Document | Kind |
|---|---|---|
| `rsa-sha256` | RFC 6376 (September 2011) | classical signature |
| `ed25519-sha256` | RFC 8463 (September 2018, Standards Track) | classical signature |

RFC 6376 says signers "SHOULD sign using rsa-sha256".[^1] RFC 8463 adds Ed25519 and says verifiers "are required to implement this algorithm".[^2] RFC 8301 (January 2018) says `rsa-sha1` "MUST NOT be used for signing or verifying", and that signers "MUST use RSA keys of at least 1024 bits" and "SHOULD use RSA keys of at least 2048 bits".[^7]

### Drafts

| Draft | Algorithms | Kind | Status |
|---|---|---|---|
| draft-ietf-dkim-dkim2-spec-09, 2026-11-01 | `rsa-sha256`, `ed25519-sha256`, `mldsa44` (ML-DSA-44, pure) | DKIM2 signing algorithms | Internet-Draft, intended Standards Track |
| draft-ietf-dkim-dkim2-dns-03, 2026-11-02 | key type `mldsa44`, key `p=` is the 1312-octet public key | DKIM2 key record | Internet-Draft, intended Standards Track, updates RFC 6376 if approved |
| draft-buck-dkim-pq-dkim1-00, 2026-11-02 | `mldsa44-sha256`, `mldsa65-sha256`, `fndsa512-sha256` as "working names only" | DKIM1, added next to a classical signature | individual Internet-Draft, Informational |

Sources:[^3][^4][^5].

DKIM2 spec: three signing algorithms "are defined in this specification", "Signers MAY implement either or both of the two hashing algorithms and any or all of the signing algorithms", and "Verifiers MUST implement all five algorithms".[^3] It uses pure ML-DSA, not HashML-DSA, with the context string `DKIM2`.[^3] The DNS draft's key-type table lists `mldsa44` as "not defined" for DKIM1.[^4]

The individual draft says "DKIM1 currently has no PQ signature algorithm" and "does not define new algorithm identifiers, tags, or registry entries".[^5] It expects signers to add a post-quantum signature "in addition to a traditional signature, using separate DKIM-Signature header fields", and it describes a composite signature as something that "would break compatibility with the current DKIM system".[^5]

No composite DKIM algorithm is defined in these drafts at the revisions above (checked 2026-12-05).[^3][^4][^5]

### DNS TXT record size

- RFC 6376 lists as a factor in choosing RSA key size "the practical constraint that large (e.g., 4096-bit) keys might not fit within a 512-byte DNS UDP response packet".[^1]
- RFC 8301 notes that widely used DNS software "only handles a single 256-octet string in a TXT record", and that RSA keys significantly longer than 1024 bits do not fit in 256 octets.[^7]
- The individual draft gives public key sizes of 1312, 1952 and 2592 octets for ML-DSA-44, -65 and -87, and says ML-DSA and FN-DSA keys "exceed this limit and would need a TCP fallback for the DNS response". It gives signature sizes of 2420 octets for ML-DSA-44 and 3309 for ML-DSA-65.[^5]

## Downgrade and enforcement

A message can carry several DKIM signatures. RFC 8463 shows one message signed with both `ed25519-sha256` and `rsa-sha256`.[^2] The individual draft proposes the same pattern for post-quantum signatures: a traditional signature plus a separate post-quantum signature.[^5] DKIM1 as specified has no way for a domain to tell verifiers that a post-quantum signature must be present; the documents read for this page do not define one (checked 2026-12-05). The DKIM2 draft changes the format and says verifiers MUST implement `mldsa44`; it is not deployed as a standard.[^3]

## Implementations

No implementation of an ML-DSA DKIM signature was checked, and no mail software release notes were read for this page (checked 2026-12-05).

## References

[^1]: [RFC 6376](https://www.rfc-editor.org/rfc/rfc6376.html), DomainKeys Identified Mail (DKIM) Signatures, September 2011, sections 3.3 and 3.3.3. (accessed 2026-12-05)
[^2]: [RFC 8463](https://www.rfc-editor.org/rfc/rfc8463.html), A New Cryptographic Signature Method for DomainKeys Identified Mail (DKIM), September 2018. (accessed 2026-12-05)
[^3]: [draft-ietf-dkim-dkim2-spec-09](https://www.ietf.org/archive/id/draft-ietf-dkim-dkim2-spec-09.txt), DomainKeys Identified Mail Signatures v2 (DKIM2), 2026-11-01, section 3. (accessed 2026-12-05)
[^4]: [draft-ietf-dkim-dkim2-dns-03](https://www.ietf.org/archive/id/draft-ietf-dkim-dkim2-dns-03.txt), Domain Name Specification for DKIM1 and DKIM2, 2026-11-02, key types table and the `mldsa44` key description. (accessed 2026-12-05)
[^5]: [draft-buck-dkim-pq-dkim1-00](https://www.ietf.org/archive/id/draft-buck-dkim-pq-dkim1-00.txt), Post-Quantum Cryptography in DKIM, 2026-11-02, sections 1 and 3. (accessed 2026-12-05)
[^6]: RFC 6376, section 3.6.2 (DNS binding: the `_domainkey` namespace and TXT records), same document as [^1]. (accessed 2026-12-05)
[^7]: [RFC 8301](https://www.rfc-editor.org/rfc/rfc8301.html), Cryptographic Algorithm and Key Usage Update to DomainKeys Identified Mail (DKIM), January 2018. (accessed 2026-12-05)
