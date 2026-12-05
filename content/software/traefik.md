---
title: Traefik
description: Reverse proxy and ingress controller written in Go that takes its TLS from the Go standard library.
vendor: Traefik Labs
website: https://traefik.io/
purl: pkg:golang/github.com/traefik/traefik/v3
reviewed: 2026-12-05
---

Traefik Proxy is a reverse proxy and Kubernetes ingress controller. It terminates TLS with the Go standard library: "Traefik terminates TLS with the Go standard library, and its defaults follow the Go defaults."[^1] The groups on offer therefore depend on the Go version Traefik is built with; see [Go](/software/go/).

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): with no `curvePreferences` set, Traefik uses the Go defaults, which include the hybrid groups [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) for TLS 1.3 clients that offer them. This is the **default**.[^1][^2]
- The pure group `MLKEM1024` (no classical component) is **available** only when listed in `curvePreferences`.[^2]
- Classical groups **can be disabled** by the administrator with the `curvePreferences` TLS option; listing only hybrid groups refuses clients that do not offer one. Setting the option replaces the defaults, and from 3.8.1 Traefik logs a warning when the list has no post-quantum group.[^1][^2][^3]
- Connections from Traefik to backends offer the hybrid groups to TLS 1.3 backends; "the key exchange offered to the backends is not configurable".[^1]
- Authentication: Traefik serves ML-DSA certificates, with the private key in the PKCS #8 seed format. Clients without ML-DSA support cannot connect to those.[^1]

## Cryptographic operations

### Client connections (entry points)

Traefik is the TLS server. Defaults are TLS 1.2 minimum, TLS 1.3 maximum, and a key exchange order of "Post-quantum hybrids (`X25519MLKEM768`, `SecP256r1MLKEM768`, `SecP384r1MLKEM1024`), then `X25519`, `CurveP256`, `CurveP384`, `CurveP521`".[^1]

The documentation says `X25519MLKEM768` "is in the Go defaults since Go 1.24, and `SecP256r1MLKEM768` and `SecP384r1MLKEM1024` since Go 1.26." Post-quantum key exchange is only available with TLS 1.3.[^1] Go ignores the order of the `curvePreferences` list and uses its own preference order.[^2]

### Server certificates

The certificate signature authenticates the server. The documentation says RSA and ECDSA certificates are not exposed to "harvest now, decrypt later", and that "Traefik also serves post-quantum ML-DSA certificates". See [ML-DSA](/algorithms/ml-dsa/). Public certificate authorities do not issue ML-DSA certificates yet, per the same page, so they need a private certificate authority.[^1]

### Connections to backends

Traefik is the TLS client. It "connects to the backends over TLS with the Go defaults for the key exchange" and offers hybrid groups to backends that support TLS 1.3.[^1]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| `X25519MLKEM768` accepted as a `curvePreferences` name; `go.mod` moves to Go 1.24.0 | 3.5.0 | 2025-07-23 | `pkg:golang/github.com/traefik/traefik/v3@v3.5.0` |[^4][^5] |
| Post-quantum names accepted in `curvePreferences`, warning when none is set | 3.8.1 | 2026-12-04 | `pkg:golang/github.com/traefik/traefik/v3@v3.8.1` |[^4] |
| Same change, backported | 3.7.21 | 2026-12-04 | `pkg:golang/github.com/traefik/traefik/v3@v3.7.21` |[^4] |
| Same change, backported | 2.11.65 | 2026-12-04 | `pkg:golang/github.com/traefik/traefik/v2@v2.11.65` |[^4] |

The 3.8.1 pull request says: "As only classical curves were accepted, any TLS option setting `curvePreferences` lost post-quantum protection against \"harvest now, decrypt later\" attacks." It allows the hybrids `X25519MLKEM768`, `SecP256r1MLKEM768`, `SecP384r1MLKEM1024` and the pure `MLKEM1024`.[^6] The 3.5.0 pull request registered only `X25519MLKEM768`; it states "No behavioral changes occur unless the new curve is explicitly configured in TLS."[^5] The two pull requests are worded differently about what was accepted before 3.8.1; this page reports both.

