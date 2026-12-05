---
title: libssh2
description: Client-side C library implementing the SSH protocol, used by curl and others.
vendor: libssh2 project
website: https://www.libssh2.org/
purl: pkg:generic/libssh2
reviewed: 2026-12-05
---

libssh2 is a client-side C library for the [SSH](/protocols/ssh/) protocol. It is a different project from [libssh](/software/libssh/).[^1] It is one of the SSH backends of [curl](/software/curl/); this page does not cover how curl selects it.

## Summary

- Key agreement: hybrid ML-KEM key exchange is **in progress**: it is merged in the development branch (version string 1.11.2_DEV) and not in any release. The newest release is 1.11.1 (2024-10-16), whose key exchange list has no post-quantum entry.[^1][^2][^3]
- In the development branch the algorithms are `mlkem768x25519-sha256`, `mlkem768nistp256-sha256` and `mlkem1024nistp384-sha384`, all hybrid, listed first and so **default** when built with OpenSSL 3.5 or later.[^3][^4][^5]
- No other backend gets them: the mbedTLS, libgcrypt, WinCNG and OS400 QC3 headers define `LIBSSH2_MLKEM` as 0, and the OpenSSL header excludes LibreSSL and wolfSSL.[^5][^6]
- Authentication: host keys are classical. A commit message says ML-DSA host keys are "not used or supported by libssh2".[^7]
- Classical key exchange **can be disabled** by the application with `libssh2_session_method_pref()`.[^8]
- `sntrup761x25519-sha512` is requested (open since 2023-05-15).[^9]

## Cryptographic operations

### Key exchange

libssh2 is client only. The key exchange list is offered by the client in its first message. In the development branch at commit 5a3462b1 (2026-12-04) the default order is:[^4]

```
mlkem768x25519-sha256, mlkem768nistp256-sha256, mlkem1024nistp384-sha384,
curve25519-sha256, curve25519-sha256@libssh.org,
ecdh-sha2-nistp256, ecdh-sha2-nistp384, ecdh-sha2-nistp521,
diffie-hellman-group-exchange-sha256,
diffie-hellman-group16-sha512, diffie-hellman-group18-sha512,
diffie-hellman-group14-sha256
```

The first three are hybrid: ML-KEM-768 with [X25519](/algorithms/x25519/), ML-KEM-768 with NIST P-256, and ML-KEM-1024 with NIST P-384. See [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/). The rest are classical. The ML-KEM entries exist only if the build defines `LIBSSH2_MLKEM`, and the x25519 hybrid also needs `LIBSSH2_ED25519`.[^4][^5] SHA-1 key exchanges are in the list only when built with `LIBSSH2_KEX_SHA1_ENABLE`.[^4]

The pull request that added them says it adds "mlkem768x25519-sha256, mlkem768nistp256-sha256 and mlkem1024nistp384-sha384 according to draft-ietf-sshm-mlkem-hybrid-kex if libssh2 built against OpenSSL 3.5 or newer."[^10]

### Host authentication

The server proves its identity with a host key. The project home page lists host key types as `ssh-ed25519`, `ssh-ed25519-cert-v01@openssh.com`, `ecdsa-sha2-nistp521`, `ecdsa-sha2-nistp384`, `ecdsa-sha2-nistp256`, `ssh-rsa` and `ssh-dss`. All are classical.[^1] The development branch disables SHA-1 `ssh-rsa` and `ssh-dss` unless the build enables them.[^11]

## Versions

| Change | Version or date | Package URL | Source |
|---|---|---|---|
| Latest release; key exchange list on the project page has no post-quantum entry | 1.11.1, 2024-10-16 | `pkg:generic/libssh2@1.11.1` |[^1] |
| Hybrid ML-KEM key exchange merged, OpenSSL 3.5 or later only; "src: add hybrid ML-KEM KEX algorithms support with OpenSSL 3.5 (3ba252e2 #1644)" | development branch, merged 2026-04-03, not released | no release; commit 3ba252e2 |[^3][^10] |

Release status checked 2026-12-05: the development branch identifies itself as `libssh2 1.11.2_DEV`.[^3]

## Configuration

### Enabling PQC

Not possible with a released libssh2 (checked 2026-12-05). With a build from the development branch, link against OpenSSL 3.5 or later and no application change is needed.[^4][^5]

### Disabling classical algorithms

