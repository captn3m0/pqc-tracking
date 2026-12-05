---
title: libssh
description: C library implementing the SSH protocol on the client and server side.
vendor: libssh project
website: https://www.libssh.org/
purl: pkg:generic/libssh
---

[libssh](https://www.libssh.org/) is a C library that implements the SSH protocol for both clients and servers.

Hybrid key exchange has been the default since 0.12.0. The CHANGELOG lists `sntrup761x25519-sha512`, `mlkem768nistp256-sha256`, `mlkem768x25519-sha256` and `mlkem1024nistp384-sha384` and says "These are now preferred". No pure post-quantum key [exchange is offered](https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/CHANGELOG). The `mlkem1024nistp384-sha384` method is built only with OpenSSL 3.5 or later, or libgcrypt. Host keys, user keys and certificates are classical, and requests and a draft merge request for `ssh-mldsa44-ed25519` and pure ML-DSA [keys are open](https://gitlab.com/libssh/libssh-mirror/-/merge_requests/902). An application can drop classical key exchange with `SSH_OPTIONS_KEY_EXCHANGE` (client) or `SSH_BIND_OPTIONS_KEY_EXCHANGE` (server), or with `KexAlgorithms` in a [configuration file](https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/src/options.c).

{: .guidance }
> To restrict to hybrids, call `ssh_options_set(session, SSH_OPTIONS_KEY_EXCHANGE, "mlkem768x25519-sha256,sntrup761x25519-sha512")`; the application must expose this.

## Cryptographic operations

- **Key exchange**: [libssh](https://www.libssh.org/) is a client and server [SSH](/protocols/ssh/) library, distinct from [libssh2](/software/libssh2/) and [OpenSSH](/software/openssh/). Default list in `src/kex.c` at the [commit checked](https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/src/kex.c):

```
mlkem768x25519-sha256, mlkem768nistp256-sha256, mlkem1024nistp384-sha384,
sntrup761x25519-sha512, sntrup761x25519-sha512@openssh.com,
curve25519-sha256, curve25519-sha256@libssh.org,
ecdh-sha2-nistp256, ecdh-sha2-nistp384, ecdh-sha2-nistp521,
diffie-hellman-group18-sha512, diffie-hellman-group16-sha512,
diffie-hellman-group-exchange-sha256, diffie-hellman-group14-sha256
```

- The first five are hybrid (ML-KEM-768 or -1024 with [X25519](/algorithms/x25519/) or an NIST curve; Streamlined NTRU Prime 761 with X25519); see [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) and [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/). The rest are classical. Entries are omitted when the backend lacks support (`HAVE_MLKEM1024`, `HAVE_SNTRUP761`, `HAVE_CURVE25519`, `HAVE_ECC`, `WITH_GEX`).
- **Host and user authentication**: defaults are [Ed25519](/algorithms/ed25519/), ECDSA P-521, P-384, P-256 ([ECDSA](/algorithms/ecdsa-p256/)), security-key variants, `rsa-sha2-512`, `rsa-sha2-256`, with matching certificate types; no post-quantum name.
- **Signing data**: 0.12.0 adds `sshsig_sign()` and `sshsig_verify()`, "New functions for signing arbitrary data (commits) with SSH keys"; accepted key [types not stated](https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/CHANGELOG).

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Hybrid key exchange `sntrup761x25519-sha512`, `sntrup761x25519-sha512@openssh.com`, `mlkem768nistp256-sha256`, `mlkem768x25519-sha256`, `mlkem1024nistp384-sha384` (OpenSSL 3.5+ and libgcrypt only); "These are now preferred" | 0.12.0 | 2026-02-10 | `pkg:generic/libssh@0.12.0` | [release notes](https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/CHANGELOG) |
| Fix fallback to the default provider when the OpenSSL FIPS provider lacks ML-KEM | 0.12.2 | 2026-07-28 (tag) | `pkg:generic/libssh@0.12.2` | [release notes](https://www.libssh.org/) |

The 0.11 series (including 0.11.4, 2026-02-10, and 0.11.5) has no ML-KEM or [sntrup761 CHANGELOG entry](https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/CHANGELOG). 0.12.2 is the newest release; its date is the [tag's commit date](https://gitlab.com/api/v4/projects/libssh%2Flibssh-mirror/repository/tags).

## Configuration

### Enabling PQC

None from 0.12.0; hybrids are first in the [default list](https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/CHANGELOG).

### Disabling classical algorithms

- No single switch: the application replaces the list or [edits it with a prefix](https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/src/options.c): "The list can be prepended by +,-,^ which will append, remove or move to the beginning (prioritizing) of the default list respectively."

```
ssh_options_set(session, SSH_OPTIONS_KEY_EXCHANGE,
    "mlkem768x25519-sha256,sntrup761x25519-sha512");
ssh_bind_options_set(sshbind, SSH_BIND_OPTIONS_KEY_EXCHANGE,
    "mlkem768x25519-sha256,sntrup761x25519-sha512");
```

- Both configuration parsers read `KexAlgorithms`; a peer offering none of the listed [algorithms cannot connect](https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/src/bind_config.c).
- `SSH_OPTIONS_HOSTKEYS` and `SSH_OPTIONS_PUBLICKEY_ACCEPTED_TYPES` set signature lists, but there is no post-quantum signature [algorithm to list](https://gitlab.com/libssh/libssh-mirror/-/blob/c008a85fc970bd2f1eaab1cb742e48a48532eaeb/src/kex.c).

## Open work

From the project's GitLab.

- [Work item 589](https://gitlab.com/libssh/libssh-mirror/-/work_items/589) (2026-12-04): add `ssh-mldsa44-ed25519` and `ssh-mldsa44-ed25519-cert`; requested.
- Merge request 902 (2026-10-21), "pki: Add support for pure ML-DSA keys": "This still needs quite a lot of love."; in progress.
- [Issue 378](https://gitlab.com/libssh/libssh-mirror/-/work_items/378) (2026-10-19): a `known_hosts` line with unrecognised type `ssh-mldsa44-ed25519` makes `ssh_session_is_known_server()` report the host unknown; open.
- Draft [merge request 822](https://gitlab.com/libssh/libssh-mirror/-/merge_requests/822) (2026-04-23): GSSAPI key exchange with hybrid ML-KEM, `draft-kario-gss-keyex-pqc`; in progress.
- [Merge request 687](https://gitlab.com/libssh/libssh-mirror/-/merge_requests/687) (2025-11-26, contributor): HQC-256 key exchange and Falcon-1024 signatures; open, not merged.
- Issue 315 (2025-07-25), "Review default cryptographic algorithms", asks to prefer hybrids; still open although the default list already [starts with them](https://gitlab.com/libssh/libssh-mirror/-/work_items/315).