Which Go toolchain each release binary was built with was not checked. The Go defaults apply to the toolchain used for the build (checked 2026-12-05; only `go.mod` of 3.5.0 was read, which says `go 1.24.0`).[^7]

## Configuration

### Enabling PQC

Nothing is needed when `curvePreferences` is unset. A TLS option that sets `curvePreferences` to classical names only replaces the defaults; delete the option or add hybrid names. From 3.8.1:

```yaml
tls:
  options:
    default:
      curvePreferences:
        - X25519MLKEM768
        - SecP256r1MLKEM768
        - SecP384r1MLKEM1024
```

### Disabling classical algorithms

The list above, set on the `default` TLS option, "only accept[s] clients that support a post-quantum hybrid key exchange, and refuse[s] the other clients, on all the routers that do not reference another TLS option."[^2] The security page adds `minVersion: VersionTLS13`, which also refuses TLS 1.2 clients.[^1] The Kubernetes `TLSOption` resource takes the same fields.[^1] For the pure group, add `MLKEM1024` to the list.[^1][^2]

The backend key exchange cannot be changed.[^1]

## Distributions

Checked 2026-12-05. The `Dockerfile` in the Traefik repository starts `FROM alpine:3.24`, installs `ca-certificates` and `tzdata`, and copies in the prebuilt `traefik` binary.[^8] The TLS group list therefore comes from the Go toolchain used to build that binary, not from the Alpine base; see [Alpine](/platforms/alpine/). Other distribution packages were not checked.

## Not verified

- The Go toolchain version used for each official release binary and image.
- The release in which ML-DSA certificate loading was added (the documentation page says it is supported; the changelog was not found to mention it).
- Vendor commitments: no roadmap statement on post-quantum work was found in the documents read.

## References

[^1]: Traefik documentation, "TLS Algorithms and Post-Quantum Key Exchange", commit 43b2775. https://github.com/traefik/traefik/blob/43b27758c5ffc5fd92f50652fa1bcb7a4d97cf2b/docs/content/security/tls-algorithms.md (accessed 2026-12-05)
[^2]: Traefik documentation, TLS options, "Curve Preferences", commit 43b2775. https://github.com/traefik/traefik/blob/43b27758c5ffc5fd92f50652fa1bcb7a4d97cf2b/docs/content/reference/routing-configuration/http/tls/tls-options.md#curve-preferences (accessed 2026-12-05)
[^3]: Traefik changelog, v3.8.1 (2026-12-04): "Support post-quantum curve preferences and warn when none is set (#14453)". https://github.com/traefik/traefik/blob/43b27758c5ffc5fd92f50652fa1bcb7a4d97cf2b/CHANGELOG.md#L1-L16 (accessed 2026-12-05)
[^4]: Traefik changelog, v3.8.1, v3.7.21, v2.11.65 (all 2026-12-04) and v3.5.0 (2025-07-23, "Introduce X25519MLKEM768 for Post-Quantum-Secure TLS (#11731)"). https://github.com/traefik/traefik/blob/43b27758c5ffc5fd92f50652fa1bcb7a4d97cf2b/CHANGELOG.md (accessed 2026-12-05)
[^5]: Traefik pull request 11731, "Introduce X25519MLKEM768 for Post-Quantum-Secure TLS". https://github.com/traefik/traefik/pull/11731 (accessed 2026-12-05)
[^6]: Traefik pull request 14453, "Support post-quantum curve preferences and warn when none is set". https://github.com/traefik/traefik/pull/14453 (accessed 2026-12-05)
[^7]: Traefik `go.mod` at tag v3.5.0 (`go 1.24.0`). https://github.com/traefik/traefik/blob/v3.5.0/go.mod (accessed 2026-12-05)
[^8]: Traefik `Dockerfile`, commit 43b2775. https://github.com/traefik/traefik/blob/43b27758c5ffc5fd92f50652fa1bcb7a4d97cf2b/Dockerfile (accessed 2026-12-05)
