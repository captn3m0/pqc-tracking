---
title: Caddy
description: Web server and reverse proxy written in Go that takes its TLS from the Go standard library.
vendor: Caddy project
website: https://caddyserver.com/
purl: pkg:golang/github.com/caddyserver/caddy/v2
reviewed: 2026-12-05
---

Caddy is written in [Go](/software/go/) and uses the standard library's `crypto/tls`, not a system TLS library. The Go version a Caddy binary was built with decides which groups exist. Caddy additionally sets its own list of key agreement groups, so what it offers is decided by Caddy's code as well.

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/), clients to Caddy: the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is **default** from 2.10.0. Release notes: "Caddy now supports the standardized `x25519mlkem768` cryptographic group by default."[^1]
- Connections from Caddy to upstreams (`reverse_proxy`): `tls_curves` unset leaves the choice to Go's default, which includes X25519MLKEM768 from Go 1.24 (derived from source and Go's documentation).[^2][^3][^4]
- Classical groups **can be disabled** by the administrator with `curves` in the `tls` directive and `tls_curves` in the `reverse_proxy` HTTP transport.[^5][^6]
- [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/): not accepted as `curves` values; a request is open (checked 2026-12-05).[^7]
- Authentication (certificates Caddy obtains): `key_type` accepts `ed25519`, `p256`, `p384`, `rsa2048` and `rsa4096`; no [ML-DSA](/algorithms/ml-dsa/) value is documented (checked 2026-12-05).[^5]

## Cryptographic operations

### Client connections

Caddy is the TLS server. In the connection policy code, when no curves are configured, `cfg.CurvePreferences = defaultCurves`.[^2] In the 2.10.0 source:

```
var defaultCurves = []tls.CurveID{
	tls.X25519MLKEM768,
	tls.X25519,
	tls.CurveP256,
}
```

[^3] Key agreement is hybrid when the client offers X25519MLKEM768 and otherwise classical ([X25519](/algorithms/x25519/) or P-256). The `tls` directive's `curves` option "specifies the list of EC groups to support. It is recommended to not change the defaults." Supported values are `x25519mlkem768`, `x25519`, `secp256r1`, `secp384r1` and `secp521r1`; `x25519mlkem768` is labelled "(PQC)". [^5]

Because Caddy sets `CurvePreferences` explicitly, an issue opened on 2026-12-03 asking Caddy to support X25519MLKEM768 was closed within hours after a reader pointed out that the map in `values.go` used for the list already includes it.[^7]

### Connections to upstream servers

Caddy is the TLS client. `tls_curves` "is a list of elliptic curves to support for the upstream connection", with the same five values, and "an unknown name is a configuration error".[^6] In the source at the commit that added the group, curve preferences are only set when `Curves` is non-empty, so an unset `tls_curves` leaves Go's client default.[^4] Go's documentation: "From Go 1.24, the default includes the X25519MLKEM768 hybrid post-quantum key exchange. To disable it, set CurvePreferences explicitly or use the GODEBUG=tlsmlkem=0 environment variable."[^8]

### Certificates

Certificates Caddy obtains through ACME use `key_type` (`ed25519`, `p256`, `p384`, `rsa2048`, `rsa4096`).[^5] Authentication is classical.

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `tls_curves` option on the `reverse_proxy` HTTP transport: "TLS curves can now be configured (potential preparation for post-quantum)" | v2.8.0, 2024-05-29 | `pkg:golang/github.com/caddyserver/caddy/v2@v2.8.0` |[^14] |
| Pre-standard `X25519Kyber768Draft00` added behind a build tag | v2.7.5, 2023-10-11 | `pkg:golang/github.com/caddyserver/caddy/v2@v2.7.5` |[^15] |
| `x25519mlkem768` default; builds on Go 1.24 (`go 1.24` in `go.mod`) | v2.10.0, 2025-04-18 | `pkg:golang/github.com/caddyserver/caddy/v2@v2.10.0` |[^1][^9] |
| Go 1.26 is the minimum version to build Caddy | v2.11.6, 2026-10-01 | `pkg:golang/github.com/caddyserver/caddy/v2@v2.11.6` |[^16] |
| Unknown `curves` names become configuration errors; release builds use Go 1.27 | v2.11.8, 2026-11-04 | `pkg:golang/github.com/caddyserver/caddy/v2@v2.11.8` |[^17] |

## Configuration

### Enabling PQC

None needed on v2.10.0 or later; the default list includes `x25519mlkem768`. A configuration that sets `curves` replaces the default, so include the group if it is set:

```
tls {
	curves x25519mlkem768 x25519 secp256r1
}
```

[^5]

### Disabling classical algorithms

For client connections and for upstream connections respectively:

```
tls {
	curves x25519mlkem768
}

reverse_proxy backend:443 {
	transport http {
		tls
		tls_curves x25519mlkem768
	}
}
```

Both options are documented for the five names above.[^5][^6] Clients or upstreams that do not offer X25519MLKEM768 cannot complete a handshake. The hybrid group is the only post-quantum name Caddy accepts today (checked 2026-12-05).[^7]

## Open work

