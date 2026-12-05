---
title: Signal
description: PQXDH for session setup and the Triple Ratchet with SPQR for ongoing messages, and what each protects.
vendor: Signal Messenger
website: https://signal.org/
reviewed: 2026-12-05
---

Signal is an end-to-end encrypted messenger. This page covers the Signal Protocol's post-quantum parts as Signal documents them.

## Summary

- Session setup: PQXDH combines X25519 with CRYSTALS-Kyber, a hybrid key agreement. Signal announced it on 2023-09-19 as "already supported in the latest versions of Signal's client applications".[^1]
- Ongoing messages: the Sparse Post-Quantum Ratchet (SPQR), mixed with the Double Ratchet to form the Triple Ratchet, was announced on 2025-10-02. Signal said it is "rolling it out slowly and carefully".[^2]
- SPQR uses [ML-KEM](/algorithms/ml-kem/) 768 and is hybrid: "An attacker has to break both our elliptic curve and ML-KEM".[^2]
- Authentication is classical: "Authentication in PQXDH is not quantum-secure."[^3]
- Classical key agreement cannot be disabled by a user; both protocols mix classical and post-quantum secrets. SPQR can be downgraded per session until Signal enforces it.[^2]
- TLS between Signal clients and servers: no group or algorithm is documented in the pages checked (checked 2026-12-05).

## Cryptographic operations

### Session setup (PQXDH)

PQXDH is an upgrade to X3DH adding "a layer of protection". "The essence of our protocol upgrade from X3DH to PQXDH is to ... combine these two shared secrets together so that any attacker must break both X25519 and CRYSTALS-Kyber to compute the shared secret."[^1] This is hybrid key agreement using [X25519](/algorithms/x25519/). The specification's example parameter set is Crystals-Kyber-1024 and its revision is dated 2023-05-24, last updated 2024-01-23.[^3] The blog does not name the parameter set used in the apps (checked 2026-12-05).

What it protects: PQXDH "protects messages exchanged on Signal against the threat of a future quantum computer", that is, recorded sessions. It does not protect against an active quantum attacker: "PQXDH is not designed to provide protection against active quantum attackers."[^1][^3] Prekeys are signed with XEdDSA on curve25519, which remains classical.[^3]

Status of enforcement: Signal said in 2023 it would "disable X3DH for new chats and require PQXDH for all new chats" after enough time for updates.[^1] Whether that happened is not stated in the pages checked (checked 2026-12-05).

### Ongoing messages (Triple Ratchet and SPQR)

SPQR is "an additional regularly advancing post-quantum ratchet". Its output is mixed with the Double Ratchet's through a key derivation function, giving "hybrid security".[^2] The key exchange inside it is the ML-KEM Braid, built on an incremental version of ML-KEM 768; the specification is dated 2025-02-21, last updated 2025-09-26.[^2][^4] This gives post-quantum forward secrecy and post-compromise security for the ongoing conversation, where PQXDH covers setup.

Rollout: new sessions are upgraded; SPQR is designed to downgrade if the peer does not support it, and the downgrade decision is locked after the first exchange. "Signal will eventually (once all clients support the new protocol) roll out a code change that enforces SPQR for all sessions, and that archives all sessions which don't yet have that protection." No date is given.[^2]

### Servers

Signal has not documented the TLS configuration of its servers in the blog posts and specifications cited here (checked 2026-12-05). Message content is protected end to end by the protocol above; the transport is out of scope for this page.

## Versions

| Change | Date | Source |
|---|---|---|
| PQXDH announced, supported in latest clients | 2023-09-19 |[^1] |
| PQXDH specification revision 3 | 2023-05-24, updated 2024-01-23 |[^3] |
| SPQR and Triple Ratchet announced, rolling out | 2025-10-02 |[^2] |
| ML-KEM Braid specification revision 1 | 2025-02-21, updated 2025-09-26 |[^4] |

Client version numbers are not given in these sources.

## Vendor commitments

- **2023-09-19.** Disable X3DH for new chats and require PQXDH, "in the coming months". Status not confirmed.[^1]
- **2025-10-02.** Enforce SPQR for all sessions "eventually"; "we'll eventually be able to say with confidence 'every message sent by Signal is protected by this.'" No date.[^2]
- **PQXDH specification revision 3, authentication.** "Post-quantum secure deniable mutual authentication is an open research problem which we hope to address with a future revision of this protocol."[^3]

## Proofs

```proof
signal-https
```

## References

[^1]: Signal, "Quantum Resistance and the Signal Protocol", 2023-09-19. https://signal.org/blog/pqxdh/ (accessed 2026-12-05)
[^2]: Signal, "Signal Protocol and Post-Quantum Ratchets", 2025-10-02. https://signal.org/blog/spqr/ (accessed 2026-12-05)
[^3]: Signal, "The PQXDH Key Agreement Protocol", revision 3. https://signal.org/docs/specifications/pqxdh/ (accessed 2026-12-05)
[^4]: Signal, "The ML-KEM Braid Protocol", revision 1. https://signal.org/docs/specifications/mlkembraid/ (accessed 2026-12-05)
