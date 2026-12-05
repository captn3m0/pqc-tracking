---
title: Messaging Layer Security (MLS)
description: The ciphersuites registered for MLS (RFC 9420) and the state of post-quantum and hybrid ciphersuite drafts.
---

Messaging Layer Security ([MLS](https://www.rfc-editor.org/rfc/rfc9420.html)) is the protocol for end-to-end encrypted group messaging defined in RFC 9420. A ciphersuite fixes the key exchange, signature and hash algorithms a group uses.

The mandatory-to-implement ciphersuite is `MLS_128_DHKEMX25519_AES128GCM_SHA256_Ed25519`, which uses [X25519](/algorithms/x25519/) and [Ed25519](/algorithms/ed25519/).[^1] The IANA registry lists seven ciphersuites (0x0001 to 0x0007), all classical (checked 2026-12-05).[^2] The draft `draft-ietf-mls-pq-ciphersuites-08` defines ML-KEM and hybrid ML-KEM ciphersuites. It is with the IESG, is not yet an RFC, and nothing is registered from it.[^3][^4]

## Mitigation

There is no post-quantum MLS ciphersuite to turn on yet, so the choice is between the registered classical ones. RCS end-to-end encryption is built on MLS; see [RCS messaging](/protocols/rcs/).

## References

[^1]: RFC 9420, The Messaging Layer Security (MLS) Protocol, July 2023, section on ciphersuites. https://www.rfc-editor.org/rfc/rfc9420.txt (accessed 2026-12-05)
[^2]: IANA, MLS Cipher Suites registry (CSV). https://www.iana.org/assignments/mls/mls-ciphersuites.csv (accessed 2026-12-05)
[^3]: IETF, draft-ietf-mls-pq-ciphersuites-08, 18 November 2026. https://www.ietf.org/archive/id/draft-ietf-mls-pq-ciphersuites-08.txt (accessed 2026-12-05)
[^4]: IETF Datatracker, draft-ietf-mls-pq-ciphersuites. https://datatracker.ietf.org/doc/draft-ietf-mls-pq-ciphersuites/ (accessed 2026-12-05)
