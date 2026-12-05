---
title: GitHub CLI
description: The gh command-line client for GitHub.
vendor: GitHub
website: https://cli.github.com/
purl: pkg:github/cli/cli
reviewed: 2026-12-05
---

GitHub CLI (`gh`) is an open source client written in Go. It talks to GitHub's API over HTTPS and verifies attestations. It has no cryptographic settings of its own; its TLS behaviour comes from the Go standard library it is built with.

## Summary

- `gh` is a TLS client. What it offers is decided by [Go](/software/go/), not by `gh`.
- At commit `a2e5290` (2026-12-04) the source declares `go 1.27.0` and `toolchain go1.27.4`.[^1]
- Go has offered the hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) key agreement by default since Go 1.24.[^2] `gh` sets nothing that would turn it off in its `go.mod` at that commit.[^1]
- A hybrid key agreement is used only if the server also supports it. GitHub has not published whether its HTTPS endpoints do; see [HTTPS](/github/https/).
- Attestation verification uses Sigstore and is classical.

## Cryptographic operations

### API connections

`gh` is the client, over [TLS 1.3](/protocols/tls-1.3/) when the server supports it. It uses Go's `crypto/tls`.

The Go 1.24 release notes say: "The new post-quantum X25519MLKEM768 key exchange mechanism is now supported and is enabled by default when Config.CurvePreferences is nil", and that the `GODEBUG` setting `tlsmlkem=0` reverts the default.[^2] The `go.mod` file of `gh` has no `godebug` line at the cited commit.[^1] Whether `gh` sets curve preferences elsewhere in its code has not been checked for this page. State: default, inherited from Go, subject to that check and to server support.

### Git operations

`gh` calls the user's installed `git` for clones and pushes. Those connections use Git's own TLS library or the user's SSH client, not Go. See [SSH](/github/ssh/).

### Verifying attestations and releases

`gh` is the verifier. `gh attestation verify` checks an artifact against "cryptographically signed attestations".[^3] `gh release verify` checks "that a GitHub Release is accompanied by a valid cryptographically signed attestation".[^4] The source depends on `github.com/sigstore/sigstore-go` v1.4.1 and `github.com/theupdateframework/go-tuf/v2` v2.6.0.[^1] The signature algorithms are those of Sigstore; see [Actions](/github/actions/). State: classical.

### Releases of gh itself

Releases of `gh` carry build provenance attestations: "Since version 2.50.0, `gh` has been producing Build Provenance Attestation", verifiable with `gh attestation verify -R cli/cli` or with Sigstore's `cosign`.[^5]

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| Built with Go 1.27 (`toolchain go1.27.4`) | trunk at `a2e5290`, 2026-12-04 | `pkg:github/cli/cli@a2e5290fb623f189fd78b631d755e295a454ee42` |[^1] |
| Hybrid key agreement default in Go's TLS | Go 1.24 | `pkg:golang/stdlib@v1.24.0` |[^2] |

Which `gh` release first shipped with Go 1.24 or later has not been traced.

## Configuration

### Enabling PQC

None in `gh`. A build with Go 1.24 or later offers the hybrid group unless `GODEBUG=tlsmlkem=0` is set in the environment.[^2]

### Disabling classical algorithms

`gh` has no setting for TLS groups.

## References

[^1]: cli/cli, `go.mod` at commit `a2e5290fb623f189fd78b631d755e295a454ee42`. https://github.com/cli/cli/blob/a2e5290fb623f189fd78b631d755e295a454ee42/go.mod (accessed 2026-12-05)
[^2]: Go 1.24 Release Notes, crypto/tls. https://go.dev/doc/go1.24 (accessed 2026-12-05)
[^3]: GitHub CLI manual, "gh attestation verify". https://cli.github.com/manual/gh_attestation_verify (accessed 2026-12-05)
[^4]: GitHub CLI manual, "gh release verify". https://cli.github.com/manual/gh_release_verify (accessed 2026-12-05)
[^5]: cli/cli, `README.md` at commit `a2e5290fb623f189fd78b631d755e295a454ee42`. https://github.com/cli/cli/blob/a2e5290fb623f189fd78b631d755e295a454ee42/README.md (accessed 2026-12-05)
