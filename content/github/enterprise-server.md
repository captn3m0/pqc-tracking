---
title: GitHub Enterprise Server
description: Self-hosted GitHub, released in numbered versions.
vendor: GitHub
website: https://docs.github.com/en/enterprise-server@latest
purl: pkg:generic/github-enterprise-server
---

[GitHub Enterprise Server](https://docs.github.com/en/enterprise-server@latest) is the version of GitHub that a customer installs and runs on its own infrastructure, with its own SSH and HTTPS interfaces.

Hybrid [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) key exchange for SSH is planned for version 3.24, which is not [yet released](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/). [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/) was announced for version 3.19, but the [3.19 release notes do not mention it](https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/). From version 3.19 an administrator can set the SSH key exchange, signature type, cipher and MAC lists, and the TLS cipher suites, which is how [classical SSH key exchange can be disabled](https://docs.github.com/en/enterprise-server@3.22/admin/configuring-settings/hardening-security-for-your-enterprise/configuring-tls-and-ssh-ciphers). SSH host and user authentication are classical, and nothing is published about post-quantum key agreement for the HTTPS interface.

{: .progress }
> Version 3.24 adds mlkem768x25519-sha256; the other SSH changes take effect in 3.25 (2026-09-22, no release dates).

## Cryptographic operations

Newest version with published documentation: 3.22.

- **SSH key exchange:** server on port 22 (Git) and 122 ([admin shell](https://docs.github.com/en/enterprise-server@3.22/admin/configuring-settings/hardening-security-for-your-enterprise/configuring-tls-and-ssh-ciphers)). See [SSH](/protocols/ssh/). The default list is unpublished; print it with `ghe-crypto list ssh-kex-algorithms`.
- **SSH authentication:** classical (`ssh-ed25519`, `ecdsa-sha2-nistp521`, `ecdsa-sha2-nistp384` as examples). From 3.19 host keys on ports 22 and [122 no longer advertise SHA-1 `ssh-rsa`](https://docs.github.com/en/enterprise-server@3.19/admin/release-notes).
- **HTTPS:** ports 443 and 8443; TLS 1.2 and 1.3 cipher suites configurable; no setting for key agreement groups and no mention of post-quantum groups.

## Versions

| Change | Version | Package URL | State | Source |
|---|---|---|---|---|
| SSH and TLS algorithm lists configurable | 3.19 | `pkg:generic/github-enterprise-server@3.19` | {green}released | [release notes](https://github.blog/changelog/2025-12-10-github-enterprise-server-3-19-is-now-generally-available) |
| SHA-1 `ssh-rsa` no longer advertised for host keys | 3.19 | `pkg:generic/github-enterprise-server@3.19` | {green}released | [release notes](https://docs.github.com/en/enterprise-server@3.19/admin/release-notes) |
| sntrup761x25519-sha512 key exchange | 3.19 | `pkg:generic/github-enterprise-server@3.19` | announced; not in the release notes | [announcement](https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/) |
| mlkem768x25519-sha256 key exchange | 3.24 | `pkg:generic/github-enterprise-server@3.24` | planned | [release notes](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/) |
| SHA-1 `ssh-rsa` signature type removed | 3.25 | `pkg:generic/github-enterprise-server@3.25` | planned | [release notes](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/) |
| `diffie-hellman-group-exchange-sha256` removed | 3.25 | `pkg:generic/github-enterprise-server@3.25` | planned | [release notes](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/) |
| New RSA keys must be 3072 bits or more | 3.25 | `pkg:generic/github-enterprise-server@3.25` | planned | [release notes](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/) |

- The 2025 announcement says ["This will also be included in GitHub Enterprise Server 3.19"](https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/); the [release notes have no entry](https://docs.github.com/en/enterprise-server@3.19/admin/release-notes). `ghe-crypto list ssh-kex-algorithms` on 3.19 would settle it.
- The SHA-1 HTTPS sunset on [github.com does not apply to Enterprise Server](https://github.blog/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github).

## Configuration

- Enabling PQC: no setting; depends on whether the default list includes a hybrid algorithm.
- Disabling classical:

{: .guidance }
> Restrict SSH key exchange with `ghe-config github-ssl.ssh-kex-algorithms 'kex1,kex2'`, [after `ghe-crypto check`](https://docs.github.com/en/enterprise-server@3.22/admin/configuring-settings/hardening-security-for-your-enterprise/configuring-tls-and-ssh-ciphers).

```
ghe-crypto check ssh-kex-algorithms kex1,kex2
ghe-config github-ssl.ssh-kex-algorithms 'kex1,kex2'
ghe-config-check
ghe-config-apply
```

- Same for `github-ssl.ssh-signature-types`, `github-ssl.ssh-ciphers`, `github-ssl.ssh-mac-algorithms`, `github-ssl.tlsv12-ciphersuites`, `github-ssl.tlsv13-ciphersuites`. "Overly restrictive cipher suites may prevent clients from connecting". No post-quantum signature type is documented.
