---
title: GitLab
description: Code hosting on GitLab.com and self-managed GitLab, and what GitLab has said about post-quantum SSH.
vendor: GitLab
website: https://about.gitlab.com/
reviewed: 2026-12-05
---

## Summary

- GitLab has published no post-quantum statement or commitment for GitLab.com (checked 2026-12-05).
- The only first-party statement found is a support article on [SSH](/gitlab/ssh/) key exchange for GitLab Dedicated and self-managed instances.[^1]
- On self-managed instances, [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) is offered by OpenSSH 9.9 or later, and by `gitlab-sshd` from GitLab 18.2.4.[^1]
- An administrator of a self-managed instance can restrict the algorithms `gitlab-sshd` offers; no such setting is documented for GitLab.com (checked 2026-12-05).[^2]
- SSH host keys and user keys are classical; no post-quantum key type is documented (checked 2026-12-05).

## Deployments

| Deployment | What it is | SSH server |
|---|---|---|
| GitLab.com | Public service | Not documented (checked 2026-12-05) |
| GitLab Dedicated | Single-tenant, run by GitLab | Listed as an impacted offering by the support article[^1] |
| GitLab Self-Managed | Installed by the customer | OpenSSH or `gitlab-sshd`, chosen by the administrator[^2] |

## Pages

| Page | Covers | State |
|---|---|---|
| [GitLab SSH](/gitlab/ssh/) | Key exchange, host keys, user keys, administrator settings, HTTPS | Hybrid key exchange available on self-managed; GitLab.com unpublished |

## References

[^1]: GitLab Support, "Post-Quantum SSH Key Exchange Warning When Connecting to GitLab", created 2025-11-13, edited 2026-11-25. https://support.gitlab.com/hc/en-us/articles/23586531345820-Troubleshooting-Post-Quantum-SSH-Key-Exchange-Warning-When-Connecting-to-GitLab (accessed 2026-12-05)
[^2]: GitLab Docs, "gitlab-sshd". https://docs.gitlab.com/administration/operations/gitlab_sshd/ (accessed 2026-12-05)
