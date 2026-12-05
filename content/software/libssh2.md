---
title: libssh2
description: Client-side C library implementing the SSH protocol, used by curl and others.
vendor: libssh2 project
website: https://www.libssh2.org/
purl: pkg:generic/libssh2
---

[libssh2](https://www.libssh2.org/) is a client-side C library that implements the SSH protocol. curl and other programs use it.

No released libssh2 has post-quantum key exchange. The newest release is 1.11.1 (2024-10-16), and its host key types are `ssh-ed25519` ([Ed25519](/algorithms/ed25519/)), ECDSA and `ssh-rsa`, all classical.[^1] Hybrid ML-KEM key exchange (`mlkem768x25519-sha256` and two others) was merged into the development branch (`1.11.2_DEV`) on 2026-04-03. It works with OpenSSL 3.5 or later only and is in no release.[^3][^10] `sntrup761x25519-sha512` has been requested since 2023-05-15. No open issue or pull request mentions ML-DSA or post-quantum host keys (checked 2026-12-05).[^7][^9]

## Mitigation

A program that needs hybrid SSH key exchange today can use [libssh](/software/libssh/), which offers it by default from 0.12.0, or call out to [OpenSSH](/software/openssh/) instead of linking libssh2.

## References

[^1]: libssh2 home page: "libssh2 is a client-side C library implementing the SSH2 protocol", features and "Download libssh2 1.11.1, released on 2024-10-16". https://www.libssh2.org/ (accessed 2026-12-05)
[^3]: libssh2 `RELEASE-NOTES`, entry "src: add hybrid ML-KEM KEX algorithms support with OpenSSL 3.5 (3ba252e2 #1644)". https://github.com/libssh2/libssh2/blob/5a3462b198e41b39616736114cd8a7cd923dabc8/RELEASE-NOTES (accessed 2026-12-05)
[^7]: libssh2 pull request 2615, "tests: add ML-DSA host keys (not used or supported by libssh2)", 2026-09-13; issue search for ML-DSA. https://github.com/libssh2/libssh2/pull/2615 (accessed 2026-12-05)
[^9]: libssh2 issue 1040, "sntrup761x25519-sha512", opened 2023-05-15. https://github.com/libssh2/libssh2/issues/1040 (accessed 2026-12-05)
[^10]: libssh2 pull request 1644, "Hybrid ML-KEM KEX algorithms support with OpenSSL 3.5", merged 2026-04-03. https://github.com/libssh2/libssh2/pull/1644 (accessed 2026-12-05)
