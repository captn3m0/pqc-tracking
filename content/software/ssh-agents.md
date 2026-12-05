---
title: SSH agents
description: Which key types the widely used SSH agents can hold, and whether any holds a post-quantum or hybrid signature key type.
---

An SSH agent holds a user's private keys and signs on their behalf when a client authenticates; it takes no part in key exchange, which the SSH client and server do.[^1] This page covers which key types the widely used agents can hold. For key exchange see [OpenSSH](/software/openssh/).

The hybrid key type [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) is in OpenSSH's key type table from 10.6. Of the other agents below, only a Win32-OpenSSH preview build defines it, and KeePassXC has an open pull request for it.[^2][^3][^4] Secretive holds pure [ML-DSA](/algorithms/ml-dsa/) keys, and no other agent below holds a post-quantum key type (checked 2026-12-05).

## Agents

Where a row says "no issue found", the project's tracker was searched for `mldsa`, `ML-DSA`, `post-quantum` and `ssh-mldsa44-ed25519` on 2026-12-05.

| Agent | Key types it can hold | Post-quantum or hybrid key type | Source |
|---|---|---|---|
| OpenSSH `ssh-agent`, see [OpenSSH](/software/openssh/) | Any type `ssh-keygen` makes; `ssh-agent.c` names none | available: `ssh-mldsa44-ed25519` from 10.6, compiled in with `USE_MLDSA`; `ssh-agent(1)` does not list key types |[^1][^2][^3] |
| GnuPG `gpg-agent` with SSH support, see [GnuPG](/software/gnupg/) | `ssh-ed25519`, `ssh-rsa`, `ssh-dss`, `ecdsa-sha2-nistp256`, `-nistp384`, `-nistp521` and their certificate types | classical: no ML-DSA or Dilithium name in `agent/command-ssh.c`; no tracker search done, not checked |[^5] |
| Pageant (PuTTY) | PuTTYgen makes RSA, DSA, ECDSA and EdDSA keys; the Pageant page lists no types | classical: no ML-DSA entry in the PuTTY 0.85 changes (2026-08-16) or wishlist; PuTTY 0.83 added ML-KEM key exchange only |[^6][^7][^8] |
| Windows OpenSSH agent (Win32-OpenSSH) | As OpenSSH; no separate list found | preview: `USE_MLDSA` is defined in the v10.4.0.0 build configuration, for the experimental 10.4 name `ssh-mldsa44-ed25519@openssh.com`; whether `ssh-agent.exe` holds it is not checked; the 10.6 name is requested in issue 2504, open, created 2026-12-03 |[^9][^10] |
| GNOME Keyring / `gcr-ssh-agent` | Whatever the installed OpenSSH `ssh-agent` supports, since `gcr-ssh-agent` starts `ssh-agent -D`; its `.pub` parser names `ssh-rsa`, `ssh-dss`, `ssh-ed25519` and `ecdsa-*` | not documented: no mention in source or NEWS; GNOME tracker not checked, the server refused the request |[^11] |
| KeePassXC SSH agent integration | `ssh-dss`, `ssh-rsa`, `ecdsa-sha2-nistp256`, `-nistp384`, `-nistp521`, `ssh-ed25519`, `sk-ecdsa-sha2-nistp256@openssh.com`, `sk-ssh-ed25519@openssh.com`; adds keys to an external agent | in progress: pull request 13522 (open, created 2026-07-13, updated 2026-12-05) and request 13507 (open); release 2.8.0 (2026-10-21) fails with "Unknown key type" |[^12][^13][^14] |
| Bitwarden SSH agent (desktop app) | Ed25519, ECDSA and RSA (SHA-256 and SHA-512) | classical: no other type in source; no issue found (checked 2026-12-05); help pages not checked |[^15] |
| yubikey-agent (FiloSottile) | PIV keys: RSA or ECDSA P-256 | classical: no issue found (checked 2026-12-05); latest tag v0.1.6; see [YubiKey](/yubico/yubikey/) for the PIV algorithms |[^16][^17] |
| Secretive, see [Secretive](/software/secretive/) | ECDSA P-256; ML-DSA-65 and ML-DSA-87 on macOS 26 or later; smart card keys | available: pure `ssh-mldsa-65` and `ssh-mldsa-87` since 3.0.0; hybrid `ssh-mldsa44-ed25519` requested, issue 816 open |[^18] |
| 1Password SSH agent, see [1Password SSH agent](/1password/ssh-agent/) | Ed25519; RSA 2048, 3072, 4096 | classical: no post-quantum key type documented (checked 2026-12-05) |[^19] |

## References

