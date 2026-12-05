---
title: GitHub Enterprise Server
description: Self-hosted GitHub, released in numbered versions.
vendor: GitHub
website: https://docs.github.com/en/enterprise-server@latest
purl: pkg:generic/github-enterprise-server
---

[GitHub Enterprise Server](https://docs.github.com/en/enterprise-server@latest) is the version of GitHub that a customer installs and runs on its own infrastructure, with its own SSH and HTTPS interfaces.

Hybrid [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) key exchange for SSH is planned for version 3.24, which is not yet released.[^1] [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/) was announced for version 3.19, but the 3.19 release notes do not mention it (checked 2026-12-05).[^2][^3] From version 3.19 an administrator can set the SSH key exchange, signature type, cipher and MAC lists, and the TLS cipher suites, which is how classical SSH key exchange can be disabled.[^4][^6] SSH host and user authentication are classical, and nothing is published about post-quantum key agreement for the HTTPS interface.

{: .progress }
> Version 3.24 adds mlkem768x25519-sha256; the other SSH changes take effect in 3.25 (2026-09-22, no release dates).[^1]

## Cryptographic operations

Newest version with published documentation: 3.22 (checked 2026-12-05).

- **SSH key exchange:** server on port 22 (Git) and 122 (admin shell).[^4] See [SSH](/protocols/ssh/). The default list is unpublished; print it with `ghe-crypto list ssh-kex-algorithms`.
- **SSH authentication:** classical (`ssh-ed25519`, `ecdsa-sha2-nistp521`, `ecdsa-sha2-nistp384` as examples).[^4] From 3.19 host keys on ports 22 and 122 no longer advertise SHA-1 `ssh-rsa`.[^3]
- **HTTPS:** ports 443 and 8443; TLS 1.2 and 1.3 cipher suites configurable; no setting for key agreement groups and no mention of post-quantum groups (checked 2026-12-05).[^4]

## Versions

| Change | Version | Package URL | State | Source |
|---|---|---|---|---|
| SSH and TLS algorithm lists configurable | 3.19 | `pkg:generic/github-enterprise-server@3.19` | {green}released |[^6] |
| SHA-1 `ssh-rsa` no longer advertised for host keys | 3.19 | `pkg:generic/github-enterprise-server@3.19` | {green}released |[^3] |
| sntrup761x25519-sha512 key exchange | 3.19 | `pkg:generic/github-enterprise-server@3.19` | announced; not in the release notes |[^2][^3] |
| mlkem768x25519-sha256 key exchange | 3.24 | `pkg:generic/github-enterprise-server@3.24` | planned |[^1] |
| SHA-1 `ssh-rsa` signature type removed | 3.25 | `pkg:generic/github-enterprise-server@3.25` | planned |[^1] |
| `diffie-hellman-group-exchange-sha256` removed | 3.25 | `pkg:generic/github-enterprise-server@3.25` | planned |[^1] |
| New RSA keys must be 3072 bits or more | 3.25 | `pkg:generic/github-enterprise-server@3.25` | planned |[^1] |

- The 2025 announcement says "This will also be included in GitHub Enterprise Server 3.19";[^2] the release notes have no entry.[^3] `ghe-crypto list ssh-kex-algorithms` on 3.19 would settle it.
- The SHA-1 HTTPS sunset on github.com does not apply to Enterprise Server.[^5]

## Configuration

- Enabling PQC: no setting; depends on whether the default list includes a hybrid algorithm.
- Disabling classical:

{: .guidance }
> Restrict SSH key exchange with `ghe-config github-ssl.ssh-kex-algorithms 'kex1,kex2'`, after `ghe-crypto check`.[^4]

```
ghe-crypto check ssh-kex-algorithms kex1,kex2
ghe-config github-ssl.ssh-kex-algorithms 'kex1,kex2'
ghe-config-check
ghe-config-apply
```

- Same for `github-ssl.ssh-signature-types`, `github-ssl.ssh-ciphers`, `github-ssl.ssh-mac-algorithms`, `github-ssl.tlsv12-ciphersuites`, `github-ssl.tlsv13-ciphersuites`. "Overly restrictive cipher suites may prevent clients from connecting".[^4] No post-quantum signature type is documented.

## References

[^1]: GitHub Changelog, "Security improvements for SSH", 2026-09-22. https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/ (accessed 2026-12-05)
[^2]: GitHub Blog, "Post-quantum security for SSH access on GitHub", 2025-09-15. https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/ (accessed 2026-12-05)
[^3]: GitHub Docs, "Release notes", Enterprise Server 3.19. https://docs.github.com/en/enterprise-server@3.19/admin/release-notes (accessed 2026-12-05)
[^4]: GitHub Docs, "Configuring TLS and SSH ciphers", Enterprise Server 3.22. https://docs.github.com/en/enterprise-server@3.22/admin/configuring-settings/hardening-security-for-your-enterprise/configuring-tls-and-ssh-ciphers (accessed 2026-12-05)
[^5]: GitHub Changelog, "Sunsetting SHA-1 in HTTPS on GitHub", 2026-04-20. https://github.blog/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github (accessed 2026-12-05)
[^6]: GitHub Changelog, "GitHub Enterprise Server 3.19 is now generally available", 2025-12-10. "You can now configure SSH and TLS ciphers for greater flexibility and control over which ciphers are used". https://github.blog/changelog/2025-12-10-github-enterprise-server-3-19-is-now-generally-available (accessed 2026-12-05)
