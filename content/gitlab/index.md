---
title: GitLab
icon: gitlab
description: Code hosting on GitLab.com and self-managed GitLab, and what GitLab has said about post-quantum SSH.
vendor: GitLab
website: https://about.gitlab.com/
---

[GitLab](https://about.gitlab.com/) is a Git hosting and software development platform, available as GitLab.com, as GitLab Dedicated and as self-managed instances.

GitLab has published no post-quantum statement or commitment for GitLab.com. The only first-party statement found is a support article on [SSH](/gitlab/ssh/) key exchange for GitLab Dedicated and self-managed instances, where [mlkem768x25519-sha256](/mlkem768x25519-sha256/) is [offered by OpenSSH 9.9 or later and by `gitlab-sshd` from GitLab 18.2.4](https://support.gitlab.com/hc/en-us/articles/23586531345820-Troubleshooting-Post-Quantum-SSH-Key-Exchange-Warning-When-Connecting-to-GitLab). An administrator of a self-managed instance can restrict the algorithms `gitlab-sshd` offers, but no [such setting is documented for GitLab.com](https://docs.gitlab.com/administration/operations/gitlab_sshd/). SSH host keys and user keys are classical, and no post-quantum key type is documented.

## Deployments

| Deployment | What it is | SSH server |
|---|---|---|
| GitLab.com | Public service | Not documented |
| GitLab Dedicated | Single-tenant, run by GitLab | Listed as an [impacted offering by the support article](https://support.gitlab.com/hc/en-us/articles/23586531345820-Troubleshooting-Post-Quantum-SSH-Key-Exchange-Warning-When-Connecting-to-GitLab) |
| GitLab Self-Managed | Installed by the customer | OpenSSH or `gitlab-sshd`, [chosen by the administrator](https://docs.gitlab.com/administration/operations/gitlab_sshd/) |

## Pages

| Page | Covers | State |
|---|---|---|
| [GitLab SSH](/gitlab/ssh/) | Key exchange, host keys, user keys, administrator settings, HTTPS | Hybrid key exchange available on self-managed; GitLab.com unpublished |
