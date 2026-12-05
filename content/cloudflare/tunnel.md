---
title: Cloudflare Tunnel
description: The cloudflared connector and its connection to Cloudflare's network.
vendor: Cloudflare
website: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/
purl: pkg:github/cloudflare/cloudflared
---

[Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/) connects a server to Cloudflare through an outbound connection made by the `cloudflared` program, so the server needs no public address.

On connections using the `quic` protocol, hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) key agreement is the default, with [fallback to classical if the connection fails](https://github.com/cloudflare/cloudflared/blob/60656a9c731ec9e4e74de1f93ff32c826cde05d4/crypto/curves.go). Whoever runs `cloudflared` can disable classical key agreement with the `--post-quantum` flag, which allows only [post-quantum key agreement with no fallback](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/cloudflared-parameters/run-parameters/#post-quantum). It is not supported when the tunnel uses the `http2` protocol. Authentication is classical, and Cloudflare lists signatures for Tunnel as ["Not yet"](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/).

{: .guidance }
> Run `cloudflared tunnel run --post-quantum <UUID or NAME>` (or set `TUNNEL_POST_QUANTUM`) so `quic` connections use only post-quantum key agreement.

{: .target }
> Post-quantum authentication for Tunnel "soon"; 2027 Q2 for post-quantum authenticated TLS and SSH on internal and customer-facing interfaces ([2026-12-03](https://blog.cloudflare.com/project-quantum-leap/)).

## Cryptographic operations

- **Tunnel connection:** `cloudflared` is the [TLS 1.3](/protocols/tls-1.3/) client, over QUIC by default. Default groups in order: X25519MLKEM768, `P256Kyber768Draft00` (pre-standard hybrid), [classical P-256](https://github.com/cloudflare/cloudflared/blob/60656a9c731ec9e4e74de1f93ff32c826cde05d4/crypto/curves.go) as fallback. `--post-quantum` drops P-256.
- **Authentication:** ["Not yet"](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/).
- **Origin features:** automatic key exchange excludes zones using Tunnel and [Authenticated Origin Pulls](https://developers.cloudflare.com/ssl/origin-configuration/authenticated-origin-pull/) is incompatible with it, so [Origin connections](/cloudflare/origin-connections/) [does not apply](https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/). Cloudflare recommends Tunnel for origins without post-quantum support.

## Versions

| Change | Version or date | Package URL | Source |
|---|---|---|---|
| `--post-quantum` flag added; opt-in, pre-standard Kyber hybrids | 2022.9.1 | `pkg:github/cloudflare/cloudflared@2022.9.1` | [announcement](https://blog.cloudflare.com/post-quantum-tunnel/) |
| Post-quantum key agreement default on `quic`, with fallback | not stated | | [docs](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/cloudflared-parameters/run-parameters/#post-quantum) |

The release that made it default is not stated; newest release on 2026-12-05 was [2026.12.0](https://github.com/cloudflare/cloudflared/releases).

## Configuration

- Enabling: nothing on `quic`, the [default protocol](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/cloudflared-parameters/run-parameters/#post-quantum).
- Disabling classical: `--post-quantum`; "`quic` connections are only allowed to use PQ key agreements, with no fallback to non-PQ." In a config file: [`post-quantum: true`](https://blog.cloudflare.com/post-quantum-tunnel/).
- A tunnel forced to `http2` uses classical key agreement.
