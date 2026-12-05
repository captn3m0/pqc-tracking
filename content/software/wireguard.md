---
title: WireGuard
description: VPN with a fixed X25519 handshake; no post-quantum key agreement, with a 256-bit pre-shared key as the upstream mitigation.
vendor: WireGuard
website: https://www.wireguard.com/
purl: pkg:generic/wireguard
---

[WireGuard](https://www.wireguard.com/) is a VPN with a [fixed handshake](https://www.wireguard.com/protocol/). Every handshake uses [X25519](/algorithms/x25519/) for key agreement and peer authentication, with no negotiation and no setting to change it.

That makes WireGuard classical. A post-quantum WireGuard v2 protocol is planned: on 2026-12-02 the maintainer wrote "I've already begun investigating updating the protocol for a WireGuard v2", with no release date. Until then, upstream's suggested mitigation is the optional 256-bit pre-shared key described below.

{: .progress }
> 2026-12-02: "this is to inform you that things are in the works"; no WireGuard v2 specification or date is published.

## Mitigation

If you can share a key with each peer out of band, set a 256-bit pre-shared key on every peer. The maintainer's guidance on [2026-12-02](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html) was:

> WireGuard has a 256-bit pre-shared key option. If you have the ability to use this, and you're worried about the implications of the various advances being made, you might consider using it. If you can actually pre-share a key over a secure offline means, the security of the WireGuard protocol comes down to breaking that 256-bit ChaCha20 key, which isn't going to happen, rather than any asymmetric primitive.

The quotation above depends on a key shared "over a secure offline means". If that is not possible, the maintainer's alternative is to "run a variety of PQ key exchanges ... through an established WireGuard tunnel, and then pop the result into the pre-shared key slot". The [known-limitations page says the same](https://www.wireguard.com/known-limitations/): "The best bet for post-quantum security is to run a truly post-quantum handshake on top of WireGuard, and then insert that key into WireGuard's pre-shared key slot." [Mullvad documents](https://mullvad.net/en/help/quantum-resistant-tunnels-with-wireguard) this for its VPN: its "Quantum-resistant tunnel" setting negotiates the pre-shared key with Classic McEliece and ML-KEM-1024 ("The default value is cme-mlkem"). [Rosenpass](https://rosenpass.eu/) is a separate open source tool that does the same for any WireGuard setup: it runs a post-quantum key exchange alongside the tunnel and feeds the result into the pre-shared key.

Generate the key with [`wg genpsk`](https://git.zx2c4.com/wireguard-tools/plain/src/man/wg.8), which "Generates a random preshared key in base64", and set it for each peer.

```
wg genpsk > peer.psk
wg set wg0 peer <base64-public-key> preshared-key peer.psk
```

In a configuration file the per-peer setting is [`PresharedKey`](https://git.zx2c4.com/wireguard-tools/plain/src/man/wg.8), which "adds an additional layer of symmetric-key cryptography to be mixed into the already existing public-key cryptography, for post-quantum resistance".

The pre-shared key does not remove X25519 from the handshake. See the [WireGuard protocol](/protocols/wireguard/) page for the construction, and [Tailscale](/software/tailscale/) for a product that extends it.
