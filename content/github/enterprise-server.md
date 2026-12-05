---
title: GitHub Enterprise Server
description: Self-hosted GitHub, released in numbered versions.
vendor: GitHub
website: https://docs.github.com/en/enterprise-server@latest
purl: pkg:generic/github-enterprise-server
reviewed: 2026-12-05
---

GitHub Enterprise Server is the self-hosted edition of GitHub. An administrator runs it and controls its configuration. The newest version with published documentation is 3.22 (checked 2026-12-05).

## Summary

- [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) key exchange for SSH is planned for version 3.24, which is not yet released.[^1]
- [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/) was announced for version 3.19, but the 3.19 release notes do not mention it (checked 2026-12-05).[^2][^3]
- An administrator can set the SSH key exchange, signature type, cipher and MAC lists, and the TLS cipher suites, from version 3.19.[^4][^6] This is how classical SSH key exchange can be disabled.
- Nothing is published about post-quantum key agreement for the HTTPS interface (checked 2026-12-05).
- SSH host and user authentication are classical.

## Cryptographic operations

### SSH key exchange

The instance is the server, on port 22 for Git and port 122 for the administrative shell.[^4] See [SSH](/protocols/ssh/).

GitHub does not publish the default key exchange list. An administrator can print it on the instance with `ghe-crypto list ssh-kex-algorithms`.[^4] The examples in the documentation use `curve25519-sha256`, `curve25519-sha256@libssh.org` and `ecdh-sha2-nistp521`; these are examples, not the stated defaults.[^4]

### SSH host and user authentication

Classical. The signature type examples in the documentation are `ssh-ed25519`, `ecdsa-sha2-nistp521` and `ecdsa-sha2-nistp384`.[^4] From 3.19 the instance "no longer advertises the ssh-rsa signature algorithm (which uses SHA-1) for server host keys on ports 22 and 122".[^3]

### HTTPS

The instance is the server, on port 443 for the web interface and port 8443 for the management console.[^4] TLS 1.2 and TLS 1.3 cipher suites are configurable. The documentation has no setting for key agreement groups and does not mention post-quantum groups (checked 2026-12-05).

## Versions

| Change | Version | Package URL | State | Source |
|---|---|---|---|---|
| SSH and TLS algorithm lists configurable | 3.19 | `pkg:generic/github-enterprise-server@3.19` | released |[^6] |
| SHA-1 `ssh-rsa` no longer advertised for host keys | 3.19 | `pkg:generic/github-enterprise-server@3.19` | released |[^3] |
| sntrup761x25519-sha512 key exchange | 3.19 | `pkg:generic/github-enterprise-server@3.19` | announced; not in the release notes |[^2][^3] |
| mlkem768x25519-sha256 key exchange | 3.24 | `pkg:generic/github-enterprise-server@3.24` | planned |[^1] |
| SHA-1 `ssh-rsa` signature type removed | 3.25 | `pkg:generic/github-enterprise-server@3.25` | planned |[^1] |
| `diffie-hellman-group-exchange-sha256` removed | 3.25 | `pkg:generic/github-enterprise-server@3.25` | planned |[^1] |
| New RSA keys must be 3072 bits or more | 3.25 | `pkg:generic/github-enterprise-server@3.25` | planned |[^1] |

On sntrup761x25519-sha512: the 2025 announcement says "This will also be included in GitHub Enterprise Server 3.19."[^2] The 3.19 release notes contain no entry for it or for post-quantum key exchange.[^3] The two sources do not contradict each other, but the release notes do not confirm the announcement. Running `ghe-crypto list ssh-kex-algorithms` on a 3.19 instance would settle it.

The sunset of SHA-1 in HTTPS on github.com does not apply to Enterprise Server.[^5]

## Configuration

### Enabling PQC

No setting is documented. Whether a hybrid algorithm is in the default list depends on the version; see above.

### Disabling classical algorithms

An administrator can restrict SSH key exchange to chosen algorithms. Check the list first, set it, then apply:[^4]

```
ghe-crypto check ssh-kex-algorithms kex1,kex2
ghe-config github-ssl.ssh-kex-algorithms 'kex1,kex2'
ghe-config-check
ghe-config-apply
```

The same pattern applies to `github-ssl.ssh-signature-types`, `github-ssl.ssh-ciphers`, `github-ssl.ssh-mac-algorithms`, `github-ssl.tlsv12-ciphersuites` and `github-ssl.tlsv13-ciphersuites`.[^4]

The documentation warns: "Configuring overly restrictive cipher suites may prevent clients from connecting to your instance."[^4] Clients that do not support a listed algorithm cannot connect.

SSH signature types can be restricted but not moved to a post-quantum type, because none is documented.

## Vendor commitments

- 2026-09-22: "These changes will all take effect in GitHub Enterprise Server in version 3.25, except for the addition of mlkem768x25519-sha256, which will take effect in version 3.24."[^1] No release dates are given.

## References

[^1]: GitHub Changelog, "Security improvements for SSH", 2026-09-22. https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/ (accessed 2026-12-05)
[^2]: GitHub Blog, "Post-quantum security for SSH access on GitHub", 2025-09-15. https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/ (accessed 2026-12-05)
[^3]: GitHub Docs, "Release notes", Enterprise Server 3.19. https://docs.github.com/en/enterprise-server@3.19/admin/release-notes (accessed 2026-12-05)
[^4]: GitHub Docs, "Configuring TLS and SSH ciphers", Enterprise Server 3.22. https://docs.github.com/en/enterprise-server@3.22/admin/configuring-settings/hardening-security-for-your-enterprise/configuring-tls-and-ssh-ciphers (accessed 2026-12-05)
[^5]: GitHub Changelog, "Sunsetting SHA-1 in HTTPS on GitHub", 2026-04-20. https://github.blog/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github (accessed 2026-12-05)
[^6]: GitHub Changelog, "GitHub Enterprise Server 3.19 is now generally available", 2025-12-10. "You can now configure SSH and TLS ciphers for greater flexibility and control over which ciphers are used". https://github.blog/changelog/2025-12-10-github-enterprise-server-3-19-is-now-generally-available (accessed 2026-12-05)
