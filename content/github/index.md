---
title: GitHub
description: Code hosting service and its self-hosted Enterprise Server.
vendor: GitHub
website: https://github.com/
---

[GitHub](https://github.com/) hosts Git repositories and the tools around them: Actions, authentication, commit signing and the GitHub CLI. Customers can also run it themselves as Enterprise Server.

The only post-quantum capability GitHub has documented is default hybrid key exchange for [SSH](/github/ssh/): [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/) since 2025-09-17 and [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) since 2026-10-14, when the client prefers them. Neither is offered in the United States region of GHE.com.[^1][^2] Nothing is published about post-quantum key agreement or certificates for [HTTPS](/github/https/), and authentication and signing are classical everywhere, including SSH host and user keys, GitHub App tokens, commit signatures and attestations. The one stated commitment is undated: GitHub will "update you on our offerings" as its SSH libraries gain further post-quantum algorithms, "including ones that comply with FIPS".[^1] Users of github.com cannot disable classical algorithms, though an Enterprise Server administrator can restrict the SSH and TLS algorithm lists.[^3]

{: .progress }
> mlkem768x25519-sha256 for Enterprise Server SSH is planned for version 3.24; see [Enterprise Server](/github/enterprise-server/).

## Deployments

| Deployment | What it is |
|---|---|
| github.com | The public service, including GitHub Enterprise Cloud. |
| GHE.com | GitHub Enterprise Cloud with data residency, hosted per region. |
| GHE.com, United States region | The same, restricted to FIPS-approved cryptography.[^1] |
| Enterprise Server | Self-hosted, versioned releases. See [Enterprise Server](/github/enterprise-server/). |

## Pages

| Page | Covers | State |
|---|---|---|
| [SSH](/github/ssh/) | Key exchange, host keys, user keys, certificate authorities | Hybrid key exchange is default; authentication is classical |
| [HTTPS](/github/https/) | Web, API, Git over HTTPS, registries | Nothing published |
| [Enterprise Server](/github/enterprise-server/) | Versions and administrator configuration | {orange}mlkem768x25519-sha256 planned for 3.24 |
| [Actions](/github/actions/) | OIDC tokens, secrets, attestations, runners | Classical |
| [Authentication](/github/authentication/) | GitHub Apps, passkeys, SAML | Classical |
| [Commit signing](/github/commit-signing/) | GPG, SSH and S/MIME verification | Classical |
| [Webhooks](/github/webhooks/) | Delivery and payload signatures | {green}Delivery client offers hybrid key agreement (observed); payload signature is symmetric |
| [GitHub CLI](/github/cli/) | The `gh` client | Inherits from Go |

## References

[^1]: GitHub Blog, "Post-quantum security for SSH access on GitHub", 2025-09-15. https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/ (accessed 2026-12-05)
[^2]: GitHub Changelog, "Security improvements for SSH", 2026-09-22. https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/ (accessed 2026-12-05)
[^3]: GitHub Docs, "Configuring TLS and SSH ciphers", Enterprise Server 3.22. https://docs.github.com/en/enterprise-server@3.22/admin/configuring-settings/hardening-security-for-your-enterprise/configuring-tls-and-ssh-ciphers (accessed 2026-12-05)
