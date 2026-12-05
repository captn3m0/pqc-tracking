---
title: Tailscale
description: Mesh VPN built on WireGuard with a hybrid ML-KEM-768 handshake between up-to-date clients since v1.106.
vendor: Tailscale
website: https://tailscale.com/
purl: pkg:github/tailscale/tailscale
---

[Tailscale](https://tailscale.com/) is a mesh VPN built on WireGuard.

Between two devices that both run v1.106 or later (released 2026-12-02), key agreement is a hybrid of [X25519](/algorithms/x25519/) and ML-KEM-768 by default. Older peers fall back to the [classical WireGuard handshake](https://tailscale.com/blog/pqc-key-exchange). The control plane, between a device and the coordination server, uses a Noise-based protocol with X25519 and is classical. [Tailscale says](https://tailscale.com/docs/concepts/post-quantum-cryptography) it "is working on adding post-quantum key exchange to this connection". Signatures are classical too: Tailnet Lock uses Ed25519 and `tailscale cert` uses an ECDSA P-256 key. Tailscale does not use WireGuard's pre-shared key option, and "you can't configure one". No setting to disable the classical part of the hybrid handshake is documented.

{: .guidance }
> Update every device in the tailnet to v1.106 or later; the documentation says "you don't need to change any configuration".

{: .blocked }
> Post-quantum key exchange on the control plane is stated as in progress by Tailscale with no date, and is not released.

## Cryptographic operations

- **Device-to-device tunnels** use [WireGuard](/software/wireguard/), which has no algorithm negotiation; [Tailscale](https://tailscale.com/docs/concepts/post-quantum-cryptography) "can extend the handshake in its own WireGuard implementation". v1.106 adds "an ephemeral ML-KEM-768 key agreement step" and "any attacker would have to break both WireGuard and ML-KEM-768 to recover keys" (hybrid; [the changelog](https://tailscale.com/blog/pqc-key-exchange) names it "Noise IKhfs").
- `tailscale status --verbose` shows `hybrid-pq`, and `tailscale status --json` shows `"Protocol": "wg-v1-ts-pqh-v1"`, for ML-KEM-768 connections (v1.106.4, [2026-12-03](https://tailscale.com/changelog)).
- **Control plane**: "[a custom Noise IK-based protocol](https://tailscale.com/kb/1504/encryption) with X25519 as described in RFC7748", over plain TCP or wrapped in TLS; the TLS groups offered are not documented.
- **DERP relays**: devices authenticate "using a NaCl box construction on top of TLS"; DERP sees only WireGuard-encrypted packets; no post-quantum details published for the DERP TLS connection.
- **Signatures**: Tailnet Lock signs node keys with Ed25519; `tailscale cert` gets Let's Encrypt certificates for an ECDSA P-256 key generated on the device; no statement on post-quantum signatures.
- [The client is a Go module](https://github.com/tailscale/tailscale/blob/v1.106.4/go.mod); see [Go](/software/go/).

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Hybrid ML-KEM-768 handshake; v1.106.0 to v1.106.2 were release candidates | 1.106.3 | 2026-12-02 | `pkg:github/tailscale/tailscale@v1.106.3` | [release notes](https://tailscale.com/changelog) |
| `hybrid-pq` in `tailscale status --verbose`; `Protocol` in `--json` | 1.106.4 | 2026-12-03 | `pkg:github/tailscale/tailscale@v1.106.4` | [release notes](https://tailscale.com/changelog) |

## Configuration

### Enabling PQC

No configuration; check a connection with `tailscale status --verbose` or [`tailscale status --json`](https://tailscale.com/docs/concepts/post-quantum-cryptography).

### Disabling classical algorithms

Not possible as documented: no setting removes the X25519 part or refuses a peer that falls back to the [standard handshake](https://tailscale.com/blog/pqc-key-exchange).

## Vendor commitments

- Undated documentation page, read 2026-12-05: "Tailscale is working on adding post-quantum key exchange to this connection" (control plane); no date given. Open.

## Distributions

Not verified.