[^1]: OpenBSD manual pages, ssh-agent(1): "ssh-agent is a program to hold private keys used for public key authentication." https://man.openbsd.org/ssh-agent.1 (accessed 2026-12-05)
[^2]: OpenSSH release notes, 10.6 (2026-10-06): "All: enable hybrid post-quantum ssh-mldsa44-ed25519 signature algorithm". https://www.openssh.org/releasenotes.html#10.6 (accessed 2026-12-05)
[^3]: OpenSSH source, `sshkey.c` lines 95-98 and 127-130, tag V_10_6_P2, commit e9c0339ed598bd96aa814be2c776b6c3c2357ab4; `ssh-agent.c` at the same commit contains no key type name. https://github.com/openssh/openssh-portable/blob/e9c0339ed598bd96aa814be2c776b6c3c2357ab4/sshkey.c#L95-L130 (accessed 2026-12-05)
[^4]: KeePassXC, pull request 13522, "SSH Agent: Add support for ML-DSA-44/Ed25519 keys". https://github.com/keepassxreboot/keepassxc/pull/13522 (accessed 2026-12-05)
[^5]: GnuPG source, `agent/command-ssh.c` lines 331-356, commit 52c687ba11736fe51c461b1e8f9f79370d792365. https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/agent/command-ssh.c#L331-L356 (accessed 2026-12-05)
[^6]: PuTTY, "Chapter 8: Using PuTTYgen": "PuTTYgen generates RSA, DSA, ECDSA, and EdDSA keys." https://the.earth.li/~sgtatham/putty/latest/htmldoc/Chapter8.html (accessed 2026-12-05)
[^7]: PuTTY, changes, releases 0.83 (2025-02-08) to 0.85 (2026-08-16). https://www.chiark.greenend.org.uk/~sgtatham/putty/changes.html (accessed 2026-12-05)
[^8]: PuTTY, wishlist. https://www.chiark.greenend.org.uk/~sgtatham/putty/wishlist/ (accessed 2026-12-05)
[^9]: Win32-OpenSSH, release 10.4.0.0p1-Preview, 2026-10-20, "preview-release (non-production ready)"; and `contrib/win32/openssh/config.h.vs` line 1783 `#define USE_MLDSA 1` in PowerShell/openssh-portable tag v10.4.0.0, commit 274893f8d1fe86c4d128b514c3af4bc10cdc0c99. https://github.com/PowerShell/Win32-OpenSSH/releases/tag/10.4.0.0p1-Preview and https://github.com/PowerShell/openssh-portable/blob/274893f8d1fe86c4d128b514c3af4bc10cdc0c99/contrib/win32/openssh/config.h.vs#L1783 (accessed 2026-12-05)
[^10]: Win32-OpenSSH, issue 2504, "OpenSSH 10.6 preview release for standardized `ssh-mldsa44-ed25519`?", 2026-12-03. https://github.com/PowerShell/Win32-OpenSSH/issues/2504 (accessed 2026-12-05)
[^11]: GNOME gcr source, `gcr/gcr-ssh-agent-process.c` (runs `SSH_AGENT_EXECUTABLE` with `-D`) and `gcr/gcr-openssh.c` lines 119-126, commit f54fba95d6590b8d501382fc4edd52965aa3dfec, and `NEWS`. https://github.com/GNOME/gcr/blob/f54fba95d6590b8d501382fc4edd52965aa3dfec/gcr/gcr-openssh.c#L119-L126 (accessed 2026-12-05)
[^12]: KeePassXC source, `src/sshagent/OpenSSHKey.cpp` lines 551-558 and 571, tag 2.8.0, commit fef511f45c191745b3822e2585de8e050daeada2. https://github.com/keepassxreboot/keepassxc/blob/fef511f45c191745b3822e2585de8e050daeada2/src/sshagent/OpenSSHKey.cpp#L551-L571 (accessed 2026-12-05)
[^13]: KeePassXC, issue 13507, "Add support for new SSH key type `ssh-mldsa44-ed25519`", 2026-07-08. https://github.com/keepassxreboot/keepassxc/issues/13507 (accessed 2026-12-05)
[^14]: KeePassXC, release 2.8.0, 2026-10-21. https://github.com/keepassxreboot/keepassxc/releases/tag/2.8.0 (accessed 2026-12-05)
[^15]: Bitwarden clients source, `apps/desktop/desktop_native/ssh_agent/src/agent.rs` lines 12-15 and `src/crypto/mod.rs` lines 6-10, commit 51b9d34dd2ec973aa33ec74bdf8143edf4698fb2. https://github.com/bitwarden/clients/blob/51b9d34dd2ec973aa33ec74bdf8143edf4698fb2/apps/desktop/desktop_native/ssh_agent/src/agent.rs#L12-L15 (accessed 2026-12-05)
[^16]: yubikey-agent, README: "any PIV token with an RSA or ECDSA P-256 key and certificate in the Authentication slot should work". https://github.com/FiloSottile/yubikey-agent/blob/v0.1.6/README.md (accessed 2026-12-05)
[^17]: yubikey-agent, tag v0.1.6, commit 7449ff99ee46c4d32e010aeb5a585ee01590d2d7. https://github.com/FiloSottile/yubikey-agent/tree/7449ff99ee46c4d32e010aeb5a585ee01590d2d7 (accessed 2026-12-05)
[^18]: Secretive, release v3.0.0, 2025-09-14, and issue 816. https://github.com/maxgoedjen/secretive/releases/tag/v3.0.0 (accessed 2026-12-05)
[^19]: 1Password Developer, "Manage SSH keys". https://www.1password.dev/ssh/manage-keys/ (accessed 2026-12-05)
