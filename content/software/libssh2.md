---
title: libssh2
description: Client-side C library implementing the SSH protocol, used by curl and others.
vendor: libssh2 project
website: https://www.libssh2.org/
purl: pkg:generic/libssh2
---

[libssh2](https://www.libssh2.org/) is a client-side C library that implements the SSH protocol. curl and other programs use it.

No released libssh2 has post-quantum key exchange. The newest release is 1.11.1 (2024-10-16), and its host key types are `ssh-ed25519` ([Ed25519](/algorithms/ed25519/)), ECDSA and `ssh-rsa`, all classical. Hybrid ML-KEM key exchange (`mlkem768x25519-sha256` and two others) was merged into the development branch (`1.11.2_DEV`) on 2026-04-03. It works with OpenSSL 3.5 or later only and is in no release. `sntrup761x25519-sha512` has been requested since 2023-05-15. No open issue or pull request mentions ML-DSA or [post-quantum host keys](https://github.com/libssh2/libssh2/pull/2615).

## Mitigation

A program that needs hybrid SSH key exchange today can use [libssh](/software/libssh/), which offers it by default from 0.12.0, or call out to [OpenSSH](/software/openssh/) instead of linking libssh2.
