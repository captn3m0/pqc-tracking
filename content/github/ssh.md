---
title: GitHub SSH
description: SSH access to Git repositories on GitHub.
vendor: GitHub
website: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
reviewed: 2026-12-05
---

GitHub accepts [SSH](/protocols/ssh/) connections for Git operations. GitHub is the server. This page covers github.com and GitHub Enterprise Cloud with data residency (GHE.com). For the self-hosted product see [Enterprise Server](/github/enterprise-server/).

## Summary

- Key exchange: two hybrid algorithms are offered, [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/) and [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/). They are default: a client that prefers one gets it with no configuration.[^1][^2]
- Neither is offered in the United States region of GHE.com.[^1][^2]
- Host keys and user keys are classical. No post-quantum key type is documented or announced (checked 2026-12-05).
- Classical key exchange cannot be disabled on GitHub's side. A user can restrict their own client.
- `diffie-hellman-group-exchange-sha256` and the SHA-1 `ssh-rsa` signature type are removed on 2027-01-13.[^2]

## Cryptographic operations

### Key exchange

GitHub is the server. Key exchange establishes the session keys.

| Algorithm | Kind | State | Since |
|---|---|---|---|
| [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/), also offered as `sntrup761x25519-sha512@openssh.com` | hybrid | default | 2025-09-17[^1] |
| [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) | hybrid | default | 2026-10-14[^2] |
| `diffie-hellman-group-exchange-sha256` | classical | removed on 2027-01-13 |[^2] |

GitHub has not published the full list of classical key exchange algorithms it offers (checked 2026-12-05). The proof below records the list a client is sent.

"Default" here depends on the client. GitHub's announcement says a supporting client "will automatically choose the new algorithm by default if your client prefers it", and that an older client "should fall back to an older key exchange algorithm".[^1]

Both algorithms apply to github.com and to GHE.com outside the United States. For the United States region GitHub says "Only FIPS-approved cryptography may be used within the US region, and this post-quantum algorithm isn't approved by FIPS", speaking of sntrup761x25519-sha512.[^1] The 2026 changelog excludes the same region for mlkem768x25519-sha256 without giving a reason.[^2]

### Host keys

GitHub is the server and authenticates itself with a host key. All published host keys are classical.[^3]

| Key type | State |
|---|---|
| `ssh-ed25519` ([Ed25519](/algorithms/ed25519/)) | classical |
| `ecdsa-sha2-nistp256` ([ECDSA P-256](/algorithms/ecdsa-p256/)) | classical |
| `ssh-rsa` ([RSA](/algorithms/rsa/)) | classical |
| DSA | listed as "closing down"; no `known_hosts` entry is published |

The same keys are returned by the `ssh_keys` field of the REST API meta endpoint.[^4]

### User keys

GitHub verifies the user's key. The documentation covers Ed25519, RSA and ECDSA keys, and hardware security keys through `ed25519-sk`, with ECDSA as the fallback for tokens that do not support Ed25519.[^5] All are classical.

- DSA keys (`ssh-dss`) are removed: "As of that date, DSA keys (ssh-dss) are no longer supported", the date being 2022-03-15.[^5]
- RSA keys with a `valid_after` on or after 2021-11-02 must use a SHA-2 signature.[^5]
- RSA keys uploaded after 2026-10-14 "must be at least 3072 bits in size, both for signing and authentication".[^2]
- The SHA-1 `ssh-rsa` signature type, including SHA-1 `ssh-rsa-cert-v01@openssh.com` certificates, is removed on 2027-01-13.[^2]

The algorithm is chosen by the user's key or hardware token. GitHub cannot offer post-quantum user authentication until it accepts a post-quantum key type such as [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/), which [OpenSSH](/software/openssh/) supports. GitHub has not said whether it will (checked 2026-12-05).

### SSH certificate authorities

On GitHub Enterprise Cloud, an organization or enterprise can register an SSH certificate authority. GitHub verifies OpenSSH user certificates "by validating the certificate's signature and fields (including its validity period) against a trusted SSH certificate authority".[^6] The documentation does not list which CA key types are accepted (checked 2026-12-05). SHA-1 `ssh-rsa-cert-v01@openssh.com` certificates are removed with the `ssh-rsa` signature type.[^2]

## Versions

| Change | Date | Applies to | Source |
|---|---|---|---|
| sntrup761x25519-sha512 default | 2025-09-17 | github.com, GHE.com except the United States region |[^1] |
| mlkem768x25519-sha256 default | 2026-10-14 | github.com, GHE.com except the United States region |[^2] |
| New RSA keys must be 3072 bits or more | 2026-10-14 | github.com, GHE.com |[^2] |
| Brownouts of `ssh-rsa` (SHA-1) and `diffie-hellman-group-exchange-sha256` | 2026-11-04 and 2026-12-09 | github.com, GHE.com |[^2] |
| `ssh-rsa` (SHA-1) and `diffie-hellman-group-exchange-sha256` removed | 2027-01-13 | github.com, GHE.com |[^2] |

## Configuration

### Enabling PQC

None is needed on GitHub's side. The client must support and prefer one of the hybrid algorithms. GitHub names OpenSSH 9.0 or newer for sntrup761x25519-sha512.[^1]

To see what a client supports and what was negotiated, GitHub gives:[^1]

```
ssh -Q kex
ssh -v git@github.com exit 2>&1 | grep 'kex: algorithm:'
```

### Disabling classical algorithms

GitHub offers no setting to refuse classical key exchange for an account or organization on github.com or GHE.com (checked 2026-12-05). A user can restrict their own client; with OpenSSH that is the `KexAlgorithms` option, described on the [OpenSSH](/software/openssh/) page. A client restricted to hybrid algorithms cannot connect to the United States region of GHE.com, where none is offered.

There is no post-quantum alternative for host or user keys, so classical authentication cannot be disabled.

## Vendor commitments

- 2025-09-15, no target date: "As the SSH libraries we use begin to support additional post-quantum algorithms, including ones that comply with FIPS, we'll update you on our offerings."[^1] The addition of mlkem768x25519-sha256 in 2026 did not extend to the United States region.[^2]
- 2026-09-22, about classical keys: "All Ed25519 and ECDSA keys we support are strong, secure, and will continue to work for the indefinite future."[^2]

## Proofs

```proof
github-ssh
```

## References

[^1]: GitHub Blog, "Post-quantum security for SSH access on GitHub", 2025-09-15. https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/ (accessed 2026-12-05)
[^2]: GitHub Changelog, "Security improvements for SSH", 2026-09-22. https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/ (accessed 2026-12-05)
[^3]: GitHub Docs, "GitHub's SSH key fingerprints". https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints (accessed 2026-12-05)
[^4]: GitHub Docs, "REST API endpoints for meta data". https://docs.github.com/en/rest/meta/meta (accessed 2026-12-05)
[^5]: GitHub Docs, "Generating a new SSH key and adding it to the ssh-agent". https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent (accessed 2026-12-05)
[^6]: GitHub Docs, "About SSH certificate authorities". https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-git-access-to-your-organizations-repositories/about-ssh-certificate-authorities (accessed 2026-12-05)
