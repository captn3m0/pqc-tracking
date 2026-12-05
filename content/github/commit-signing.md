---
title: GitHub commit signing
description: Verification of GPG, SSH and S/MIME signatures on commits and tags.
vendor: GitHub
website: https://docs.github.com/en/authentication/managing-commit-signature-verification
---

[Commit signature verification](https://docs.github.com/en/authentication/managing-commit-signature-verification) is the GitHub feature that marks commits and tags as verified when their signature matches a key the author has registered.

GitHub verifies GPG, SSH and S/MIME signatures, and the documentation does not list which key types or algorithms it verifies.[^1] SSH signing keys follow the SSH key rules, so new RSA keys must be at least 3072 bits "both for signing and authentication".[^2] No post-quantum signature type is documented or announced, and no commitment is published (checked 2026-12-05).

## Mitigation

There is no post-quantum signing option to switch to. A user can sign with an Ed25519 SSH key or with an RSA key of at least 3072 bits, the minimum GitHub requires for new RSA keys.

## References

[^1]: GitHub Docs, "About commit signature verification". https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification (accessed 2026-12-05)
[^2]: GitHub Changelog, "Security improvements for SSH", 2026-09-22. https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/ (accessed 2026-12-05)
