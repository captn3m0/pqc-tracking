---
title: 1Password SSH agent
description: SSH agent in 1Password that holds Ed25519 and RSA keys; no post-quantum SSH key type is documented.
vendor: 1Password
website: https://developer.1password.com/docs/ssh/
reviewed: 2026-12-05
---

## Summary

- An SSH agent holds private keys and signs for user authentication; key exchange is done by the SSH client and server, so the question here is only which signature key types the agent can hold.[^1]
- The agent holds [Ed25519](/algorithms/ed25519/) and [RSA](/algorithms/rsa/) (2048, 3072 or 4096 bits) keys; 1Password says "Other key lengths and other key types, such as DSA or ECDSA keys, aren't supported". It is **classical** and no post-quantum or hybrid key type is documented (checked 2026-12-05).[^2][^3]
- 1Password has published no SSH agent roadmap for post-quantum keys (checked 2026-12-05); its post-quantum posts cover hybrid `X25519MLKEM768` for its web application and [ML-DSA](/algorithms/ml-dsa/) passkeys from version 8.12.44, and do not mention SSH.[^4][^5]
- The company calls its TLS change "the first phase of a broader post-quantum roadmap" and has dated no later phase.[^4][^6]

## Mitigation

No mitigation is published by 1Password (checked 2026-12-05). Key exchange is the SSH client's job; see [OpenSSH](/software/openssh/).

## References

[^1]: OpenBSD manual pages, ssh-agent(1): "ssh-agent is a program to hold private keys used for public key authentication." https://man.openbsd.org/ssh-agent.1 (accessed 2026-12-05)
[^2]: 1Password Developer, "Manage SSH keys", section "Supported SSH key types". https://www.1password.dev/ssh/manage-keys/ (accessed 2026-12-05; https://developer.1password.com/docs/ssh/manage-keys/ redirects there)
[^3]: 1Password Developer, "1Password SSH agent", key item types `Ed25519` or `RSA`. https://www.1password.dev/ssh/agent.md (accessed 2026-12-05)
[^4]: 1Password Blog, "Post-quantum cryptography", Daryl Martin, 2026-03-31. https://1password.com/blog/post-quantum-cryptography (accessed 2026-12-05)
[^5]: 1Password Blog, "Post-quantum passkeys", 2026-10-20: "Starting on version 8.12.44, 1Password will support using the post-quantum safe algorithm, ML-DSA, for passkeys." https://1password.com/blog/post-quantum-passkeys (accessed 2026-12-05)
[^6]: 1Password Blog, "Post-quantum TLS without code changes", Daryl Martin, 2026-09-21: "As we address each priority, our cryptographic inventory will guide us to the next." https://1password.com/blog/post-quantum-tls-without-code-changes (accessed 2026-12-05)
