---
title: Bitbucket
description: SSH and HTTPS access to Git repositories on Bitbucket Cloud and Bitbucket Data Center.
vendor: Atlassian
website: https://support.atlassian.com/bitbucket-cloud/docs/configure-ssh-and-two-step-verification/
---

[Bitbucket](https://support.atlassian.com/bitbucket-cloud/docs/configure-ssh-and-two-step-verification/) is Atlassian's Git hosting service, offered as Bitbucket Cloud and as the self-managed Bitbucket Data Center, with SSH and HTTPS access.

Bitbucket Cloud SSH offers the hybrid [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) key exchange, announced on 2026-07-06, and Atlassian has published no full algorithm list (checked 2026-12-05).[^1] Cloud host keys are ECDSA, Ed25519 and RSA, and accepted user keys are Ed25519, ECDSA, RSA and DSA, all classical.[^2] Data Center has its own SSH server with an administrator setting to disable key exchange algorithms, but no post-quantum algorithm is documented for it.[^4][^5] Atlassian has published nothing on post-quantum algorithms for HTTPS.[^6] Cloud SSH also moves from `bitbucket.org` to `ssh.bitbucket.org`, with the old hostname removed on 2026-12-10.[^3]

{: .target }
> 2026-12-10: SSH access through the `bitbucket.org` hostname is removed; use `ssh.bitbucket.org`.[^3]

## Cryptographic operations

### Bitbucket Cloud SSH

- Bitbucket is the [SSH](/protocols/ssh/) server at `ssh.bitbucket.org`. The SSH server software is not documented (checked 2026-12-05).
- Key exchange: the Jira suggestion "OpenSSH 9.6+ Warning - Request for Post-Quantum Key Exchange Support in Bitbucket Cloud" (created 2025-11-03) is closed with resolution Fixed; Tony Lechner wrote on 2026-07-06: "Support for key exchange via mlkem768x25519-sha256 has been added to Bitbucket Cloud." Whether it is the first choice, and which classical methods remain, is unpublished (checked 2026-12-05).[^1]
- [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/): not mentioned (checked 2026-12-05).[^1]

| Host key | State |
|---|---|
| ECDSA ([P-256](/algorithms/ecdsa-p256/)) | classical |
| [Ed25519](/algorithms/ed25519/) | classical |
| [RSA](/algorithms/rsa/), 2048 bits | classical |

- The same host keys are used on the new hostname.[^3]

| User key | Minimum size |
|---|---|
| Ed25519 | 256 bits |
| ECDSA | 256 bits |
| RSA | 2048 bits |
| DSA/DSS | 1024 bits |

- Keys must be in OpenSSH `authorized_keys` format.[^2]
- No post-quantum user key such as [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) is documented (checked 2026-12-05).[^2]

### Bitbucket Data Center SSH

- Bitbucket 7.17.0 "has its own SSHD based on Apache SSHD 2.7.0"; Apache SSHD 2.6.0 removed SHA-1 key exchange by default.[^7]
- Administrator properties in `bitbucket.properties`, documented for Data Center 10.5:[^4]

| Property | Default | Effect |
|---|---|---|
| `plugin.ssh.disabled.key.exchanges` | no value listed | key exchange algorithms to disable |
| `plugin.ssh.disabled.ciphers` | `arcfour128`, `arcfour256`, `aes128-cbc`, `aes192-cbc`, `aes256-cbc`, `3des-cbc`, `blowfish-cbc` | ciphers to disable |
| `plugin.ssh.disabled.macs` | `hmac-md5`, `hmac-sha1-96`, `hmac-md5-96` | MACs to disable |
| `plugin.ssh.disabled.signatures` | no value listed | signature algorithms to disable; example `ssh-dss`, `ssh-rsa` |
| `plugin.ssh.dhgex.allow-sha1` | `false` | allows Diffie-Hellman SHA-1 key exchange |
| `plugin.ssh.port` | `7999` | SSH listen port |

- Overriding a property does not append the defaults; they "should be included explicitly".[^4]
- Host key and user key types are not listed on the pages checked (checked 2026-12-05).[^4][^5]

## Versions

| Change | Date | Applies to | Source |
|---|---|---|---|
| mlkem768x25519-sha256 key exchange added | 2026-07-06 | Cloud | Jira[^1] |
| `ssh.bitbucket.org` required; brownouts of `bitbucket.org` SSH | 2026-11-12 to 2026-12-09 | Cloud | community post[^3] |
| SSH through `bitbucket.org` removed | 2026-12-10 | Cloud | community post[^3] |
| Apache SSHD 2.7.0, SHA-1 key exchange off by default | 7.17.0 | Data Center | knowledge base[^7] |

## Configuration

- Cloud: no setting; the client must offer mlkem768x25519-sha256. Check with `ssh -Q kex`; see [OpenSSH](/software/openssh/).
- Cloud classical algorithms cannot be disabled by a customer (checked 2026-12-05).
- Data Center: disable classical key exchange with `plugin.ssh.disabled.key.exchanges`.[^4]

## HTTPS

- Atlassian documents TLS 1.2 or later for Bitbucket Cloud, `bitbucket.io` sites and API calls, with named TLS 1.3 and TLS 1.2 cipher suites; no key agreement group or post-quantum algorithm is listed (checked 2026-12-05).[^6]

## Vendor commitments

- Nothing published beyond the 2026-07-06 comment (checked 2026-12-05).

## Proofs

The proofs below record what the servers offer.

```proof
bitbucket-ssh
bitbucket-https
```

## References

[^1]: Atlassian Jira, BCLOUD-23914, "OpenSSH 9.6+ Warning - Request for Post-Quantum Key Exchange Support in Bitbucket Cloud", created 2025-11-03, closed 2026-07-06. https://jira.atlassian.com/browse/BCLOUD-23914 (accessed 2026-12-05)
[^2]: Atlassian Support, "Configure SSH and two-step verification", Bitbucket Cloud. https://support.atlassian.com/bitbucket-cloud/docs/configure-ssh-and-two-step-verification/ (accessed 2026-12-05)
[^3]: Atlassian Community, "Upcoming change to Bitbucket Cloud SSH access: move from bitbucket.org to ssh.bitbucket.org", updated 2026-10-21. https://community.atlassian.com/forums/Bitbucket-articles/Upcoming-change-to-Bitbucket-Cloud-SSH-access-move-from/ba-p/3234032 (accessed 2026-12-05)
[^4]: Atlassian Documentation, "Configuration properties", Bitbucket Data Center 10.5. https://confluence.atlassian.com/bitbucketserver/bitbucket-data-center-and-server-configuration-properties-776640155.html (accessed 2026-12-05)
[^5]: Atlassian Documentation, "SSH user keys for personal use", Bitbucket Data Center 10.5. https://confluence.atlassian.com/bitbucketserver/ssh-user-keys-for-personal-use-776639793.html (accessed 2026-12-05)
[^6]: Atlassian Support, "Supported security protocols for Atlassian cloud apps". https://support.atlassian.com/security-and-access-policies/docs/supported-security-protocols-for-atlassian-cloud-products/ (accessed 2026-12-05)
[^7]: Atlassian Support, ""No kex alg" during Git client operations after Bitbucket Server and Data Center upgrade", updated 2025-09-26. https://support.atlassian.com/bitbucket-data-center/kb/no-kex-alg-during-git-client-operations-after-bitbucket-server-and-data-center-upgrade/ (accessed 2026-12-05)
