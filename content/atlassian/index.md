---
title: Atlassian
description: Bitbucket Cloud and Bitbucket Data Center, and what Atlassian has published about post-quantum algorithms.
vendor: Atlassian
website: https://www.atlassian.com/
reviewed: 2026-12-05
---

## Summary

- The one post-quantum capability Atlassian has documented is [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) key exchange for Bitbucket Cloud SSH, announced in a tracker comment on 2026-07-06.[^1]
- Atlassian has published no post-quantum statement for HTTPS to its cloud apps; its protocol page lists TLS 1.2 or later and named cipher suites (checked 2026-12-05).[^2]
- Bitbucket Data Center runs its own SSH server and lets an administrator disable key exchange algorithms; no post-quantum algorithm is documented for it (checked 2026-12-05).[^3]
- SSH host keys and user keys are classical on both products.

## Pages

| Page | Covers | State |
|---|---|---|
| [Bitbucket](/atlassian/bitbucket/) | Cloud and Data Center SSH, HTTPS | Cloud: hybrid key exchange added; Data Center: nothing published |

## References

[^1]: Atlassian Jira, BCLOUD-23914, "OpenSSH 9.6+ Warning - Request for Post-Quantum Key Exchange Support in Bitbucket Cloud", comment by Tony Lechner, 2026-07-06. https://jira.atlassian.com/browse/BCLOUD-23914 (accessed 2026-12-05)
[^2]: Atlassian Support, "Supported security protocols for Atlassian cloud apps". https://support.atlassian.com/security-and-access-policies/docs/supported-security-protocols-for-atlassian-cloud-products/ (accessed 2026-12-05)
[^3]: Atlassian Documentation, "Configuration properties", Bitbucket Data Center 10.5. https://confluence.atlassian.com/bitbucketserver/bitbucket-data-center-and-server-configuration-properties-776640155.html (accessed 2026-12-05)
