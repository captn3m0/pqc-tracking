---
title: Go
description: The Go standard library's TLS and cryptography packages, and the golang.org/x/crypto SSH package.
vendor: Google
website: https://go.dev/
purl: pkg:golang/stdlib
reviewed: 2026-12-05
---

Go programs are usually statically linked, and their TLS comes from the standard library package `crypto/tls`, not from the operating system. The Go version a program was built with decides what it supports, wherever the binary runs. This affects every tool written in Go, including the [GitHub CLI](/github/cli/).

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is **default** from Go 1.24. [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) are default from Go 1.26.
- Authentication in TLS 1.3: [ML-DSA](/algorithms/ml-dsa/) signatures are **available** from Go 1.27.
- Primitives: `crypto/mlkem` from Go 1.24, `crypto/mldsa` from Go 1.27.
- Classical groups **can be disabled** by the program's author with `Config.CurvePreferences`. A user of a compiled program cannot disable them unless the program exposes a setting.
- The defaults follow the Go version in the program's `go.mod` file, not only the toolchain used to build it.
- SSH (`golang.org/x/crypto/ssh`): hybrid key exchange [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) is first in the default list.

## Cryptographic operations

### TLS key agreement

`crypto/tls` acts as client or server. When `Config.CurvePreferences` is empty, the default set is used. The package documentation says: "From Go 1.24, the default includes the X25519MLKEM768 hybrid post-quantum key exchange. To disable it, set CurvePreferences explicitly or use the GODEBUG=tlsmlkem=0 environment variable."[^5]

From Go 1.26 the default also includes the two NIST-curve hybrids.[^3] From Go 1.27 the pure post-quantum group `MLKEM1024` is supported but not in the default set: "It can be enabled by adding it to Config.CurvePreferences."[^4]

The classical groups [X25519](/algorithms/x25519/), P-256, P-384 and P-521 remain supported alongside the hybrids.[^5]

### TLS authentication

From Go 1.27: "crypto/tls now supports ML-DSA signatures in TLS 1.3, with the new MLDSA44, MLDSA65, and MLDSA87 SignatureScheme values", and "crypto/x509 now supports ML-DSA private keys, public keys, and signatures."[^4] A server needs an ML-DSA certificate to use them. Before Go 1.27, TLS authentication in the standard library is classical.

### Keys and signatures

- `crypto/mlkem` implements ML-KEM-768 and ML-KEM-1024, from Go 1.24.[^2]
- `crypto/hpke` implements HPKE (RFC 9180) "including support for post-quantum hybrid KEMs", from Go 1.26.[^3]
- `crypto/mldsa` implements ML-DSA (FIPS 204), from Go 1.27.[^4]

### SSH

`golang.org/x/crypto/ssh` is a separate module with its own versions. Its default key exchange list starts with `mlkem768x25519-sha256`, followed by classical algorithms. The source notes that the algorithm "is supported from Go 1.24".[^7]

For signatures, the main branch added ML-DSA key algorithms and the composite [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) algorithm; the latter was committed on 2026-12-04.[^8] This page has not confirmed which tagged release of the module contains them (checked 2026-12-05).

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Pre-standard `X25519Kyber768Draft00` enabled by default in `crypto/tls` | 1.23 | 2024-08-13 | `pkg:golang/stdlib@v1.23.0` |[^1] |
| `X25519MLKEM768` default in `crypto/tls`; Kyber draft removed; `crypto/mlkem` added | 1.24 | 2025-02-11 | `pkg:golang/stdlib@v1.24.0` |[^2] |
| `SecP256r1MLKEM768` and `SecP384r1MLKEM1024` default in `crypto/tls`; `crypto/hpke` added | 1.26 | 2026-02-10 | `pkg:golang/stdlib@v1.26.0` |[^3] |
| ML-DSA in `crypto/tls` and `crypto/x509`; `crypto/mldsa` added; `MLKEM1024` key exchange available | 1.27 | 2026-08-19 | `pkg:golang/stdlib@v1.27.0` |[^4] |

Release dates are from the Go release history.[^9]

## Configuration

### Enabling PQC

None needed from Go 1.24, provided the program does not set `CurvePreferences` and its `go.mod` declares Go 1.24 or later.

The second condition matters. Go derives default settings from "the defaults for the Go toolchain used to build the program, amended to match the Go version listed in go.mod".[^6] A program built with a new toolchain but declaring an older Go version keeps the older defaults.

A program that sets `CurvePreferences` must add the hybrid groups itself:

```go
cfg := &tls.Config{
	CurvePreferences: []tls.CurveID{tls.X25519MLKEM768, tls.X25519},
}
```

### Disabling classical algorithms

The program's author can list only hybrid groups:

```go
cfg := &tls.Config{
	CurvePreferences: []tls.CurveID{
		tls.X25519MLKEM768,
		tls.SecP256r1MLKEM768,
		tls.SecP384r1MLKEM1024,
	},
}
```

A peer that supports none of them fails the handshake. There is no environment variable that removes the classical groups; the `GODEBUG` settings only go the other way.

### Turning the hybrid groups off

`GODEBUG=tlsmlkem=0` removes X25519MLKEM768 from the default set, and `GODEBUG=tlssecpmlkem=0` removes the two NIST-curve hybrids.[^2][^3] The release notes give the reason: "buggy TLS servers that do not handle large records correctly, causing a timeout during the handshake".[^2] From Go 1.27 these settings apply only to the default set; groups listed explicitly in `CurvePreferences` stay enabled.[^4]

## Proofs

```proof
golang-latest
```

## References

[^1]: Go 1.23 release notes, crypto/tls. https://go.dev/doc/go1.23 (accessed 2026-12-05)
[^2]: Go 1.24 release notes, crypto/mlkem and crypto/tls. https://go.dev/doc/go1.24 (accessed 2026-12-05)
[^3]: Go 1.26 release notes, crypto/hpke and crypto/tls. https://go.dev/doc/go1.26 (accessed 2026-12-05)
[^4]: Go 1.27 release notes, crypto/mldsa and crypto/tls. https://go.dev/doc/go1.27 (accessed 2026-12-05)
[^5]: Package crypto/tls documentation, `Config.CurvePreferences` and `CurveID`. https://pkg.go.dev/crypto/tls#Config (accessed 2026-12-05)
[^6]: Go, GODEBUG and Go version defaults, "Default GODEBUG Values". https://go.dev/doc/godebug (accessed 2026-12-05)
[^7]: golang.org/x/crypto, `ssh/common.go` at commit 988db5b. https://github.com/golang/crypto/blob/988db5b9fb6ef97414c924ef49936378bcf0ca9c/ssh/common.go#L61-L107 (accessed 2026-12-05)
[^8]: golang.org/x/crypto, commit 61d33f3, "ssh: add the ssh-mldsa44-ed25519 composite algorithm". https://github.com/golang/crypto/commit/61d33f31e2ca (accessed 2026-12-05)
[^9]: Go release history. https://go.dev/doc/devel/release (accessed 2026-12-05)
