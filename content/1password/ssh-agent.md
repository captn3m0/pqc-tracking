---
title: 1Password SSH agent
description: SSH agent in 1Password that holds Ed25519 and RSA keys; no post-quantum SSH key type is documented.
vendor: 1Password
website: https://developer.1password.com/docs/ssh/
---

The [1Password SSH Agent](https://www.1password.dev/ssh/agent) uses the SSH keys you have saved in 1Password to seamlessly integrate with your Git and SSH workflows. It authenticates your Git and SSH clients without those clients ever being able to read your private key. 

It only supports [Ed25519](/algorithms/ed25519/) and [RSA](/algorithms/rsa/) (2048, 3072 or 4096 bits) keys. No post-quantum or hybrid key type is documented[^2][^3], 1Password has published no SSH agent roadmap for post-quantum keys (checked 2026-12-05); its post-quantum posts cover hybrid `X25519MLKEM768` for its web application and [ML-DSA](/algorithms/ml-dsa/) passkeys from version 8.12.44, and do not mention SSH.[^4][^5]

## Mitigation

You can consider upgrading to 3072/4096-bit RSA keys or use a different SSH agent.

## References

[^1]: OpenBSD manual pages, ssh-agent(1): "ssh-agent is a program to hold private keys used for public key authentication." https://man.openbsd.org/ssh-agent.1 (accessed 2026-12-05)
[^2]: 1Password Developer, "Manage SSH keys", section "Supported SSH key types". https://www.1password.dev/ssh/manage-keys/ (accessed 2026-12-05; https://developer.1password.com/docs/ssh/manage-keys/ redirects there)
[^3]: 1Password Developer, "1Password SSH agent", key item types `Ed25519` or `RSA`. https://www.1password.dev/ssh/agent.md (accessed 2026-12-05)
[^4]: 1Password Blog, "Post-quantum cryptography", Daryl Martin, 2026-03-31. https://1password.com/blog/post-quantum-cryptography (accessed 2026-12-05)
[^5]: 1Password Blog, "Post-quantum passkeys", 2026-10-20: "Starting on version 8.12.44, 1Password will support using the post-quantum safe algorithm, ML-DSA, for passkeys." https://1password.com/blog/post-quantum-passkeys (accessed 2026-12-05)
[^6]: 1Password Blog, "Post-quantum TLS without code changes", Daryl Martin, 2026-09-21: "As we address each priority, our cryptographic inventory will guide us to the next." https://1password.com/blog/post-quantum-tls-without-code-changes (accessed 2026-12-05)
