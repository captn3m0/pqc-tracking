---
title: Signal
description: PQXDH for session setup and the Triple Ratchet with SPQR for ongoing messages, and what each protects.
vendor: Signal Messenger
website: https://signal.org/
---

[Signal](https://signal.org/) is an end-to-end encrypted messaging and calling app, run by the Signal Foundation.

For session setup it uses PQXDH, a hybrid key agreement that combines X25519 with CRYSTALS-Kyber, announced 2023-09-19 as "already supported in the latest versions of Signal's client applications".[^1] For ongoing messages it adds the Sparse Post-Quantum Ratchet (SPQR), hybrid and using [ML-KEM](/algorithms/ml-kem/) 768, which is mixed with the Double Ratchet to form the Triple Ratchet. It was announced 2025-10-02 and Signal is "rolling it out slowly and carefully".[^2] Authentication is classical: "Authentication in PQXDH is not quantum-secure."[^3] Users cannot disable classical key agreement, since both protocols mix classical and post-quantum secrets, and SPQR can be downgraded per session until Signal enforces it.[^2]

{: .blocked }
> Enforcing SPQR for all sessions waits until all clients support it, with no date given.[^2]

## Cryptographic operations

- PQXDH upgrades X3DH: "combine these two shared secrets together so that any attacker must break both X25519 and CRYSTALS-Kyber to compute the shared secret."[^1] Hybrid with [X25519](/algorithms/x25519/). The specification's example parameter set is Crystals-Kyber-1024 (revision 2023-05-24, updated 2024-01-23); the parameter set in the apps is not named (checked 2026-12-05).[^3]
- It "protects messages exchanged on Signal against the threat of a future quantum computer" (recorded sessions) but "is not designed to provide protection against active quantum attackers."[^1][^3] Prekeys are signed with XEdDSA on curve25519, classical.[^3]
- 2023: Signal said it would "disable X3DH for new chats and require PQXDH for all new chats" after time for updates; whether it did is not stated (checked 2026-12-05).[^1]
- SPQR is "an additional regularly advancing post-quantum ratchet" whose output is mixed with the Double Ratchet's, giving "hybrid security"; "An attacker has to break both our elliptic curve and ML-KEM".[^2] It uses the ML-KEM Braid, built on an incremental ML-KEM 768 (specification 2025-02-21, updated 2025-09-26).[^2][^4] It gives post-quantum forward secrecy and post-compromise security for ongoing conversation.
- Rollout: new sessions are upgraded; SPQR downgrades if the peer lacks support, and the decision is locked after the first exchange. "Signal will eventually (once all clients support the new protocol) roll out a code change that enforces SPQR for all sessions, and that archives all sessions which don't yet have that protection."[^2]
- Server TLS configuration is not documented in the sources cited (checked 2026-12-05).

## Versions

| Change | Date | Source |
|---|---|---|
| PQXDH announced, supported in latest clients | 2023-09-19 |[^1] |
| PQXDH specification revision 3 | 2023-05-24, updated 2024-01-23 |[^3] |
| SPQR and Triple Ratchet announced, rolling out | 2025-10-02 |[^2] |
| ML-KEM Braid specification revision 1 | 2025-02-21, updated 2025-09-26 |[^4] |

- Client version numbers are not given in these sources.

## Vendor commitments

- 2023-09-19: disable X3DH for new chats and require PQXDH "in the coming months"; status not confirmed.[^1]
- 2025-10-02: enforce SPQR for all sessions "eventually"; "we'll eventually be able to say with confidence 'every message sent by Signal is protected by this.'" No date.[^2]
- PQXDH revision 3: "Post-quantum secure deniable mutual authentication is an open research problem which we hope to address with a future revision of this protocol."[^3]

## Proofs

```proof
signal-https
```

## References

[^1]: Signal, "Quantum Resistance and the Signal Protocol", 2023-09-19. https://signal.org/blog/pqxdh/ (accessed 2026-12-05)
[^2]: Signal, "Signal Protocol and Post-Quantum Ratchets", 2025-10-02. https://signal.org/blog/spqr/ (accessed 2026-12-05)
[^3]: Signal, "The PQXDH Key Agreement Protocol", revision 3. https://signal.org/docs/specifications/pqxdh/ (accessed 2026-12-05)
[^4]: Signal, "The ML-KEM Braid Protocol", revision 1. https://signal.org/docs/specifications/mlkembraid/ (accessed 2026-12-05)
