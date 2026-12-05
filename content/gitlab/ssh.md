---
title: GitLab SSH
description: SSH access to Git repositories on GitLab.com and self-managed GitLab.
vendor: GitLab
website: https://docs.gitlab.com/user/ssh/
---

[GitLab](https://docs.gitlab.com/user/ssh/) serves Git over SSH on GitLab.com and on self-managed instances, using either OpenSSH or its own `gitlab-sshd` server.

For GitLab.com, no key exchange list, post-quantum statement or SSH server name is published; the proof records what the server offers. Self-managed instances with OpenSSH 9.9 or later offer [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) and [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/), and [GitLab does not install or manage OpenSSH](https://support.gitlab.com/hc/en-us/articles/23586531345820-Troubleshooting-Post-Quantum-SSH-Key-Exchange-Warning-When-Connecting-to-GitLab). With `gitlab-sshd`, mlkem768x25519-sha256 is offered from GitLab 18.2.4, and an administrator can set the key exchange, cipher, [MAC and user key algorithm lists](https://docs.gitlab.com/administration/operations/gitlab_sshd/). Host keys and user keys are classical: ECDSA, Ed25519 and RSA on GitLab.com, with no [post-quantum key type documented](https://docs.gitlab.com/user/gitlab_com/). GitLab has published nothing on post-quantum algorithms for HTTPS.

{: .guidance }
> On a Linux package install with `gitlab-sshd`, set `gitlab_sshd['kex_algorithms']` in `/etc/gitlab/gitlab.rb` and run `gitlab-ctl reconfigure`.

## Cryptographic operations

GitLab is the [SSH](/protocols/ssh/) server; see [GitLab](/gitlab/) for the deployments.

### GitLab.com

- Host keys: ECDSA, Ed25519 and RSA, with [fingerprints and `known_hosts` lines published](https://docs.gitlab.com/user/gitlab_com/).
- Key exchange: unpublished.
- SSH server software: not named for GitLab.com. A page on group SSH certificates says the feature ["uses the GitLab SSH server instead and doesn't require OpenSSH configuration"](https://docs.gitlab.com/administration/operations/ssh_certificates/).
- Port 443 is available on `altssh.gitlab.com`.

### User keys

| Key type | GitLab.com and self-managed default |
|---|---|
| [Ed25519](/algorithms/ed25519/), `ed25519-sk`, `ecdsa-sk` | allowed |
| ECDSA | allowed |
| [RSA](/algorithms/rsa/) | allowed; maximum 8192 bits "due to Go limitations" |
| DSA | forbidden |

- GitLab.com "uses the default SSH key restrictions"; a self-managed administrator can restrict [each type and set a minimum length](https://docs.gitlab.com/security/ssh_keys_restrictions/).
- Keys that do not meet a restriction are disabled, not removed.
- All are classical. A post-quantum user key such as [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) is not [documented](https://docs.gitlab.com/user/ssh/).

### Self-managed: OpenSSH

- The SSH daemon is the one the operating system provides; GitLab ["does not install or manage OpenSSH"](https://support.gitlab.com/hc/en-us/articles/23586531345820-Troubleshooting-Post-Quantum-SSH-Key-Exchange-Warning-When-Connecting-to-GitLab).
- Algorithms are set in `/etc/ssh/sshd_config`, separately from [`gitlab-sshd`](https://docs.gitlab.com/administration/operations/gitlab_sshd/); see [OpenSSH](/software/openssh/).
- OpenSSH 9.9 or later offers mlkem768x25519-sha256 and sntrup761x25519-sha512.

### Self-managed: gitlab-sshd

- `gitlab-sshd` is "a standalone SSH server written in Go", part of the `gitlab-shell` package, and ["a lightweight alternative to OpenSSH"](https://docs.gitlab.com/administration/operations/gitlab_sshd/). It does not read `/etc/ssh/sshd_config`.
- It is built on `golang.org/x/crypto/ssh`; see [Go](/software/go/). Its defaults are those of the version GitLab Shell is built against.
- GitLab Shell on main ([commit 9799199](https://gitlab.com/gitlab-org/gitlab-shell/-/blob/9799199645416d1790b8a619acd044c27527db28/go.mod), 2026-12-04) requires `golang.org/x/crypto v0.58.0`. That version's default key exchange list is mlkem768x25519-sha256, curve25519-sha256, ecdh-sha2-nistp256, ecdh-sha2-nistp384, ecdh-sha2-nistp521, diffie-hellman-group14-sha256, then a [SHA-1 group](https://github.com/golang/crypto/blob/8fdf07b3114278fb3b78c1cf1814e08bd851eb4c/ssh/common.go#L96-L105).
- Whether FIPS builds offer the hybrid is not documented.
- Host key algorithms are derived from the host keys loaded; an RSA host key makes it offer `rsa-sha2-256`, `rsa-sha2-512` and `ssh-rsa`.

## Versions

| Change | Version | Source |
|---|---|---|
| `gitlab-sshd` offers mlkem768x25519-sha256 | GitLab 18.2.4 or later | [support article](https://support.gitlab.com/hc/en-us/articles/23586531345820-Troubleshooting-Post-Quantum-SSH-Key-Exchange-Warning-When-Connecting-to-GitLab) |
| `public_key_algorithms` setting | GitLab 17.2 | [docs](https://docs.gitlab.com/administration/operations/gitlab_sshd/) |
| Default algorithms changed; before 18.3 GitLab Shell had hard-coded lists | GitLab 18.3 and 18.4 | [docs](https://docs.gitlab.com/administration/operations/gitlab_sshd/) |
| Hard-coded lists removed, then restored for non-FIPS builds | GitLab Shell 14.44.0, 14.45.0 | [changelog](https://gitlab.com/gitlab-org/gitlab-shell/-/blob/9799199645416d1790b8a619acd044c27527db28/CHANGELOG) |
| `golang.org/x/crypto` v0.38.0, the first tag with mlkem768x25519-sha256 | GitLab Shell 14.43.0 | [changelog, x/crypto](https://gitlab.com/gitlab-org/gitlab-shell/-/blob/9799199645416d1790b8a619acd044c27527db28/CHANGELOG) |
| `ssh_host_keys_dir` for fingerprints | GitLab 19.7 | [docs](https://docs.gitlab.com/administration/operations/gitlab_sshd/) |

- The mapping from GitLab Shell versions to GitLab versions was not confirmed.

## Configuration

### Enabling

- OpenSSH: use version 9.9 or [later and leave the default `KexAlgorithms`](https://support.gitlab.com/hc/en-us/articles/23586531345820-Troubleshooting-Post-Quantum-SSH-Key-Exchange-Warning-When-Connecting-to-GitLab).
- `gitlab-sshd`: upgrade GitLab to 18.2.4 or later.

### Disabling classical algorithms

- `gitlab-sshd` settings, in `gitlab.rb` or Helm values: `kex_algorithms`, `ciphers`, `macs`, `public_key_algorithms` (Helm: `kexAlgorithms`, `macs`, `publicKeyAlgorithms`, `ciphers`). Each [replaces the default list for that type](https://docs.gitlab.com/administration/operations/gitlab_sshd/).
- The documentation's example keeps `curve25519-sha256`, three `ecdh-sha2-*` groups and `diffie-hellman-group16-sha512` beside mlkem768x25519-sha256; it removes SHA-1 algorithms only.
- A name GitLab Shell does not recognise is dropped without error; a mistake in `public_key_algorithms` stops clients authenticating.
- The settings apply only to the port `gitlab-sshd` listens on.
- Host key algorithms cannot be set; exclude the RSA host key with `host_keys_glob` to stop offering `ssh-rsa`.
- No GitLab.com setting exists in the documentation.

## HTTPS

- Nothing published on post-quantum key [agreement or certificates for Git over HTTPS](https://docs.gitlab.com/user/gitlab_com/).
- The GitLab.com settings page describes TLS only for Pages custom domains.

## Vendor commitments

- Nothing published.
- Issue [568265](https://gitlab.com/gitlab-org/gitlab/-/work_items/568265) asked GitLab to enable the hybrid by default in `gitlab-sshd`; it was filed and closed on 2025-09-05, and the closing reason was not readable.

## Proofs

The proofs below record what the servers offer.

```proof
gitlab-ssh
gitlab-https
```
