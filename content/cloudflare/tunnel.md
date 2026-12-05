---
title: Cloudflare Tunnel
description: The cloudflared connector and its connection to Cloudflare's network.
vendor: Cloudflare
website: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/
purl: pkg:github/cloudflare/cloudflared
reviewed: 2026-12-05
---

Cloudflare Tunnel connects a private server to Cloudflare through `cloudflared`, a connector that runs next to the server and dials out. `cloudflared` is the TLS client and Cloudflare is the server.

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default on connections that use the `quic` protocol, with fallback to classical if the connection fails.[^1][^2]
- Classical key agreement can be disabled by whoever runs `cloudflared`: the `--post-quantum` flag allows only post-quantum key agreement, with no fallback.[^1]
- Post-quantum key agreement is not supported when the tunnel uses the `http2` protocol.[^1]
- Authentication: classical. Cloudflare lists signatures for Tunnel as "Not yet".[^3]

## Cryptographic operations

### Tunnel connection

`cloudflared` opens an outbound [TLS 1.3](/protocols/tls-1.3/) connection to Cloudflare, over QUIC by default.

In the default mode the source code offers these groups, in order: X25519MLKEM768, `P256Kyber768Draft00` (a pre-standard hybrid kept "for backward compatibility"), then classical P-256 "as a fallback so peers without PQ support can still negotiate".[^2]

In strict mode, set by `--post-quantum`, only X25519MLKEM768 and `P256Kyber768Draft00` are offered.[^2]

### Authentication of the tunnel

Cloudflare's status table for Tunnel lists signatures as "Not yet".[^3] On 2026-12-03 Cloudflare wrote that Tunnel "tunnels your connection over post-quantum encryption today, and with post-quantum authentication soon".[^4]

### What the tunnel replaces

Traffic between Cloudflare and a server behind a tunnel travels inside the tunnel, so the origin-facing features on [Origin connections](/cloudflare/origin-connections/) do not apply: automatic key exchange excludes zones that connect through Tunnel, and Authenticated Origin Pulls is not compatible with it.[^5][^6] Cloudflare recommends Tunnel for origin servers that do not support post-quantum cryptography themselves.[^3]

## Versions

| Change | Version or date | Package URL | Source |
|---|---|---|---|
| `--post-quantum` flag added; opt-in, with pre-standard Kyber hybrids | 2022.9.1 | `pkg:github/cloudflare/cloudflared@2022.9.1` |[^7] |
| Post-quantum key agreement is the default on `quic`, with fallback | not stated | |[^1] |

The documentation describes the current default but does not say which release introduced it (checked 2026-12-05). The newest release on that date was 2026.12.0.[^8]

## Configuration

### Enabling PQC

Nothing to enable when the tunnel uses `quic`, which is the default protocol. "By default, Cloudflare Tunnel connections over `quic` are encrypted using post-quantum cryptography (PQC) but will fall back to non-PQ if there are issues connecting."[^1]

### Disabling classical algorithms

Possible, by the operator of `cloudflared`:

```
cloudflared tunnel run --post-quantum <UUID or NAME>
```

or set the environment variable `TUNNEL_POST_QUANTUM`. "If the `--post-quantum` flag is provided, `quic` connections are only allowed to use PQ key agreements, with no fallback to non-PQ."[^1]

For a tunnel run as a service from a configuration file, the 2022 announcement gives the equivalent setting as `post-quantum: true`.[^7]

"Post-quantum key agreements are not supported when using `http2` protocol."[^1] A tunnel forced to `http2` therefore uses classical key agreement.

## Vendor commitments

- **Authentication, made 2026-12-03.** Post-quantum authentication for Tunnel "soon"; the company-wide timeline in the same post gives 2027 Q2 for "post-quantum encrypted and authenticated TLS and SSH" on internal and customer-facing interfaces.[^4]

## References

[^1]: Cloudflare Docs, "Run parameters", `post-quantum`. https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/cloudflared-parameters/run-parameters/#post-quantum (accessed 2026-12-05).
[^2]: cloudflared source, `crypto/curves.go` at commit 60656a9. https://github.com/cloudflare/cloudflared/blob/60656a9c731ec9e4e74de1f93ff32c826cde05d4/crypto/curves.go (accessed 2026-12-05).
[^3]: Cloudflare Docs, "PQC in Cloudflare products". https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/ (accessed 2026-12-05).
[^4]: Cloudflare Blog, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027", 2026-12-03. https://blog.cloudflare.com/project-quantum-leap/ (accessed 2026-12-05).
[^5]: Cloudflare Docs, "Automatic key exchange to origins". https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/ (accessed 2026-12-05).
[^6]: Cloudflare Docs, "Authenticated Origin Pulls (mTLS)". https://developers.cloudflare.com/ssl/origin-configuration/authenticated-origin-pull/ (accessed 2026-12-05).
[^7]: Cloudflare Blog, post-quantum Cloudflare Tunnel announcement, 2022-10-03. https://blog.cloudflare.com/post-quantum-tunnel/ (accessed 2026-12-05). "cloudflared 2022.9.1 adds the --post-quantum flag".
[^8]: cloudflared releases. https://github.com/cloudflare/cloudflared/releases (accessed 2026-12-05).
