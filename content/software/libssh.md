---
title: libssh
description: C library implementing the SSH protocol on the client and server side.
vendor: libssh project
website: https://www.libssh.org/
purl: pkg:generic/libssh
reviewed: 2026-12-05
---

libssh is a C library that implements the [SSH](/protocols/ssh/) protocol as both client and server. It is a different project from [libssh2](/software/libssh2/) and from [OpenSSH](/software/openssh/).[^10]

## Summary

- Key agreement: hybrid post-quantum key exchange is **default** from 0.12.0. The CHANGELOG lists `sntrup761x25519-sha512`, `mlkem768nistp256-sha256`, `mlkem768x25519-sha256` and `mlkem1024nistp384-sha384` and says "These are now preferred". All are hybrid.[^1][^2]
- `mlkem1024nistp384-sha384` is only built with OpenSSL 3.5 or later, or libgcrypt.[^1]
- Authentication: host keys, user keys and certificates are classical. No post-quantum signature algorithm is in a release. Requests and a draft merge request for `ssh-mldsa44-ed25519` and pure ML-DSA keys are open (checked 2026-12-05).[^5][^6]
- Classical key exchange **can be disabled** by the application with the `SSH_OPTIONS_KEY_EXCHANGE` option (client) or `SSH_BIND_OPTIONS_KEY_EXCHANGE` (server), or by `KexAlgorithms` in a configuration file.[^3][^4]
- All released post-quantum algorithms are hybrid. No pure post-quantum key exchange is offered (checked 2026-12-05).

## Cryptographic operations

### Key exchange

libssh is client and server. Client and server negotiate a key exchange algorithm in each connection, and the list is a property of the session. At the commit checked, the default list in `src/kex.c` is, in order:[^2]

```
mlkem768x25519-sha256, mlkem768nistp256-sha256, mlkem1024nistp384-sha384,
sntrup761x25519-sha512, sntrup761x25519-sha512@openssh.com,
curve25519-sha256, curve25519-sha256@libssh.org,
ecdh-sha2-nistp256, ecdh-sha2-nistp384, ecdh-sha2-nistp521,
diffie-hellman-group18-sha512, diffie-hellman-group16-sha512,
diffie-hellman-group-exchange-sha256, diffie-hellman-group14-sha256
```

The first five entries are hybrid: ML-KEM-768 or ML-KEM-1024 with [X25519](/algorithms/x25519/) or an NIST curve, and Streamlined NTRU Prime 761 with X25519. See [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) and [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/). The rest are classical. Entries are left out when the crypto backend lacks support (`HAVE_MLKEM1024`, `HAVE_SNTRUP761`, `HAVE_CURVE25519`, `HAVE_ECC`, `WITH_GEX`).[^2]

### Host and user authentication

The default host key and public key algorithms in the same file are [Ed25519](/algorithms/ed25519/), ECDSA with P-521, P-384 and P-256 ([ECDSA](/algorithms/ecdsa-p256/)), security-key variants, `rsa-sha2-512` and `rsa-sha2-256`, with the matching certificate types. No ML-DSA or other post-quantum name appears in them.[^2] All are classical (checked 2026-12-05).

### Signing arbitrary data with SSH keys

0.12.0 adds "New functions for signing arbitrary data (commits) with SSH keys": `sshsig_sign()` and `sshsig_verify()`.[^1] The CHANGELOG does not say which key types they accept.

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Hybrid key exchange `sntrup761x25519-sha512`, `sntrup761x25519-sha512@openssh.com`, `mlkem768nistp256-sha256`, `mlkem768x25519-sha256`, `mlkem1024nistp384-sha384` (OpenSSL 3.5+ and libgcrypt only); "These are now preferred" | 0.12.0 | 2026-02-10 | `pkg:generic/libssh@0.12.0` |[^1] |
| Fix fallback to the default provider when the OpenSSL FIPS provider lacks ML-KEM | 0.12.2 | 2026-07-28 (tag) | `pkg:generic/libssh@0.12.2` |[^7][^8] |

The 0.11 series, including 0.11.4 (2026-02-10) and 0.11.5, has no ML-KEM or sntrup761 entry in the CHANGELOG (checked 2026-12-05).[^1] The newest release is 0.12.2; the date is the tag's commit date.[^8]

## Configuration

### Enabling PQC

From 0.12.0 no configuration is needed: the hybrid algorithms are first in the default list.[^1][^2]

### Disabling classical algorithms

There is no single switch. The key exchange list can be replaced by the application, or edited with a prefix: "The list can be prepended by +,-,^ which will append, remove or move to the beginning (prioritizing) of the default list respectively."[^3]

Client, in C:

