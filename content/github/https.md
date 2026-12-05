---
title: GitHub HTTPS
description: TLS for the GitHub website, API, Git over HTTPS and registries.
vendor: GitHub
website: https://docs.github.com/
reviewed: 2026-12-05
---

## Summary

- GitHub has published nothing about post-quantum key agreement, such as [X25519MLKEM768](/algorithms/x25519mlkem768/), on any HTTPS endpoint (checked 2026-12-05). The proofs below record what the endpoints negotiate.
- GitHub has not published which certificate algorithms or certificate authorities its endpoints use (checked 2026-12-05).
- GitHub's 2025 post-quantum announcement was for SSH only: "This only affects SSH access and doesn't impact HTTPS access at all."[^1]
- No commitment for HTTPS has been published.
- Since 2026-10-07, GHE.com refuses TLS clients that offer only [X25519](/algorithms/x25519/) for key agreement; SHA-1 in HTTPS was disabled on 2026-09-15.[^2][^3]

## Cryptographic operations

Covers github.com and GHE.com; for the self-hosted product see [Enterprise Server](/github/enterprise-server/). GitHub is the server.

- **Key agreement:** TLS versions and groups for github.com, api.github.com, ghcr.io and registry.npmjs.org are undocumented (checked 2026-12-05). See [TLS 1.3](/protocols/tls-1.3/).
- **GHE.com:** from 2026-10-07 clients offering only X25519 are refused; "the affected endpoints will continue to support" P-256 and P-384. Applies only to GHE.com; SSH is not affected; no hybrid group is mentioned.[^2]
- **Certificates:** [Web PKI](/protocols/web-pki/); key type, algorithm and issuer undocumented (checked 2026-12-05); classical, as public browsers accept no post-quantum certificate type. Pages custom domains use Let's Encrypt; key type undocumented.[^4]
- **Git over HTTPS:** the client's TLS library decides ("Git on Linux may use OpenSSL as a TLS backend").[^3]
- **npm registry signatures:** `ecdsa-sha2-nistp256` ([ECDSA P-256](/algorithms/ecdsa-p256/)) keys at `/-/npm/v1/keys`; PGP signatures "were deprecated on April 25th 2023". Classical.[^5]

## Versions

| Change | Date | Applies to | Source |
|---|---|---|---|
| SHA-1 brownout, 00:00 to 18:00 UTC | 2026-07-14 | github.com, GHE.com |[^3] |
| SHA-1 in HTTPS disabled for GitHub and partner CDNs | 2026-09-15 | github.com, GHE.com |[^3] |
| Clients offering only X25519 refused | 2026-10-07 | GHE.com |[^2] |

- SHA-1 change does not apply to Enterprise Server.[^3] The X25519 changelog URL ends in `september-15` but its text gives October 7, 2026, used here.[^2]

## Configuration

- No setting to enable PQC or disable classical on github.com or GHE.com (checked 2026-12-05). On GHE.com a client must offer P-256 or P-384.[^2]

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
[^3]: GitHub Changelog, "Sunsetting SHA-1 in HTTPS on GitHub", 2026-04-20. https://github.blog/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github (accessed 2026-12-05)
[^4]: GitHub Docs, "Securing your GitHub Pages site with HTTPS". https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https (accessed 2026-12-05)
[^5]: npm Docs, "About ECDSA registry signatures". https://docs.npmjs.com/about-registry-signatures/ (accessed 2026-12-05)
