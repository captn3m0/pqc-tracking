---
title: Noise Protocol Framework
description: Where post-quantum key exchange fits into Noise handshakes, and which Noise users have moved.
alternate_urls: /noise-protocol, /noise-framework
---

The [Noise Protocol Framework](https://noiseprotocol.org/noise.html) is a recipe for building secure channel handshakes, and each protocol picks a named pattern such as `Noise_XX_25519_ChaChaPoly_SHA256`. Noise is "based on Diffie-Hellman key agreement": both the key exchange and the authentication of peers use [X25519](/x25519/) or X448, the only two DH functions the specification defines.

The current revision, 34 of 2018-07-11, has no post-quantum mechanism and no KEM. The academic [Post Quantum Noise](https://eprint.iacr.org/2022/539) paper (CCS 2022) converts Noise patterns to KEM-based ones, and an unofficial [`hfs` modifier](https://github.com/noiseprotocol/noise_hfs_spec) adds a KEM next to the DH function. Neither is part of the framework. Each protocol built on Noise has to adopt a post-quantum variant itself.

## Standardisation

| Document | Status | What it adds |
|---|---|---|
| [Noise specification, revision 34](https://noiseprotocol.org/noise.html) | {red}classical only, 2018-07-11 | DH functions `25519` and `448` |
| [KEM-based Hybrid Forward Secrecy for Noise](https://github.com/noiseprotocol/noise_hfs_spec) | {orange}unofficial/unstable, revision 1, 2018-11-17 | `hfs` modifier that adds a KEM to a handshake, so both the DH and the KEM must be broken |
| [Post Quantum Noise](https://eprint.iacr.org/2022/539) | {orange}research paper, 2022 | Patterns that use KEMs in place of DH |

## Implementations

| Protocol | Handshake | Post-quantum |
|---|---|---|
| [WireGuard](/wireguard-protocol/) | [`Noise_IKpsk2_25519_ChaChaPoly_BLAKE2s`](https://www.wireguard.com/protocol/) | {red}classical; a v2 protocol is under investigation, see the [WireGuard page](/wireguard-protocol/) |
| [Lightning](https://github.com/lightning/bolts/blob/master/08-transport.md) | `Noise_XK_secp256k1_ChaChaPoly_SHA256` | {red}classical |
| [libp2p](https://github.com/libp2p/specs/blob/master/noise/README.md) | `Noise_XX_25519_ChaChaPoly_SHA256` | {red}classical |
| [I2P ECIES](https://i2p.net/en/docs/specs/ecies-hybrid) | `Noise_IKhfselg2_25519+MLKEM<variant>_ChaChaPoly_SHA256` | {orange}hybrid with X25519 and `ML-KEM-768` recommended; "implementation, testing, and rollout in progress" |
| WhatsApp | listed as a [Noise user](https://noiseprotocol.org/) | {grey}not stated |