```
ssh_options_set(session, SSH_OPTIONS_KEY_EXCHANGE,
    "mlkem768x25519-sha256,sntrup761x25519-sha512");
```

Server, in C:

```
ssh_bind_options_set(sshbind, SSH_BIND_OPTIONS_KEY_EXCHANGE,
    "mlkem768x25519-sha256,sntrup761x25519-sha512");
```

Both configuration parsers read `KexAlgorithms`.[^4][^9] A peer that offers none of the listed algorithms cannot connect. Whether an application built on libssh exposes these options is up to the application.

For signatures, `SSH_OPTIONS_HOSTKEYS` and `SSH_OPTIONS_PUBLICKEY_ACCEPTED_TYPES` set the algorithm lists, but libssh has no post-quantum signature algorithm to put in them (checked 2026-12-05).[^2][^9]

## Open work

All checked 2026-12-05 on the project's GitLab.

- Request, opened 2026-12-04: add `ssh-mldsa44-ed25519` and `ssh-mldsa44-ed25519-cert`, a hybrid signature. Status: requested.[^5]
- Merge request 902, opened 2026-10-21, "pki: Add support for pure ML-DSA keys". Its description says "This still needs quite a lot of love." Status: in progress.[^6]
- Issue 378, opened 2026-10-19: a `known_hosts` line with the unrecognised key type `ssh-mldsa44-ed25519` makes `ssh_session_is_known_server()` report the host as unknown. Open.[^11]
- Merge request 822, opened 2026-04-23, draft: GSSAPI key exchange with hybrid ML-KEM, implementing `draft-kario-gss-keyex-pqc`. In progress.[^12]
- Merge request 687, opened 2025-11-26 by a contributor, adds HQC-256 key exchange and Falcon-1024 signatures. It is open and has not been merged.[^13]
- Issue 315, opened 2025-07-25, "Review default cryptographic algorithms", asks for the hybrid algorithms to be preferred. It is still open, although the default list at the commit checked already starts with them.[^14][^2]

## References

[^1]: libssh CHANGELOG, version 0.12.0 (released 2026-02-10), commit-pinned. https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/CHANGELOG (accessed 2026-12-05)
[^2]: libssh `src/kex.c`, `DEFAULT_KEY_EXCHANGE`, `HYBRID_MLKEM`, `DEFAULT_HOSTKEYS`, commit c008a85f (2026-12-03). https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/src/kex.c (accessed 2026-12-05)
[^3]: libssh `src/options.c`, documentation of `SSH_OPTIONS_KEY_EXCHANGE`, commit c008a85f. https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/src/options.c (accessed 2026-12-05)
[^4]: libssh `src/bind_config.c` and `src/config.c`, the `KexAlgorithms` keyword, commit c008a85f. https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/src/bind_config.c (accessed 2026-12-05)
[^5]: libssh work item 589, "Add support for ssh-mldsa44-ed25519 and ssh-mldsa44-ed25519-cert", opened 2026-12-04. https://gitlab.com/libssh/libssh-mirror/-/work_items/589 (accessed 2026-12-05)
[^6]: libssh merge request 902, "pki: Add support for pure ML-DSA keys", opened 2026-10-21. https://gitlab.com/libssh/libssh-mirror/-/merge_requests/902 (accessed 2026-12-05)
[^7]: libssh.org news, "libssh 0.12.2 security release". https://www.libssh.org/ (accessed 2026-12-05)
[^8]: libssh tags, via the GitLab API. https://gitlab.com/api/v4/projects/libssh%2Flibssh-mirror/repository/tags (accessed 2026-12-05)
[^9]: libssh `include/libssh/libssh.h` and `include/libssh/server.h`, option enumerations, commit c008a85f. https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/include/libssh/server.h (accessed 2026-12-05)
[^10]: libssh.org, "libssh is a multiplatform C library implementing the SSHv2 protocol on client and server side." https://www.libssh.org/ (accessed 2026-12-05)
[^11]: libssh work item 378, opened 2026-10-19. https://gitlab.com/libssh/libssh-mirror/-/work_items/378 (accessed 2026-12-05)
[^12]: libssh merge request 822, opened 2026-04-23. https://gitlab.com/libssh/libssh-mirror/-/merge_requests/822 (accessed 2026-12-05)
[^13]: libssh merge request 687, opened 2025-11-26. https://gitlab.com/libssh/libssh-mirror/-/merge_requests/687 (accessed 2026-12-05)
[^14]: libssh work item 315, "Review default cryptographic algorithms", opened 2025-07-25. https://gitlab.com/libssh/libssh-mirror/-/work_items/315 (accessed 2026-12-05)
