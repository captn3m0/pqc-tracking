---
title: Caddy
description: Web server and reverse proxy written in Go that takes its TLS from the Go standard library.
vendor: Caddy project
website: https://caddyserver.com/
purl: pkg:golang/github.com/caddyserver/caddy/v2
---

[Caddy](https://caddyserver.com/) is a web server and reverse proxy written in [Go](/software/go/). It takes its TLS from the Go standard library.

For clients connecting to Caddy, the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) has been the default in [TLS 1.3](/protocols/tls-1.3/) since 2.10.0; [the release notes say](https://github.com/caddyserver/caddy/releases/tag/v2.10.0) "Caddy now supports the standardized `x25519mlkem768` cryptographic group by default". For upstream connections made by `reverse_proxy`, Go's default applies when `tls_curves` is unset. That default includes X25519MLKEM768 from Go 1.24, as derived from the source and [Go's documentation](https://github.com/caddyserver/caddy/blob/172136a0a0f6aa47be4eab3727fa2482d7af6617/modules/caddytls/connpolicy.go). The administrator can drop classical groups with `curves` in the `tls` directive and `tls_curves` in the [`reverse_proxy` transport](https://caddyserver.com/docs/caddyfile/directives/tls). [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) are not accepted as `curves` values, and a request for [them is open](https://github.com/caddyserver/caddy/issues/8496). For certificates Caddy obtains, `key_type` takes `ed25519`, `p256`, `p384`, `rsa2048` and `rsa4096`, with no [ML-DSA](/algorithms/ml-dsa/) value documented.

{: .guidance }
> To require the hybrid group, set `curves x25519mlkem768` in the `tls` directive and `tls_curves x25519mlkem768` in the `reverse_proxy` transport.

## Cryptographic operations

- **Client connections** (Caddy is the TLS server): with no curves configured, [`cfg.CurvePreferences = defaultCurves`](https://github.com/caddyserver/caddy/blob/172136a0a0f6aa47be4eab3727fa2482d7af6617/modules/caddytls/connpolicy.go); in 2.10.0 that is `tls.X25519MLKEM768`, `tls.X25519`, [`tls.CurveP256`](https://github.com/caddyserver/caddy/blob/v2.10.0/modules/caddytls/values.go). Key agreement is hybrid if the client offers X25519MLKEM768, otherwise classical ([X25519](/algorithms/x25519/) or P-256).
- The `tls` directive's `curves` option "specifies the list of EC groups to support. It is recommended to not change the defaults." Values: `x25519mlkem768` (labelled "(PQC)"), `x25519`, `secp256r1`, `secp384r1`, [`secp521r1`](https://caddyserver.com/docs/caddyfile/directives/tls).
- An issue opened 2026-12-03 asking for X25519MLKEM768 support was closed within hours after a reader pointed out that the map in `values.go` [already includes](https://github.com/caddyserver/caddy/issues/8496) it.
- **Upstream connections** (Caddy is the TLS client): [`tls_curves`](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy) "is a list of elliptic curves to support for the upstream connection", same five values; "an unknown name is a configuration error". Curve preferences are set only when `Curves` is non-empty, so unset leaves [Go's client default](https://github.com/caddyserver/caddy/blob/172136a0a0f6aa47be4eab3727fa2482d7af6617/modules/caddyhttp/reverseproxy/httptransport.go). [Go](https://go.dev/doc/godebug): "From Go 1.24, the default includes the X25519MLKEM768 hybrid post-quantum key exchange. To disable it, set CurvePreferences explicitly or use the GODEBUG=tlsmlkem=0 environment variable."
- **Certificates**: ACME certificates use `key_type`; authentication is classical.

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| Pre-standard `X25519Kyber768Draft00` behind a build tag | v2.7.5, 2023-10-11 | `pkg:golang/github.com/caddyserver/caddy/v2@v2.7.5` | [release notes](https://github.com/caddyserver/caddy/releases/tag/v2.7.5) |
| `tls_curves` on `reverse_proxy` HTTP transport: "TLS curves can now be configured (potential preparation for post-quantum)" | v2.8.0, 2024-05-29 | `pkg:golang/github.com/caddyserver/caddy/v2@v2.8.0` | [release notes](https://github.com/caddyserver/caddy/releases/tag/v2.8.0) |
| `x25519mlkem768` default; builds on Go 1.24 | v2.10.0, 2025-04-18 | `pkg:golang/github.com/caddyserver/caddy/v2@v2.10.0` | [release notes](https://github.com/caddyserver/caddy/releases/tag/v2.10.0) |
| Go 1.26 is the minimum version to build | v2.11.6, 2026-10-01 | `pkg:golang/github.com/caddyserver/caddy/v2@v2.11.6` | [release notes](https://github.com/caddyserver/caddy/releases/tag/v2.11.6) |
| Unknown `curves` names become configuration errors; release builds use Go 1.27 | v2.11.8, 2026-11-04 | `pkg:golang/github.com/caddyserver/caddy/v2@v2.11.8` | [release notes](https://github.com/caddyserver/caddy/releases/tag/v2.11.8) |

## Configuration

- Enable: nothing on v2.10.0 or later; setting `curves` replaces the default, so [include the group](https://caddyserver.com/docs/caddyfile/directives/tls):

```
tls {
	curves x25519mlkem768 x25519 secp256r1
}
```

- Disable classical (clients and upstreams not offering X25519MLKEM768 cannot handshake; the hybrid is the only [post-quantum name accepted](https://github.com/caddyserver/caddy/issues/8496)):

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

## Open work

- [Issue 8496](https://github.com/caddyserver/caddy/issues/8496) (2026-12-03): add `secp256r1mlkem768` and `secp384r1mlkem1024`; pull request 8497 is "waiting for review".
- [Issue 8065](https://github.com/caddyserver/caddy/issues/8065) (2026-09-25) asks for a `{http.request.tls.curve}` placeholder; pull request 8407 is open; a commenter says an earlier change "was approved for v2.12.0".
- Go's TLS 1.3 cipher suite list is not configurable; a maintainer: "is not something Caddy can fix on its own".

## Distributions

| Image | Caddy | Built on | Source |
|---|---|---|---|
| Docker official `caddy:2.11-alpine` | v2.11.9 | `alpine:3.24`; downloads the upstream release binary and verifies its checksum | [docs](https://github.com/caddyserver/caddy-docker/blob/366249a1b454ae9a22a58e864e47e8fbc19a9586/2.11/alpine/Dockerfile) |
| Docker builder image | v2.11.9 | `golang:1.27-alpine3.24` with xcaddy | [docs](https://github.com/caddyserver/caddy-docker/blob/366249a1b454ae9a22a58e864e47e8fbc19a9586/2.11/builder/Dockerfile) |

The binary is statically built Go; Alpine's OpenSSL is not involved in its TLS. Release builds use Go 1.27 from [v2.11.8](https://github.com/caddyserver/caddy/releases/tag/v2.11.8).