- caddyserver/caddy issue 8496, opened 2026-12-03: add `secp256r1mlkem768` and `secp384r1mlkem1024` to the accepted names, with no change to the defaults; open. The same thread says pull request 8497 adds both names and is "waiting for review".[^7]
- Logging the negotiated group: issue 8065 (opened 2026-09-25) asks for a `{http.request.tls.curve}` placeholder and an access-log field; pull request 8407 is open. A commenter says an earlier equivalent change "was approved for v2.12.0".[^10][^11]
- Go's TLS 1.3 cipher suite list is not configurable; a maintainer in issue 8496 said it "is not something Caddy can fix on its own". Symmetric ciphers are out of scope for this page.[^7]

## Distributions

Checked 2026-12-05.

| Image | Caddy | Built on | Source |
|---|---|---|---|
| Docker official `caddy:2.11-alpine` | v2.11.9 | `alpine:3.24`; downloads the upstream release binary and verifies its checksum |[^12] |
| Docker builder image | v2.11.9 | `golang:1.27-alpine3.24` with xcaddy |[^13] |

The binary is statically built Go code; Alpine's OpenSSL is not involved in its TLS. Release builds use Go 1.27 from v2.11.8.[^17]

## References

[^1]: Caddy v2.10.0 release notes, 2025-04-18. https://github.com/caddyserver/caddy/releases/tag/v2.10.0 (accessed 2026-12-05)
[^2]: caddyserver/caddy, `modules/caddytls/connpolicy.go` at commit 172136a (commit "caddytls: Support post-quantum key exchange mechanism X25519MLKEM768"). https://github.com/caddyserver/caddy/blob/172136a0a0f6aa47be4eab3727fa2482d7af6617/modules/caddytls/connpolicy.go (accessed 2026-12-05)
[^3]: caddyserver/caddy, `modules/caddytls/values.go` at tag v2.10.0. https://github.com/caddyserver/caddy/blob/v2.10.0/modules/caddytls/values.go (accessed 2026-12-05)
[^4]: caddyserver/caddy, `modules/caddyhttp/reverseproxy/httptransport.go` at commit 172136a. https://github.com/caddyserver/caddy/blob/172136a0a0f6aa47be4eab3727fa2482d7af6617/modules/caddyhttp/reverseproxy/httptransport.go (accessed 2026-12-05)
[^5]: Caddy documentation, tls directive. https://caddyserver.com/docs/caddyfile/directives/tls (accessed 2026-12-05)
[^6]: Caddy documentation, reverse_proxy directive. https://caddyserver.com/docs/caddyfile/directives/reverse_proxy (accessed 2026-12-05)
[^7]: caddyserver/caddy issue 8496, caddytls: add secp256r1mlkem768 and secp384r1mlkem1024 curve names, 2026-12-03; and issue 8494, Support post-quantum algorithms, 2026-12-03. https://github.com/caddyserver/caddy/issues/8496 and https://github.com/caddyserver/caddy/issues/8494 (accessed 2026-12-05)
[^8]: Go documentation, `GODEBUG` history: "Go 1.24 enabled the post-quantum key exchange mechanism X25519MLKEM768 by default. The default can be reverted using the tlsmlkem setting." https://go.dev/doc/godebug (accessed 2026-12-05)
[^9]: caddyserver/caddy, `go.mod` at tag v2.10.0. https://raw.githubusercontent.com/caddyserver/caddy/v2.10.0/go.mod (accessed 2026-12-05)
[^10]: caddyserver/caddy issue 8065, Expose the negotiated TLS key exchange (curve) as a placeholder and access-log field, 2026-09-25. https://github.com/caddyserver/caddy/issues/8065 (accessed 2026-12-05)
[^11]: caddyserver/caddy pull request 8407, caddyhttp: expose negotiated TLS curve as placeholder and log field. https://github.com/caddyserver/caddy/pull/8407 (accessed 2026-12-05)
[^12]: caddyserver/caddy-docker, `2.11/alpine/Dockerfile` at commit 366249a. https://github.com/caddyserver/caddy-docker/blob/366249a1b454ae9a22a58e864e47e8fbc19a9586/2.11/alpine/Dockerfile (accessed 2026-12-05)
[^13]: caddyserver/caddy-docker, `2.11/builder/Dockerfile` at commit 366249a. https://github.com/caddyserver/caddy-docker/blob/366249a1b454ae9a22a58e864e47e8fbc19a9586/2.11/builder/Dockerfile (accessed 2026-12-05)
[^14]: Caddy v2.8.0 release notes, 2024-05-29. https://github.com/caddyserver/caddy/releases/tag/v2.8.0 (accessed 2026-12-05)
[^15]: Caddy v2.7.5 release notes, 2023-10-11. https://github.com/caddyserver/caddy/releases/tag/v2.7.5 (accessed 2026-12-05)
[^16]: Caddy v2.11.6 release notes, 2026-10-01. https://github.com/caddyserver/caddy/releases/tag/v2.11.6 (accessed 2026-12-05)
[^17]: Caddy v2.11.8 release notes, 2026-11-04. https://github.com/caddyserver/caddy/releases/tag/v2.11.8 (accessed 2026-12-05)
