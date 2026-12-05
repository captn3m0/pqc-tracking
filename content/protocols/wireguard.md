---
title: WireGuard protocol
description: What the WireGuard handshake itself allows for post-quantum algorithms.
reviewed: 2026-12-05
---

## Summary

- The WireGuard handshake is fixed. Its name is `Noise_IKpsk2_25519_ChaChaPoly_BLAKE2s`, and [Curve25519](/algorithms/x25519/) is used "for ECDH".[^1]
- Key agreement and peer authentication are classical. No post-quantum key agreement or signature is part of the protocol (checked 2026-12-05).[^1]
- The protocol has an optional 256-bit pre-shared key that is mixed into the handshake. The protocol page describes it as an "additional layer of symmetric-key crypto" for "post-quantum resistance".[^1]
- Nothing is standardised and nothing is a named draft. On 2026-12-02 the maintainer wrote that he has "already begun investigating updating the protocol for a WireGuard v2".[^2]

Implementation detail, including tooling and commands, is on the [WireGuard software page](/software/wireguard/).

## Where public-key cryptography is used

### Key agreement

Peers run a Noise IK handshake with static Curve25519 keys and derive session keys. This is the part exposed to recording traffic now and decrypting it later.[^1]

### Peer authentication

A peer is identified by its static Curve25519 public key, which the other side has configured.[^1]

### Certificate chain

None is described in the protocol; peers are identified by keys.[^1]

### Stored signatures

None.

## Post-quantum options

### Key agreement

Nothing standardised and no draft was found (checked 2026-12-05). The project's known-limitations page says: "The best bet for post-quantum security is to run a truly post-quantum handshake on top of WireGuard, and then insert that key into WireGuard's pre-shared key slot."[^3] The maintainer's message of 2026-12-02 repeats this: run "a variety of PQ key exchanges ... through an established WireGuard tunnel, and then pop the result into the pre-shared key slot".[^2] That key agreement is outside WireGuard and is not part of the protocol.

### Pre-shared key

The pre-shared key is symmetric. "When pre-shared key mode is not in use, the pre-shared key value used below is assumed to be an all-zero string of 32 bytes."[^1] The maintainer's message says that if the key is shared out of band, protocol strength "comes down to breaking that 256-bit ChaCha20 key ... rather than any asymmetric primitive".[^2]

### Peer authentication

Nothing standardised and no draft was found (checked 2026-12-05).

## Downgrade and enforcement

The protocol has no algorithm negotiation, so there is nothing to downgrade. The paper says WireGuard "intentionally lacks cipher and protocol agility".[^4] A change of primitives needs a new protocol version; the maintainer describes the design as "versioned crypto" and calls it "certainly challenging" to preserve WireGuard's properties with current post-quantum primitives.[^2] The classical handshake cannot be turned off, because it is the only handshake.[^1]

## Implementations

- [WireGuard](/software/wireguard/): upstream tooling and the `PresharedKey` setting.

## References

[^1]: WireGuard, Protocol and Cryptography. https://www.wireguard.com/protocol/ (accessed 2026-12-05)
[^2]: J. Donenfeld, "Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries, and so forth", WireGuard mailing list, 2026-12-02. https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html (accessed 2026-12-05)
[^3]: WireGuard, Known Limitations, section "Post-Quantum Secrecy". https://www.wireguard.com/known-limitations/ (accessed 2026-12-05)
[^4]: J. Donenfeld, "WireGuard: Next Generation Kernel Network Tunnel", draft revision e2da747, 2020-06-01. https://www.wireguard.com/papers/wireguard.pdf (accessed 2026-12-05)
