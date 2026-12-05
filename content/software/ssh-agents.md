---
title: SSH agents
description: Which key types the widely used SSH agents can hold, and whether any holds a post-quantum or hybrid signature key type.
---

An SSH agent holds a user's private keys and signs on their behalf when a client authenticates; it takes no part in key exchange, which the SSH client and server do. This page covers which key types the widely used agents can hold. For key exchange see [OpenSSH](/software/openssh/).

The hybrid key type [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) is in [OpenSSH's key type table](https://www.openssh.org/releasenotes.html#10.6) from 10.6. Of the other agents below, only a Win32-OpenSSH preview build defines it, and KeePassXC has an open pull request for it. Secretive holds pure [ML-DSA](/algorithms/ml-dsa/) keys, and no other agent below holds a post-quantum key type.

## Agents

Where a row says "no issue found", the project's tracker was searched for `mldsa`, `ML-DSA`, `post-quantum` and `ssh-mldsa44-ed25519` on 2026-12-05.

| Agent | Key types it can hold | Post-quantum or hybrid key type | Source |
|---|---|---|---|
| OpenSSH `ssh-agent`, see [OpenSSH](/software/openssh/) | Any type `ssh-keygen` makes; `ssh-agent.c` names none | available: `ssh-mldsa44-ed25519` from 10.6, compiled in with `USE_MLDSA`; `ssh-agent(1)` does not list key types | [docs](https://man.openbsd.org/ssh-agent.1) |
| GnuPG `gpg-agent` with SSH support, see [GnuPG](/software/gnupg/) | `ssh-ed25519`, `ssh-rsa`, `ssh-dss`, `ecdsa-sha2-nistp256`, `-nistp384`, `-nistp521` and their certificate types | classical: no ML-DSA or Dilithium name in `agent/command-ssh.c`; no tracker search done, not checked | [docs](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/agent/command-ssh.c#L331-L356) |
| Pageant (PuTTY) | PuTTYgen makes RSA, DSA, ECDSA and EdDSA keys; the Pageant page lists no types | classical: no ML-DSA entry in the PuTTY 0.85 changes (2026-08-16) or wishlist; PuTTY 0.83 added ML-KEM key exchange only | [docs](https://the.earth.li/~sgtatham/putty/latest/htmldoc/Chapter8.html) |
| Windows OpenSSH agent (Win32-OpenSSH) | As OpenSSH; no separate list found | preview: `USE_MLDSA` is defined in the v10.4.0.0 build configuration, for the experimental 10.4 name `ssh-mldsa44-ed25519@openssh.com`; whether `ssh-agent.exe` holds it is not checked; the 10.6 name is requested in issue 2504, open, created 2026-12-03 | [release notes](https://github.com/PowerShell/Win32-OpenSSH/releases/tag/10.4.0.0p1-Preview) |
| GNOME Keyring / `gcr-ssh-agent` | Whatever the installed OpenSSH `ssh-agent` supports, since `gcr-ssh-agent` starts `ssh-agent -D`; its `.pub` parser names `ssh-rsa`, `ssh-dss`, `ssh-ed25519` and `ecdsa-*` | not documented: no mention in source or NEWS; GNOME tracker not checked, the server refused the request | [release notes](https://github.com/GNOME/gcr/blob/f54fba95d6590b8d501382fc4edd52965aa3dfec/gcr/gcr-openssh.c#L119-L126) |
| KeePassXC SSH agent integration | `ssh-dss`, `ssh-rsa`, `ecdsa-sha2-nistp256`, `-nistp384`, `-nistp521`, `ssh-ed25519`, `sk-ecdsa-sha2-nistp256@openssh.com`, `sk-ssh-ed25519@openssh.com`; adds keys to an external agent | in progress: pull request 13522 (open, created 2026-07-13, updated 2026-12-05) and request 13507 (open); release 2.8.0 (2026-10-21) fails with "Unknown key type" | [docs](https://github.com/keepassxreboot/keepassxc/blob/fef511f45c191745b3822e2585de8e050daeada2/src/sshagent/OpenSSHKey.cpp#L551-L571) |
| Bitwarden SSH agent (desktop app) | Ed25519, ECDSA and RSA (SHA-256 and SHA-512) | classical: no other type in source; no issue found; help pages not checked | [docs](https://github.com/bitwarden/clients/blob/51b9d34dd2ec973aa33ec74bdf8143edf4698fb2/apps/desktop/desktop_native/ssh_agent/src/agent.rs#L12-L15) |
| yubikey-agent (FiloSottile) | PIV keys: RSA or ECDSA P-256 | classical: no issue found; latest tag v0.1.6; see [YubiKey](/yubico/yubikey/) for the PIV algorithms | [docs](https://github.com/FiloSottile/yubikey-agent/blob/v0.1.6/README.md) |
| Secretive, see [Secretive](/software/secretive/) | ECDSA P-256; ML-DSA-65 and ML-DSA-87 on macOS 26 or later; smart card keys | available: pure `ssh-mldsa-65` and `ssh-mldsa-87` since 3.0.0; hybrid `ssh-mldsa44-ed25519` requested, issue 816 open | [release notes](https://github.com/maxgoedjen/secretive/releases/tag/v3.0.0) |
| 1Password SSH agent, see [1Password SSH agent](/1password/ssh-agent/) | Ed25519; RSA 2048, 3072, 4096 | classical: no post-quantum key type documented | [docs](https://www.1password.dev/ssh/manage-keys/) |
