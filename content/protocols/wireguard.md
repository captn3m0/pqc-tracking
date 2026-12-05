---
title: WireGuard protocol
description: What the WireGuard handshake relies on, and the upstream post-quantum statements.
reviewed: 2026-12-05
---

## Summary

- The handshake is fixed: `Noise_IKpsk2_25519_ChaChaPoly_BLAKE2s`, with [Curve25519](/algorithms/x25519/) used "for ECDH"; key agreement and peer authentication are **classical**, and there is no algorithm negotiation (checked 2026-12-05).[^1]
- A post-quantum WireGuard v2 protocol is **planned**: on 2026-12-02 the maintainer wrote "I've already begun investigating updating the protocol for a WireGuard v2", with no release date.[^2]
- Nothing is standardised and no draft was found (checked 2026-12-05).

## Mitigation

The known-limitations page says: "The best bet for post-quantum security is to run a truly post-quantum handshake on top of WireGuard, and then insert that key into WireGuard's pre-shared key slot."[^3]

The maintainer wrote on 2026-12-02: "WireGuard has a 256-bit pre-shared key option. If you have the ability to use this, and you're worried about the implications of the various advances being made, you might consider using it."[^2]

Commands are on the [WireGuard software page](/software/wireguard/).

## References

[^1]: WireGuard, Protocol and Cryptography. https://www.wireguard.com/protocol/ (accessed 2026-12-05)
[^2]: J. Donenfeld, "Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries, and so forth", WireGuard mailing list, 2026-12-02. https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html (accessed 2026-12-05)
[^3]: WireGuard, Known Limitations, section "Post-Quantum Secrecy". https://www.wireguard.com/known-limitations/ (accessed 2026-12-05)
