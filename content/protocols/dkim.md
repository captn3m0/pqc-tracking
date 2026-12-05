---
title: DKIM
description: Where post-quantum signatures fit into DomainKeys Identified Mail, and what is only a draft.
---

DomainKeys Identified Mail ([DKIM](https://www.rfc-editor.org/rfc/rfc6376.html)) lets a domain sign the email it sends. Receivers check the signature against a public key published in the domain's DNS.

Two signature algorithms are standardised, `rsa-sha256` ([RSA](/algorithms/rsa/), RFC 6376) and `ed25519-sha256` ([Ed25519](/algorithms/ed25519/), RFC 8463), and both are classical.[^1][^2] No post-quantum DKIM signature algorithm is standardised (checked 2026-12-05). The DKIM2 draft `draft-ietf-dkim-dkim2-spec-09` defines an `mldsa44` signing algorithm ([ML-DSA](/algorithms/ml-dsa/)) for the new DKIM2 format, but it is an Internet-Draft, not a standard.[^3] An individual draft of 2026-11-02 says "DKIM1 currently has no PQ signature algorithm".[^5]

## Mitigation

Nothing has to be changed for now, because no post-quantum DKIM signature exists to switch to. You can sign with a 2048-bit or larger RSA key, or add an Ed25519 signature next to it.

## References

[^1]: [RFC 6376](https://www.rfc-editor.org/rfc/rfc6376.html), DomainKeys Identified Mail (DKIM) Signatures, September 2011, sections 3.3 and 3.3.3. (accessed 2026-12-05)
[^2]: [RFC 8463](https://www.rfc-editor.org/rfc/rfc8463.html), A New Cryptographic Signature Method for DomainKeys Identified Mail (DKIM), September 2018. (accessed 2026-12-05)
[^3]: [draft-ietf-dkim-dkim2-spec-09](https://www.ietf.org/archive/id/draft-ietf-dkim-dkim2-spec-09.txt), DomainKeys Identified Mail Signatures v2 (DKIM2), 2026-11-01, section 3. (accessed 2026-12-05)
[^5]: [draft-buck-dkim-pq-dkim1-00](https://www.ietf.org/archive/id/draft-buck-dkim-pq-dkim1-00.txt), Post-Quantum Cryptography in DKIM, 2026-11-02, sections 1 and 3. (accessed 2026-12-05)
