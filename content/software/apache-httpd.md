---
title: Apache HTTP Server
description: Web server whose mod_ssl module takes its TLS from OpenSSL.
vendor: Apache Software Foundation
website: https://httpd.apache.org/
purl: pkg:generic/apache-httpd
reviewed: 2026-12-05
---

Apache HTTP Server (httpd) terminates TLS through the `mod_ssl` module, which "relies on OpenSSL to provide the cryptography engine".[^1] The [OpenSSL](/software/openssl/) version it is built against decides which key agreement groups and signature algorithms exist.

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/) for clients: inherited from OpenSSL. No `mod_ssl` directive lists key agreement groups; the generic `SSLOpenSSLConfCmd` passes OpenSSL's `Groups` command through.[^1][^2] With OpenSSL 3.5 or later the default list starts with the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/), so httpd built against it offers it by **default** (derived from OpenSSL's documentation; httpd's own documentation does not say so).[^2] With earlier OpenSSL it is **classical**.
- No httpd release changelog entry mentions ML-KEM, Kyber or hybrid groups (checked 2026-12-05, CHANGES_2.4 through 2.4.71).[^3]
- Classical groups **can be disabled** by the administrator for the frontend with `SSLOpenSSLConfCmd Groups`, per server or virtual host.[^1][^2]
- Connections to backends (`mod_proxy` with SSL): `mod_ssl` documents no setting for key agreement groups; the source applies `SSLOpenSSLConfCmd` to the server context only (checked 2026-12-05).[^4]
- Authentication (certificates): `SSLOpenSSLConfCmd SignatureAlgorithms` is documented with classical values only; no [ML-DSA](/algorithms/ml-dsa/) value is documented (checked 2026-12-05).[^1]

## Cryptographic operations

### Client connections

httpd is the TLS server. `SSLOpenSSLConfCmd` "exposes OpenSSL's SSL_CONF API to mod_ssl", and "the set of available SSLOpenSSLConfCmd commands depends on the OpenSSL version being used". It is available "in httpd 2.4.8 and later, if using OpenSSL 1.0.2 or later" and its context is server config and virtual host.[^1]

OpenSSL's `SSL_CONF_cmd` documents the command `Groups`: "This sets the supported groups ... For servers, it is used to determine which group to use." `Curves` is a synonym.[^2] From OpenSSL 3.5: "the hybrid algorithm X25519MLKEM768 is first in this default list".[^2] When no `Groups` command is configured, the OpenSSL default list applies; httpd's documentation states no default.

Key agreement is hybrid when X25519MLKEM768 is selected, otherwise classical ([X25519](/algorithms/x25519/) or an NIST curve).

### Connections to backend servers

`mod_proxy` connections use `SSLProxy*` directives of `mod_ssl`, for example `SSLProxyCipherSuite` and `SSLProxyProtocol`.[^1] In the 2.4.71 source, `ssl_init_proxy_ctx` initialises the proxy context without calling `SSL_CONF_cmd`; the `SSL_CONF_cmd` loop is in `ssl_init_server_ctx` and uses the server context.[^4] The documentation lists no `SSLProxyOpenSSLConfCmd`. So the backend group list is whatever the OpenSSL library defaults to (derived from source; not tested).

### Server certificates

`SSLCertificateFile` loads the certificate; the documented examples of `SSLOpenSSLConfCmd SignatureAlgorithms` are `RSA+SHA384:ECDSA+SHA256`.[^1] Authentication is classical unless OpenSSL and the certificate provide otherwise.

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `SSLOpenSSLConfCmd` directive (passes OpenSSL `Groups` through) | 2.4.8 | `pkg:generic/apache-httpd@2.4.8` |[^1] |
| Latest release; its `CHANGES` has no ML-KEM entry | 2.4.71, 2026-11-11 | `pkg:generic/apache-httpd@2.4.71` |[^3][^5] |

