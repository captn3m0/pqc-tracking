---
title: Azure DevOps SSH
icon: azuredevops
description: SSH access to Azure Repos Git repositories on Azure DevOps Services.
vendor: Microsoft
website: https://learn.microsoft.com/en-us/azure/devops/repos/git/use-ssh-keys-to-authenticate
---

[Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/repos/git/use-ssh-keys-to-authenticate) is Microsoft's development service, and Azure Repos in it hosts Git repositories that can be reached over SSH.

It documents RSA as the only supported SSH user key type: ["OpenSSH can generate several key types, but Azure DevOps supports RSA keys for SSH authentication"](https://learn.microsoft.com/en-us/azure/devops/repos/git/use-ssh-keys-to-authenticate?view=azure-devops) ([RSA](/rsa/)). Signatures must be `rsa-sha2-256` or `rsa-sha2-512`, and the SHA-1 `ssh-rsa` signature was [deprecated in 2024](https://devblogs.microsoft.com/devops/ssh-rsa-deprecation/) and is [removed from the service](https://learn.microsoft.com/en-us/azure/devops/repos/git/use-ssh-keys-to-authenticate?view=azure-devops). No post-quantum key exchange is documented and Microsoft has published no commitment for Azure Repos SSH; the proof records what the server offers.

## Mitigation

RSA is the only key type Azure DevOps accepts for SSH, so the only choice a user has is the key size.

## Proofs

```proof
azure-devops-ssh
```
