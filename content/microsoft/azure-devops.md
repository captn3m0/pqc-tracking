---
title: Azure DevOps SSH
description: SSH access to Azure Repos Git repositories on Azure DevOps Services.
vendor: Microsoft
website: https://learn.microsoft.com/en-us/azure/devops/repos/git/use-ssh-keys-to-authenticate
---

[Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/repos/git/use-ssh-keys-to-authenticate) is Microsoft's development service, and Azure Repos in it hosts Git repositories that can be reached over SSH.

It documents RSA as the only supported SSH user key type: "OpenSSH can generate several key types, but Azure DevOps supports RSA keys for SSH authentication" ([RSA](/algorithms/rsa/)).[^1] Signatures must be `rsa-sha2-256` or `rsa-sha2-512`, and the SHA-1 `ssh-rsa` signature was deprecated in 2024 and is removed from the service.[^1][^2] No post-quantum key exchange is documented and Microsoft has published no commitment for Azure Repos SSH (checked 2026-12-05); the proof records what the server offers.

## Mitigation

RSA is the only key type Azure DevOps accepts for SSH, so the only choice a user has is the key size.

## Proofs

```proof
azure-devops-ssh
```

## References

[^1]: Microsoft Learn, "Use SSH key authentication - Azure Repos". https://learn.microsoft.com/en-us/azure/devops/repos/git/use-ssh-keys-to-authenticate?view=azure-devops (accessed 2026-12-05)
[^2]: Azure DevOps Blog, "End of SSH-RSA support for Azure Repos", 2024-02-15. https://devblogs.microsoft.com/devops/ssh-rsa-deprecation/ (accessed 2026-12-05)
