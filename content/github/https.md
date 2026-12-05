---
title: GitHub HTTPS
description: TLS for the GitHub website, API, Git over HTTPS and registries; no post-quantum option is published.
vendor: GitHub
website: https://docs.github.com/
reviewed: 2026-12-05
---

## Summary

- GitHub has published nothing about key agreement, [X25519MLKEM768](/algorithms/x25519mlkem768/) or certificate algorithms on any HTTPS endpoint (checked 2026-12-05); the proofs below record what the endpoints negotiate.
- Since 2026-10-07, GHE.com refuses TLS clients that offer only [X25519](/algorithms/x25519/); "the affected endpoints will continue to support" P-256 and P-384.[^2]
- GitHub's 2025 post-quantum announcement was for SSH only: "This only affects SSH access and doesn't impact HTTPS access at all."[^1]
- No commitment for HTTPS has been published (checked 2026-12-05).

## Mitigation

No mitigation is published by GitHub (checked 2026-12-05). Git over SSH to this service is covered by [GitHub SSH](/github/ssh/).

## Proofs

```proof
github-https
github-api-https
ghcr-https
npm-registry-https
```

## References

[^1]: GitHub Blog, "Post-quantum security for SSH access on GitHub", 2025-09-15. https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/ (accessed 2026-12-05)
[^2]: GitHub Changelog, "X25519-only TLS ends for GHE.com on October 7", 2026-09-30. https://github.blog/changelog/2026-09-30-x25519-only-tls-ends-for-ghe-com-on-september-15 (accessed 2026-12-05)
