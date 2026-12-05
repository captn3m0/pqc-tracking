---
title: GitHub commit signing
description: Verification of GPG, SSH and S/MIME signatures on commits and tags.
vendor: GitHub
website: https://docs.github.com/en/authentication/managing-commit-signature-verification
reviewed: 2026-12-05
---

Users sign commits and tags on their own machines. GitHub verifies the signature against a key on the user's account and shows the result. GitHub also signs commits made through its web interface.

## Summary

- GitHub verifies GPG, SSH and S/MIME signatures. The documentation does not list which key types or algorithms it verifies for any of the three (checked 2026-12-05).[^1]
- No post-quantum signature type is documented or announced.
- SSH signing keys follow the SSH key rules: new RSA keys must be at least 3072 bits "both for signing and authentication".[^2]
- A verification is recorded once and kept, including after the key is revoked or expires.[^1]

## Cryptographic operations

### Verifying user signatures

GitHub is the verifier. These are signatures at rest: a commit signed today is checked for as long as the repository exists.

| Method | How GitHub verifies | Source |
|---|---|---|
| GPG | "GitHub uses OpenPGP libraries" against a public key on the account |[^1] |
| SSH | "GitHub uses ssh_data, an open source Ruby library"; needs Git 2.34 or later |[^1] |
| S/MIME | X.509 keys, checked against "the Debian ca-certificates package, the same trust store used by Mozilla browsers"; needs Git 2.19 or later |[^1] |

The algorithm is the one in the user's key. For SSH signing that is one of the key types on the [SSH](/github/ssh/) page, all classical. Whether GitHub would verify a signature from a post-quantum key type such as [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) is not documented (checked 2026-12-05).

Commits added with the Rebase and Merge option "are added to the base branch without commit signature verification".[^1]

### Persistent verification records

"When a commit signature is verified upon being pushed to GitHub, a verification record is stored alongside the commit." The record persists "even if signing keys are rotated, revoked, or if contributors leave the organization", and "GitHub will not re-verify previously signed commits".[^1]

For this site's purposes: the "Verified" status of an old commit reflects a check made at the time of the push, not a current check of the signature.

### Commits signed by GitHub

GitHub is the signer. "GitHub will automatically use GPG to sign commits you make using the web interface", and the public key is at `https://github.com/web-flow.gpg`.[^1] The key is also listed in the `commit_signing_keys` field of the REST API meta endpoint.[^3] The documentation does not state the key's algorithm (checked 2026-12-05).

## Configuration

### Enabling PQC

Not possible. No post-quantum signing key type is documented as accepted.

### Disabling classical algorithms

Not possible. There is no setting to restrict which signature algorithms count as verified.

## Vendor commitments

None published (checked 2026-12-05).

## References

[^1]: GitHub Docs, "About commit signature verification". https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification (accessed 2026-12-05)
[^2]: GitHub Changelog, "Security improvements for SSH", 2026-09-22. https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/ (accessed 2026-12-05)
[^3]: GitHub Docs, "REST API endpoints for meta data". https://docs.github.com/en/rest/meta/meta (accessed 2026-12-05)