## Configuration

### Enabling PQC

Build or run httpd against OpenSSL 3.5 or later and set nothing; or name the group explicitly, in server config or a virtual host:

```
SSLOpenSSLConfCmd Groups X25519MLKEM768:X25519:secp256r1
```

The directive form is from the httpd manual; the group names are OpenSSL's; "the preferred names are those listed in the IANA TLS Supported Groups registry".[^1][^2] This exact line was not tested.

### Disabling classical algorithms

```
SSLOpenSSLConfCmd Groups X25519MLKEM768
```

Clients that do not offer the group cannot complete a handshake. This applies to the frontend only; no backend equivalent is documented.[^1][^4]

## Open work

- A pull request to add a configuration snippet for post-quantum key exchange to the httpd repository was closed by its author, who wrote: "I'm closing the PR because X25519MLKEM768 will become available in OpenSSL 3.5 and the method I described is getting obsolete."[^6]
- No other issue or pull request mentioning X25519MLKEM768 in `apache/httpd` was found (GitHub search, checked 2026-12-05).[^6]
- Whether the Apache project has published any plan for ML-KEM or ML-DSA: not found (checked 2026-12-05).

## Distributions

Checked 2026-12-05.

| Distribution | httpd | OpenSSL library | Source |
|---|---|---|---|
| Docker official `httpd:2.4` | 2.4.71 | `debian:trixie-slim` with `libssl-dev`; trixie has 3.5.10 |[^7][^8] |
| Docker official `httpd:2.4-alpine` | 2.4.71 | `alpine:3.25` with `openssl-dev`; Alpine 3.25 has 3.5.10 |[^9][^10] |
| Debian 13 (trixie) `apache2` | 2.4.71 | OpenSSL library linkage not verified |[^11] |

The Debian image's Dockerfile configures with `--enable-mods-shared=reallyall`.[^7]

## References

[^1]: Apache HTTP Server 2.4 documentation, mod_ssl. https://httpd.apache.org/docs/2.4/mod/mod_ssl.html (accessed 2026-12-05)
[^2]: OpenSSL 3.5 manual, SSL_CONF_cmd. https://docs.openssl.org/3.5/man3/SSL_CONF_cmd/ (accessed 2026-12-05)
[^3]: Apache httpd 2.4 CHANGES. https://downloads.apache.org/httpd/CHANGES_2.4 (accessed 2026-12-05)
[^4]: apache/httpd, `modules/ssl/ssl_engine_init.c` at tag 2.4.71 (a tag, not a commit pin). https://github.com/apache/httpd/blob/2.4.71/modules/ssl/ssl_engine_init.c (accessed 2026-12-05)
[^5]: Apache HTTP Server download page, "2.4.71 (released 2026-11-11)". https://httpd.apache.org/download.cgi (accessed 2026-12-05)
[^6]: apache/httpd pull request 481, Add configuration snippet for post-quantum key exchange. https://github.com/apache/httpd/pull/481 (accessed 2026-12-05)
[^7]: docker-library/httpd, `2.4/Dockerfile` at commit c8c8e38. https://github.com/docker-library/httpd/blob/c8c8e38b8713ac17c11fc183f51f63064062a4da/2.4/Dockerfile (accessed 2026-12-05)
[^8]: Debian package libssl-dev in trixie. https://packages.debian.org/trixie/libssl-dev (accessed 2026-12-05)
[^9]: docker-library/httpd, `2.4/alpine/Dockerfile` at commit c8c8e38. https://github.com/docker-library/httpd/blob/c8c8e38b8713ac17c11fc183f51f63064062a4da/2.4/alpine/Dockerfile (accessed 2026-12-05)
[^10]: Alpine package openssl, branch v3.25. https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64 (accessed 2026-12-05)
[^11]: Debian package apache2 in trixie. https://packages.debian.org/trixie/apache2 (accessed 2026-12-05)
