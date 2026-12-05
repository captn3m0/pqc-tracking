---
title: GitHub HTTPS
description: TLS for the GitHub website, API, Git over HTTPS and registries.
vendor: GitHub
website: https://docs.github.com/
reviewed: 2026-12-05
---

GitHub serves its website, REST and GraphQL APIs, Git over HTTPS, the container registry (ghcr.io) and the npm registry over TLS. GitHub is the server. This page covers github.com and GitHub Enterprise Cloud with data residency (GHE.com). For the self-hosted product see [Enterprise Server](/github/enterprise-server/).

## Summary

- GitHub has published nothing about post-quantum key agreement, such as [X25519MLKEM768](/algorithms/x25519mlkem768/), on any HTTPS endpoint (checked 2026-12-05). The proofs below record what the endpoints negotiate.
- GitHub has not published which certificate algorithms or certificate authorities its endpoints use (checked 2026-12-05).
- GitHub's 2025 post-quantum announcement was for SSH only: "This only affects SSH access and doesn't impact HTTPS access at all."[^1]
- No commitment for HTTPS has been published.
- Since 2026-10-07, GHE.com refuses TLS clients that offer only [X25519](/algorithms/x25519/) for key agreement.[^2]
- SHA-1 in HTTPS was disabled on 2026-09-15.[^3]

## Cryptographic operations

### Key agreement

GitHub is the server, over [TLS 1.3](/protocols/tls-1.3/) or earlier versions. GitHub does not document the TLS versions or key agreement groups offered by github.com, api.github.com, ghcr.io or registry.npmjs.org (checked 2026-12-05). State: nothing published.

For GHE.com one statement exists. From 2026-10-07 it "will no longer accept TLS connections from clients that offer only X25519 for key agreement", and "the affected endpoints will continue to support the FIPS-approved P-256 (secp256r1) and P-384 (secp384r1) groups".[^2] The change "applies only to GitHub Enterprise Cloud with data residency. SSH connectivity is not affected."[^2] The announcement does not mention any post-quantum or hybrid group.

### Server certificates

GitHub is the server and authenticates with a certificate from the [Web PKI](/protocols/web-pki/). The key type, signature algorithm and issuing authority are not documented (checked 2026-12-05). State: classical, as no post-quantum certificate type is accepted by public browsers.

GitHub Pages sites on custom domains use certificates that GitHub requests from Let's Encrypt.[^4] The key type is not documented.

### Git over HTTPS

Git over HTTPS uses the same endpoints. What a Git client offers depends on its TLS library; GitHub notes that "Git on Linux may use OpenSSL as a TLS backend".[^3]

### npm registry signatures

The npm registry, which GitHub operates, signs package metadata. Signatures use `ecdsa-sha2-nistp256` keys ([ECDSA P-256](/algorithms/ecdsa-p256/)), published at `/-/npm/v1/keys`. PGP signatures "were deprecated on April 25th 2023 and replaced by ECDSA registry signatures".[^5] State: classical.

## Versions

| Change | Date | Applies to | Source |
|---|---|---|---|
| SHA-1 brownout, 00:00 to 18:00 UTC | 2026-07-14 | github.com, GHE.com |[^3] |
| SHA-1 in HTTPS disabled for GitHub and partner CDNs | 2026-09-15 | github.com, GHE.com |[^3] |
| Clients offering only X25519 refused | 2026-10-07 | GHE.com |[^2] |

The SHA-1 change does not apply to Enterprise Server.[^3]

The address of the X25519 changelog entry ends in `september-15`, while its title and text give October 7, 2026. This page uses the date in the text.[^2]

## Configuration

### Enabling PQC

There is no setting. Nothing is published about whether a client that offers a hybrid group will have it accepted (checked 2026-12-05).

### Disabling classical algorithms

There is no setting for github.com or GHE.com (checked 2026-12-05).

On GHE.com a client must offer P-256 or P-384. A client configured for X25519 only cannot connect.[^2]

## Vendor commitments

None published for HTTPS (checked 2026-12-05).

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
