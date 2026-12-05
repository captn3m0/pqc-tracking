---
title: Tailscale
description: Mesh VPN built on WireGuard with a hybrid ML-KEM-768 handshake between up-to-date clients since v1.106.
vendor: Tailscale
website: https://tailscale.com/
purl: pkg:github/tailscale/tailscale
---

[Tailscale](https://tailscale.com/) is a mesh VPN built on WireGuard.

Between two devices that both run v1.106 or later (released 2026-12-02), key agreement is a hybrid of [X25519](/algorithms/x25519/) and ML-KEM-768 by default. Older peers fall back to the classical WireGuard handshake.[^1][^2][^3] The control plane, between a device and the coordination server, uses a Noise-based protocol with X25519 and is classical. Tailscale says it "is working on adding post-quantum key exchange to this connection".[^1] Signatures are classical too: Tailnet Lock uses Ed25519 and `tailscale cert` uses an ECDSA P-256 key.[^1] Tailscale does not use WireGuard's pre-shared key option, and "you can't configure one". No setting to disable the classical part of the hybrid handshake is documented (checked 2026-12-05).[^1]

{: .guidance }
> Update every device in the tailnet to v1.106 or later; the documentation says "you don't need to change any configuration".[^1]

{: .blocked }
> Post-quantum key exchange on the control plane is stated as in progress by Tailscale with no date, and is not released (checked 2026-12-05).[^1]

## Cryptographic operations

- **Device-to-device tunnels** use [WireGuard](/software/wireguard/), which has no algorithm negotiation; Tailscale "can extend the handshake in its own WireGuard implementation".[^1][^4] v1.106 adds "an ephemeral ML-KEM-768 key agreement step" and "any attacker would have to break both WireGuard and ML-KEM-768 to recover keys" (hybrid; the changelog names it "Noise IKhfs").[^2][^3]
- `tailscale status --verbose` shows `hybrid-pq`, and `tailscale status --json` shows `"Protocol": "wg-v1-ts-pqh-v1"`, for ML-KEM-768 connections (v1.106.4, 2026-12-03).[^3]
- **Control plane**: "a custom Noise IK-based protocol with X25519 as described in RFC7748", over plain TCP or wrapped in TLS; the TLS groups offered are not documented (checked 2026-12-05).[^4]
- **DERP relays**: devices authenticate "using a NaCl box construction on top of TLS"; DERP sees only WireGuard-encrypted packets; no post-quantum details published for the DERP TLS connection (checked 2026-12-05).[^1][^4]
- **Signatures**: Tailnet Lock signs node keys with Ed25519; `tailscale cert` gets Let's Encrypt certificates for an ECDSA P-256 key generated on the device; no statement on post-quantum signatures (checked 2026-12-05).[^1]
- The client is a Go module; see [Go](/software/go/).[^5][^6]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Hybrid ML-KEM-768 handshake; v1.106.0 to v1.106.2 were release candidates | 1.106.3 | 2026-12-02 | `pkg:github/tailscale/tailscale@v1.106.3` |[^3] |
| `hybrid-pq` in `tailscale status --verbose`; `Protocol` in `--json` | 1.106.4 | 2026-12-03 | `pkg:github/tailscale/tailscale@v1.106.4` |[^3] |

## Configuration

### Enabling PQC

No configuration; check a connection with `tailscale status --verbose` or `tailscale status --json`.[^1]

### Disabling classical algorithms

Not possible as documented: no setting removes the X25519 part or refuses a peer that falls back to the standard handshake (checked 2026-12-05).[^1][^2]

## Vendor commitments

- Undated documentation page, read 2026-12-05: "Tailscale is working on adding post-quantum key exchange to this connection" (control plane); no date given. Open.[^1]

## Distributions

Not verified.

## References

[^1]: Tailscale documentation, "Post-quantum cryptography". https://tailscale.com/docs/concepts/post-quantum-cryptography (accessed 2026-12-05)
[^2]: Tailscale blog, "Post-quantum key exchange in Tailscale v1.106", 2026-12-03. https://tailscale.com/blog/pqc-key-exchange (accessed 2026-12-05)
[^3]: Tailscale changelog, v1.106.3 (2026-12-02) and v1.106.4 (2026-12-03). https://tailscale.com/changelog (accessed 2026-12-05)
[^4]: Tailscale documentation, "Tailscale encryption". https://tailscale.com/kb/1504/encryption (accessed 2026-12-05)
[^5]: Tailscale source, `go.mod` at tag v1.106.4. https://github.com/tailscale/tailscale/blob/v1.106.4/go.mod (accessed 2026-12-05)
[^6]: Tailscale source, `README.md` ("contains the majority of Tailscale's open source code ... the `tailscaled` daemon"), `main` branch. https://github.com/tailscale/tailscale/blob/main/README.md (accessed 2026-12-05)