There is no switch in libssh2 itself. An application sets the preference list before the handshake. The documentation says the list is "Coma delimited list of preferred methods to use with the most preferred listed first", and that a method libssh2 does not support "is ignored and not sent to the remote host".[^8] Method type `LIBSSH2_METHOD_KEX` selects key exchange.[^12]

```
libssh2_session_method_pref(session, LIBSSH2_METHOD_KEX,
    "mlkem768x25519-sha256,mlkem768nistp256-sha256");
```

A server that supports none of the listed methods cannot connect. Whether a program built on libssh2 exposes this call is up to the program.

## Open work

All checked 2026-12-05 on the project's GitHub.

- Issue 1040, opened 2023-05-15: "Please add support for sntrup761x25519-sha512." Status: requested.[^9]
- Pull request 2230, opened 2026-07-06: "kex: harden remote public key length check in `kex_mlkem_nistp()`". Open.[^13]
- No open issue or pull request mentioning ML-DSA, `ssh-mldsa44-ed25519` or post-quantum signatures was found in an issue search (checked 2026-12-05).[^7]

## References

[^1]: libssh2 home page: "libssh2 is a client-side C library implementing the SSH2 protocol", features and "Download libssh2 1.11.1, released on 2024-10-16". https://www.libssh2.org/ (accessed 2026-12-05)
[^2]: libssh2 `RELEASE-NOTES`, commit 5a3462b1 (2026-12-04), header "libssh2 1.11.2_DEV". https://github.com/libssh2/libssh2/blob/5a3462b198e41b39616736114cd8a7cd923dabc8/RELEASE-NOTES (accessed 2026-12-05)
[^3]: libssh2 `RELEASE-NOTES`, entry "src: add hybrid ML-KEM KEX algorithms support with OpenSSL 3.5 (3ba252e2 #1644)". https://github.com/libssh2/libssh2/blob/5a3462b198e41b39616736114cd8a7cd923dabc8/RELEASE-NOTES (accessed 2026-12-05)
[^4]: libssh2 `src/kex.c`, `kex_methods[]`, commit 5a3462b1. https://github.com/libssh2/libssh2/blob/5a3462b198e41b39616736114cd8a7cd923dabc8/src/kex.c#L2880-L2909 (accessed 2026-12-05)
[^5]: libssh2 `src/openssl.h`, definition of `LIBSSH2_MLKEM`, commit 5a3462b1. https://github.com/libssh2/libssh2/blob/5a3462b198e41b39616736114cd8a7cd923dabc8/src/openssl.h#L165-L171 (accessed 2026-12-05)
[^6]: libssh2 `src/mbedtls.h`, `src/libgcrypt.h`, `src/wincng.h`, `src/os400qc3.h`: `#define LIBSSH2_MLKEM 0`, commit 5a3462b1. https://github.com/libssh2/libssh2/blob/5a3462b198e41b39616736114cd8a7cd923dabc8/src/mbedtls.h (accessed 2026-12-05)
[^7]: libssh2 pull request 2615, "tests: add ML-DSA host keys (not used or supported by libssh2)", 2026-09-13; issue search for ML-DSA. https://github.com/libssh2/libssh2/pull/2615 (accessed 2026-12-05)
[^8]: libssh2 `docs/libssh2_session_method_pref.md`, commit 5a3462b1. https://github.com/libssh2/libssh2/blob/5a3462b198e41b39616736114cd8a7cd923dabc8/docs/libssh2_session_method_pref.md (accessed 2026-12-05)
[^9]: libssh2 issue 1040, "sntrup761x25519-sha512", opened 2023-05-15. https://github.com/libssh2/libssh2/issues/1040 (accessed 2026-12-05)
[^10]: libssh2 pull request 1644, "Hybrid ML-KEM KEX algorithms support with OpenSSL 3.5", merged 2026-04-03. https://github.com/libssh2/libssh2/pull/1644 (accessed 2026-12-05)
[^11]: libssh2 `RELEASE-NOTES`, deprecation notices for the 1.11.2_DEV development branch. https://github.com/libssh2/libssh2/blob/5a3462b198e41b39616736114cd8a7cd923dabc8/RELEASE-NOTES (accessed 2026-12-05)
[^12]: libssh2 `include/libssh2.h`, `LIBSSH2_METHOD_KEX`, commit 5a3462b1. https://github.com/libssh2/libssh2/blob/5a3462b198e41b39616736114cd8a7cd923dabc8/include/libssh2.h (accessed 2026-12-05)
[^13]: libssh2 pull request 2230. https://github.com/libssh2/libssh2/pull/2230 (accessed 2026-12-05)
