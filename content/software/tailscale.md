---
title: Tailscale
description: Mesh VPN built on WireGuard with a hybrid ML-KEM-768 handshake between up-to-date clients since v1.106.
vendor: Tailscale
website: https://tailscale.com/
purl: pkg:github/tailscale/tailscale
reviewed: 2026-12-05
---

Tailscale joins devices into a private network (a tailnet). Traffic between devices uses [WireGuard](/software/wireguard/), a coordination server handles keys and policy, and DERP relay servers carry traffic when a direct path fails.[^4] The client repository is a Go module; see [Go](/software/go/).[^5][^6]

## Summary

- Device-to-device key agreement: hybrid [X25519](/algorithms/x25519/) plus ML-KEM-768, **default** between two devices that both run v1.106 or later. Released 2026-12-02. Older peers fall back to the standard, classical WireGuard handshake.[^1][^2][^3]
- Control plane (device to coordination server): a Noise-based protocol with X25519, **classical**. Tailscale says it "is working on adding post-quantum key exchange to this connection".[^1]
- Signatures are **classical**: Tailnet Lock uses Ed25519, and `tailscale cert` certificates use an ECDSA P-256 key.[^1]
- Tailscale does not use WireGuard's pre-shared key option: "you can't configure one".[^1]
- No setting to disable the classical part of the hybrid handshake is documented; the docs say no configuration is needed (checked 2026-12-05).[^1]

## Cryptographic operations

### Device-to-device tunnels

The data plane uses WireGuard.[^4] Standard WireGuard has no algorithm negotiation. The documentation explains that Tailscale ships the client on both ends, so it "can extend the handshake in its own WireGuard implementation".[^1]

The v1.106 handshake adds "an ephemeral ML-KEM-768 key agreement step" to the WireGuard handshake, and "any attacker would have to break both WireGuard and ML-KEM-768 to recover keys".[^2] This is hybrid key agreement. The changelog names the construction "Noise IKhfs".[^3]

`tailscale status --verbose` shows a `hybrid-pq` label, and `tailscale status --json` reports `"Protocol": "wg-v1-ts-pqh-v1"`, when a connection uses ML-KEM-768. This was added in v1.106.4 on 2026-12-03.[^3]

The data plane's symmetric encryption is not covered by this survey.

### Control plane

"Control plane communication, which includes key exchange and coordinating device connections, employs a custom Noise IK-based protocol with X25519 as described in RFC7748." It can run over plain TCP or be wrapped in TLS.[^4] Which TLS groups the TLS wrapper offers is not documented (checked 2026-12-05).

### DERP relays

Devices authenticate to DERP servers "using a NaCl box construction on top of TLS". DERP servers handle only packets that are already encrypted by WireGuard.[^4] Tailscale has not published post-quantum details for the DERP TLS connection (checked 2026-12-05).[^1][^4]

### Signatures and certificates

- Tailnet Lock signs node keys with Ed25519; no post-quantum signature is used yet.[^1]
- `tailscale cert` obtains certificates from Let's Encrypt for an ECDSA P-256 key generated on the device.[^1]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Hybrid ML-KEM-768 handshake between peers; v1.106.0 to v1.106.2 were release candidates for testing | 1.106.3 | 2026-12-02 | `pkg:github/tailscale/tailscale@v1.106.3` |[^3] |
| `hybrid-pq` shown in `tailscale status --verbose`; `Protocol` in `--json` | 1.106.4 | 2026-12-03 | `pkg:github/tailscale/tailscale@v1.106.4` |[^3] |

## Configuration

### Enabling PQC

Update every device in the tailnet to v1.106 or later. The documentation says "you don't need to change any configuration".[^1]

To check a connection:

```
tailscale status --verbose
tailscale status --json
```

### Disabling classical algorithms

Not possible as documented. The documentation describes the hybrid handshake as an addition to X25519 key exchange, and gives no setting that removes the X25519 part or that refuses a peer that falls back to the standard handshake (checked 2026-12-05).[^1][^2]

## Vendor commitments

- Undated documentation page, read 2026-12-05: the control plane connection uses classical X25519, and "Tailscale is working on adding post-quantum key exchange to this connection". No date is given.[^1] Open.

## Open work

- Post-quantum control plane key exchange: stated as in progress by Tailscale, not released (checked 2026-12-05).[^1]
- Post-quantum signatures for Tailnet Lock and for HTTPS certificates: no statement found (checked 2026-12-05).[^1]

## Distributions

Not verified.

## References

[^1]: Tailscale documentation, "Post-quantum cryptography". https://tailscale.com/docs/concepts/post-quantum-cryptography (accessed 2026-12-05)
[^2]: Tailscale blog, "Post-quantum key exchange in Tailscale v1.106", 2026-12-03. https://tailscale.com/blog/pqc-key-exchange (accessed 2026-12-05)
[^3]: Tailscale changelog, v1.106.3 (2026-12-02) and v1.106.4 (2026-12-03). https://tailscale.com/changelog (accessed 2026-12-05)
[^4]: Tailscale documentation, "Tailscale encryption". https://tailscale.com/kb/1504/encryption (accessed 2026-12-05)
[^5]: Tailscale source, `go.mod` at tag v1.106.4. https://github.com/tailscale/tailscale/blob/v1.106.4/go.mod (accessed 2026-12-05)
[^6]: Tailscale source, `README.md` ("contains the majority of Tailscale's open source code ... the `tailscaled` daemon"), `main` branch. https://github.com/tailscale/tailscale/blob/main/README.md (accessed 2026-12-05)
