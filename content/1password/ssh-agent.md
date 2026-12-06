---
title: 1Password SSH agent
icon: 1password
description: SSH agent in 1Password that holds Ed25519 and RSA keys; no post-quantum SSH key type is documented.
vendor: 1Password
website: https://developer.1password.com/docs/ssh/
alternate_urls: /op
---

The [1Password SSH Agent](https://www.1password.dev/ssh/agent) uses the SSH keys you have saved in 1Password to seamlessly integrate with your Git and SSH workflows. It authenticates your Git and SSH clients without those clients ever being able to read your private key. 

It only supports [Ed25519](/ed25519/) and [RSA](/rsa/) (2048, 3072 or 4096 bits) keys. No post-quantum or hybrid key type is [documented](https://www.1password.dev/ssh/manage-keys/), 1Password has published no SSH agent roadmap for post-quantum keys; its [post-quantum posts](https://1password.com/blog/post-quantum-cryptography) cover hybrid `X25519MLKEM768` for its web application and [ML-DSA](/ml-dsa/) [passkeys](/webauthn/) from [version 8.12.44](https://1password.com/blog/post-quantum-passkeys), and do not mention SSH.

## Mitigation

You can consider upgrading to 3072/4096-bit RSA keys or use a different SSH agent.
