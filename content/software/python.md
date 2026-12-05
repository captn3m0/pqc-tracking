---
title: Python
description: The CPython ssl module, which wraps OpenSSL.
vendor: Python Software Foundation
website: https://www.python.org/
purl: pkg:generic/python
reviewed: 2026-12-05
---

CPython's `ssl` module is a wrapper around [OpenSSL](/software/openssl/). Libraries such as `urllib`, `http.client`, `requests` and `httpx` use it for HTTPS. Which OpenSSL a Python installation uses depends on how it was built: distribution packages link the system library, while other builds bundle their own.

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): inherited from OpenSSL. A Python linked against OpenSSL 3.5 or later uses OpenSSL's default group list, which starts with the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/). A Python linked against an earlier OpenSSL is **classical**.
- From Python 3.15, `SSLContext.set_groups()` lets a program choose the groups, so classical groups **can be disabled** by the program's author. Before 3.15 the `ssl` module has no such method for clients.
- Keys and signatures: the standard library has no public-key signing API of its own. This page does not cover third-party packages.
- The Python project has published no commitment about post-quantum support that this page could find (checked 2026-12-05).

## Cryptographic operations

### TLS connections

Python acts as TLS client or server through `ssl.SSLContext`. From 3.15, `SSLContext.set_groups(groups)` will "set the groups allowed for key agreement for sockets created with this context. It should be a string in the OpenSSL group list format." `SSLSocket.group()` returns "the group used for doing key agreement on this connection". Both were "added in version 3.15".[^1]

The older `SSLContext.set_ecdh_curve()` takes a single curve name, and the documentation says "this setting doesn't apply to client sockets".[^1]

When no groups are set, OpenSSL's default list applies. From OpenSSL 3.5.0 that list starts with X25519MLKEM768.

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `SSLContext.set_groups()`, `SSLContext.get_groups()` and `SSLSocket.group()` added | 3.15 | `pkg:generic/python@3.15.0` |[^1] |

To see which OpenSSL an installation uses:

```
python3 -c 'import ssl; print(ssl.OPENSSL_VERSION)'
```

## Configuration

### Enabling PQC

None needed when Python is linked against OpenSSL 3.5 or later. To confirm what a connection negotiated, on Python 3.15 or later:

```python
import socket, ssl
ctx = ssl.create_default_context()
with ctx.wrap_socket(socket.create_connection(("example.com", 443)), server_hostname="example.com") as s:
    print(s.group())
```

### Disabling classical algorithms

On Python 3.15 or later:

```python
ctx = ssl.create_default_context()
ctx.set_groups("X25519MLKEM768")
```

Servers that do not support the group fail the handshake. Before 3.15, the `ssl` module offers no way to set the group list for a client. This page has not verified whether a given Python build reads OpenSSL's configuration file (checked 2026-12-05).

## Proofs

```proof
python-3-slim
```

## References

[^1]: Python documentation, `ssl` module, `SSLContext.set_groups`, `SSLContext.set_ecdh_curve` and `SSLSocket.group`. https://docs.python.org/3/library/ssl.html (accessed 2026-12-05)
