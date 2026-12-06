---
title: Apache HTTP Server
icon: apache
description: Web server whose mod_ssl module takes its TLS from OpenSSL.
vendor: Apache Software Foundation
website: https://httpd.apache.org/
purl: pkg:generic/apache-httpd
alternate_urls: /apache, /httpd, /apache2
---

The [Apache HTTP Server](https://httpd.apache.org/) is a web server whose `mod_ssl` module handles HTTPS using OpenSSL, so its post-quantum behaviour follows the OpenSSL it is built against.

Built against OpenSSL 3.5 or later, httpd offers the hybrid group [X25519MLKEM768](/x25519mlkem768/) in [TLS 1.3](/tls-1.3/) by default; this comes from OpenSSL's documentation, as httpd's own does not say so. With an earlier OpenSSL, key [agreement is classical](https://httpd.apache.org/docs/2.4/mod/mod_ssl.html). No httpd changelog entry through 2.4.71 mentions ML-KEM, Kyber or [hybrid groups](https://downloads.apache.org/httpd/CHANGES_2.4). No `mod_ssl` directive lists groups, but `SSLOpenSSLConfCmd Groups` passes the setting to OpenSSL and so can switch off the classical groups for a server or virtual host. For connections to backends through `mod_proxy`, no group setting is documented, and the source applies `SSLOpenSSLConfCmd` to the [server context only](https://github.com/apache/httpd/blob/2.4.71/modules/ssl/ssl_engine_init.c). `SSLOpenSSLConfCmd SignatureAlgorithms` is documented with classical values only, and no [ML-DSA](/ml-dsa/) value appears.

{: .guidance }
> To require the hybrid group on the frontend, set `SSLOpenSSLConfCmd Groups X25519MLKEM768`; clients that do not offer it cannot handshake.

## Cryptographic operations

- **Client connections**: [`SSLOpenSSLConfCmd`](https://httpd.apache.org/docs/2.4/mod/mod_ssl.html) is available "in httpd 2.4.8 and later, if using OpenSSL 1.0.2 or later"; "the set of available SSLOpenSSLConfCmd commands depends on the OpenSSL version being used". [OpenSSL documents](https://docs.openssl.org/3.5/man3/SSL_CONF_cmd/) `Groups` (`Curves` is a synonym); from 3.5 "the hybrid algorithm X25519MLKEM768 is first in this default list". httpd states no default. Key agreement is hybrid if X25519MLKEM768 is selected, else classical ([X25519](/x25519/) or an NIST curve).
- **Backends**: `mod_proxy` uses `SSLProxy*` directives; in 2.4.71 `ssl_init_proxy_ctx` does not call `SSL_CONF_cmd` and no `SSLProxyOpenSSLConfCmd` is documented, so OpenSSL's default applies (derived from source; not tested).
- **Certificates**: `SignatureAlgorithms` examples are `RSA+SHA384:ECDSA+SHA256`; authentication is classical unless OpenSSL and the certificate provide otherwise.

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `SSLOpenSSLConfCmd` directive (passes OpenSSL `Groups` through) | 2.4.8 | `pkg:generic/apache-httpd@2.4.8` | [docs](https://httpd.apache.org/docs/2.4/mod/mod_ssl.html) |
| Latest release; its `CHANGES` has no ML-KEM entry | 2.4.71, 2026-11-11 | `pkg:generic/apache-httpd@2.4.71` | [release notes](https://downloads.apache.org/httpd/CHANGES_2.4) |

## Configuration

- Enable: build or run against OpenSSL 3.5 or later and set nothing, or (not tested; "the preferred names are those listed in the IANA TLS [Supported Groups registry](https://httpd.apache.org/docs/2.4/mod/mod_ssl.html)"):

```
SSLOpenSSLConfCmd Groups X25519MLKEM768:X25519:secp256r1
```

- Disable classical (frontend only; no backend equivalent documented):

```
SSLOpenSSLConfCmd Groups X25519MLKEM768
```

## Open work

- A pull request adding a post-quantum key exchange snippet [was closed by its author](https://github.com/apache/httpd/pull/481): "I'm closing the PR because X25519MLKEM768 will become available in OpenSSL 3.5 and the method I described is getting obsolete."
- No other issue or pull request mentioning X25519MLKEM768 in `apache/httpd` was found, and no Apache plan for ML-KEM or ML-DSA was found.

## Distributions

| Distribution | httpd | OpenSSL library | Source |
|---|---|---|---|
| Docker official `httpd:2.4` | 2.4.71 | `debian:trixie-slim` with `libssl-dev`; trixie has 3.5.10 | [docs](https://github.com/docker-library/httpd/blob/c8c8e38b8713ac17c11fc183f51f63064062a4da/2.4/Dockerfile) |
| Docker official `httpd:2.4-alpine` | 2.4.71 | `alpine:3.25` with `openssl-dev`; Alpine 3.25 has 3.5.10 | [docs](https://github.com/docker-library/httpd/blob/c8c8e38b8713ac17c11fc183f51f63064062a4da/2.4/alpine/Dockerfile) |
| Debian 13 (trixie) `apache2` | 2.4.71 | OpenSSL library linkage not verified | [package page](https://packages.debian.org/trixie/apache2) |

The Debian image's Dockerfile configures with [`--enable-mods-shared=reallyall`](https://github.com/docker-library/httpd/blob/c8c8e38b8713ac17c11fc183f51f63064062a4da/2.4/Dockerfile).
