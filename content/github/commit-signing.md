---
title: GitHub commit signing
description: Verification of GPG, SSH and S/MIME signatures on commits and tags.
vendor: GitHub
website: https://docs.github.com/en/authentication/managing-commit-signature-verification
reviewed: 2026-12-05
---

## Summary

- GitHub verifies GPG, SSH and S/MIME signatures on commits and tags; the documentation does not list which key types or algorithms it verifies (checked 2026-12-05).[^1]
- SSH signing keys follow the SSH key rules: new RSA keys must be at least 3072 bits "both for signing and authentication".[^2]
- No post-quantum signature type is documented or announced, and no commitment is published (checked 2026-12-05).

## Mitigation

No mitigation is published by GitHub (checked 2026-12-05).

## References

[^1]: GitHub Docs, "About commit signature verification". https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification (accessed 2026-12-05)
[^2]: GitHub Changelog, "Security improvements for SSH", 2026-09-22. https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/ (accessed 2026-12-05)
