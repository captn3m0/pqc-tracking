---
title: WireGuard
description: VPN with a fixed X25519 handshake; no post-quantum key agreement, with a 256-bit pre-shared key as the upstream mitigation.
vendor: WireGuard
website: https://www.wireguard.com/
purl: pkg:generic/wireguard
---

[WireGuard](https://www.wireguard.com/) is a VPN with a fixed handshake. Every handshake uses [X25519](/algorithms/x25519/) for key agreement and peer authentication, with no negotiation and no setting to change it.[^1]

That makes WireGuard classical (checked 2026-12-05). A post-quantum WireGuard v2 protocol is planned: on 2026-12-02 the maintainer wrote "I've already begun investigating updating the protocol for a WireGuard v2", with no release date.[^2] Until then, upstream's suggested mitigation is the optional 256-bit pre-shared key described below.

{: .progress }
> 2026-12-02: "this is to inform you that things are in the works"; no WireGuard v2 specification or date is published.[^2]

## Mitigation

If you can share a key with each peer out of band, set a 256-bit pre-shared key on every peer. The maintainer's guidance on 2026-12-02 was:[^2]

> WireGuard has a 256-bit pre-shared key option. If you have the ability to use this, and you're worried about the implications of the various advances being made, you might consider using it. If you can actually pre-share a key over a secure offline means, the security of the WireGuard protocol comes down to breaking that 256-bit ChaCha20 key, which isn't going to happen, rather than any asymmetric primitive.

The quotation above depends on a key shared "over a secure offline means". If that is not possible, the maintainer's alternative is to "run a variety of PQ key exchanges ... through an established WireGuard tunnel, and then pop the result into the pre-shared key slot".[^2] The known-limitations page says the same: "The best bet for post-quantum security is to run a truly post-quantum handshake on top of WireGuard, and then insert that key into WireGuard's pre-shared key slot."[^3] Mullvad documents this for its VPN: its "Quantum-resistant tunnel" setting negotiates the pre-shared key with Classic McEliece and ML-KEM-1024 ("The default value is cme-mlkem").[^5]

Generate the key with `wg genpsk`, which "Generates a random preshared key in base64", and set it for each peer.[^4]

```
wg genpsk > peer.psk
wg set wg0 peer <base64-public-key> preshared-key peer.psk
```

In a configuration file the per-peer setting is `PresharedKey`, which "adds an additional layer of symmetric-key cryptography to be mixed into the already existing public-key cryptography, for post-quantum resistance".[^4]

The pre-shared key does not remove X25519 from the handshake. See the [WireGuard protocol](/protocols/wireguard/) page for the construction, and [Tailscale](/software/tailscale/) for a product that extends it.

## References

[^1]: WireGuard, Protocol and Cryptography. https://www.wireguard.com/protocol/ (accessed 2026-12-05)
[^2]: J. Donenfeld, "Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries, and so forth", WireGuard mailing list, 2026-12-02. https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html (accessed 2026-12-05)
[^3]: WireGuard, Known Limitations, section "Post-Quantum Secrecy". https://www.wireguard.com/known-limitations/ (accessed 2026-12-05)
[^4]: wg(8), wireguard-tools source. https://git.zx2c4.com/wireguard-tools/plain/src/man/wg.8 (accessed 2026-12-05)
[^5]: Mullvad VPN, "Quantum-resistant tunnels with WireGuard", last updated 2026-10-13. https://mullvad.net/en/help/quantum-resistant-tunnels-with-wireguard (accessed 2026-12-05)
