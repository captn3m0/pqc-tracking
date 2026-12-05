---
title: DKIM
description: Where post-quantum signatures fit into DomainKeys Identified Mail, and what is only a draft.
---

DomainKeys Identified Mail ([DKIM](https://www.rfc-editor.org/rfc/rfc6376.html)) lets a domain sign the email it sends. Receivers check the signature against a public key published in the domain's DNS.

Two signature algorithms are standardised, `rsa-sha256` ([RSA](/algorithms/rsa/), [RFC 6376](https://www.rfc-editor.org/rfc/rfc6376.html)) and `ed25519-sha256` ([Ed25519](/algorithms/ed25519/), [RFC 8463](https://www.rfc-editor.org/rfc/rfc8463.html)), and both are classical. No post-quantum DKIM signature algorithm is standardised. The DKIM2 draft [`draft-ietf-dkim-dkim2-spec-09`](https://www.ietf.org/archive/id/draft-ietf-dkim-dkim2-spec-09.txt) defines an `mldsa44` signing algorithm ([ML-DSA](/algorithms/ml-dsa/)) for the new DKIM2 format, but it is an Internet-Draft, not a standard. [An individual draft](https://www.ietf.org/archive/id/draft-buck-dkim-pq-dkim1-00.txt) of 2026-11-02 says "DKIM1 currently has no PQ signature algorithm".

## Mitigation

Nothing has to be changed for now, because no post-quantum DKIM signature exists to switch to. You can sign with a 2048-bit or larger RSA key, or add an Ed25519 signature next to it.
