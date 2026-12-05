---
title: GitHub CLI
description: The gh command-line client for GitHub.
vendor: GitHub
website: https://cli.github.com/
purl: pkg:github/cli/cli
---

The [GitHub CLI](https://cli.github.com/), `gh`, is the command-line tool for working with GitHub pull requests, issues and other features from a terminal.

It is a TLS client, and what it offers is decided by [Go](/software/go/), not by `gh`. At commit `a2e5290` (2026-12-04) the [source declares `go 1.27.0` and `toolchain go1.27.4`](https://github.com/cli/cli/blob/a2e5290fb623f189fd78b631d755e295a454ee42/go.mod). Go has offered hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) key agreement by default since Go 1.24, and `gh` sets nothing in its `go.mod` at that [commit that would turn it off](https://go.dev/doc/go1.24). It is used only if the server also supports it, and GitHub has not published whether its HTTPS endpoints do; see [HTTPS](/github/https/). Attestation verification uses Sigstore and is classical.

## Cryptographic operations

- **API connections:** client over [TLS 1.3](/protocols/tls-1.3/) when the server supports it, using Go's `crypto/tls`. Go 1.24: "The new post-quantum X25519MLKEM768 key exchange mechanism is now supported and is enabled by default when Config.CurvePreferences is nil"; [`GODEBUG` `tlsmlkem=0` reverts it](https://go.dev/doc/go1.24). `go.mod` has no [`godebug` line at the cited commit](https://github.com/cli/cli/blob/a2e5290fb623f189fd78b631d755e295a454ee42/go.mod); whether `gh` sets curve preferences elsewhere has not been checked. State: default, inherited from Go, subject to that check and to server support.
- **Git operations:** `gh` calls the installed `git`; those connections use Git's TLS library or the user's SSH client, not Go. See [SSH](/github/ssh/).
- **Attestations and releases:** `gh` is the verifier. `gh attestation verify` checks ["cryptographically signed attestations"](https://cli.github.com/manual/gh_attestation_verify); `gh release verify` checks ["that a GitHub Release is accompanied by a valid cryptographically signed attestation"](https://cli.github.com/manual/gh_release_verify). Depends on `github.com/sigstore/sigstore-go` v1.4.1 and `github.com/theupdateframework/go-tuf/v2` v2.6.0. Algorithms are Sigstore's; see [Actions](/github/actions/). Classical.
- **Releases of gh:** "Since version 2.50.0, `gh` has been producing Build Provenance Attestation", verifiable with [`gh attestation verify -R cli/cli` or `cosign`](https://github.com/cli/cli/blob/a2e5290fb623f189fd78b631d755e295a454ee42/README.md).

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| Built with Go 1.27 (`toolchain go1.27.4`) | trunk at `a2e5290`, 2026-12-04 | `pkg:github/cli/cli@a2e5290fb623f189fd78b631d755e295a454ee42` | [docs](https://github.com/cli/cli/blob/a2e5290fb623f189fd78b631d755e295a454ee42/go.mod) |
| Hybrid key agreement default in Go's TLS | Go 1.24 | `pkg:golang/stdlib@v1.24.0` | [release notes](https://go.dev/doc/go1.24) |

Which `gh` release first shipped with Go 1.24 or later has not been traced.

## Configuration

- **Enabling PQC:** none in `gh`. Go 1.24 or later offers the [hybrid group unless `GODEBUG=tlsmlkem=0` is set](https://go.dev/doc/go1.24).
- **Disabling classical:** `gh` has no setting for TLS groups.
