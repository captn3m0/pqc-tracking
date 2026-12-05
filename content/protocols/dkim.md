---
title: DKIM
description: Where post-quantum signatures fit into DomainKeys Identified Mail, and what is only a draft.
reviewed: 2026-12-05
---

## Summary

- DKIM relies on two standardised signature algorithms, both **classical**: `rsa-sha256` ([RSA](/algorithms/rsa/), RFC 6376) and `ed25519-sha256` ([Ed25519](/algorithms/ed25519/), RFC 8463).[^1][^2]
- In progress: the DKIM2 draft `draft-ietf-dkim-dkim2-spec-09` (2026-11-01) defines an `mldsa44` signing algorithm ([ML-DSA](/algorithms/ml-dsa/)) for the new DKIM2 format; it is an Internet-Draft, not a standard.[^3]
- An individual draft of 2026-11-02 says "DKIM1 currently has no PQ signature algorithm".[^5]
- No post-quantum DKIM signature algorithm is standardised (checked 2026-12-05).

## Mitigation

No mitigation is published by the IETF DKIM working group (checked 2026-12-05).

## References

[^1]: [RFC 6376](https://www.rfc-editor.org/rfc/rfc6376.html), DomainKeys Identified Mail (DKIM) Signatures, September 2011, sections 3.3 and 3.3.3. (accessed 2026-12-05)
[^2]: [RFC 8463](https://www.rfc-editor.org/rfc/rfc8463.html), A New Cryptographic Signature Method for DomainKeys Identified Mail (DKIM), September 2018. (accessed 2026-12-05)
[^3]: [draft-ietf-dkim-dkim2-spec-09](https://www.ietf.org/archive/id/draft-ietf-dkim-dkim2-spec-09.txt), DomainKeys Identified Mail Signatures v2 (DKIM2), 2026-11-01, section 3. (accessed 2026-12-05)
[^5]: [draft-buck-dkim-pq-dkim1-00](https://www.ietf.org/archive/id/draft-buck-dkim-pq-dkim1-00.txt), Post-Quantum Cryptography in DKIM, 2026-11-02, sections 1 and 3. (accessed 2026-12-05)
