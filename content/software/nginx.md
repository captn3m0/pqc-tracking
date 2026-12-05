---
title: nginx
description: Web server and reverse proxy that takes its TLS from OpenSSL or a compatible library.
vendor: F5
website: https://nginx.org/
purl: pkg:generic/nginx
---

[nginx](https://nginx.org/) is a web server and reverse proxy that takes its TLS from OpenSSL or a compatible library.

Built against [OpenSSL](/software/openssl/) 3.5 or later, nginx offers the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) in [TLS 1.3](/protocols/tls-1.3/) by default. With an earlier OpenSSL it is classical. No nginx release added post-quantum support of its own, and the changelog does not mention ML-KEM or a hybrid group. The administrator can drop classical groups with `ssl_ecdh_curve`. The documentation mentions RSA and ECDSA server certificates but not [ML-DSA](/algorithms/ml-dsa/) certificates.

{: .guidance }
> To offer only the hybrid group, set `ssl_ecdh_curve X25519MLKEM768;`, which stops clients without the group from connecting.

## Cryptographic operations

- **Client connections** (nginx is the TLS server): [`ssl_ecdh_curve`](https://nginx.org/en/docs/http/ngx_http_ssl_module.html) defaults to `auto`, which "instructs nginx to use a list built into the OpenSSL library when using OpenSSL 1.0.2 or higher". From OpenSSL 3.5.0 that list starts with X25519MLKEM768; clients without it fall back to a classical group.
- **Server certificates**: `ssl_certificate` can be given several times "to load certificates of different types, for example, RSA and ECDSA" since 1.11.0; no post-quantum certificate example is documented.
- **`$ssl_sigalg`** (added 1.29.3) "returns the signature algorithm for the server certificate for an established SSL connection" and works only with OpenSSL 3.5 or higher.
- **Upstream connections** (nginx as TLS client): directives controlling groups not checked (2026-12-05).

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `ssl_ecdh_curve` accepts a list; default becomes `auto` | 1.11.0 | `pkg:generic/nginx@1.11.0` | [docs](https://nginx.org/en/docs/http/ngx_http_ssl_module.html) |
| `$ssl_curve` reports the negotiated group (OpenSSL 3.0 or later) | 1.21.5 | `pkg:generic/nginx@1.21.5` | [docs](https://nginx.org/en/docs/http/ngx_http_ssl_module.html) |
| `$ssl_sigalg` reports the certificate signature algorithm (OpenSSL 3.5 or later) | 1.29.3 | `pkg:generic/nginx@1.29.3` | [docs](https://nginx.org/en/docs/http/ngx_http_ssl_module.html) |

## Configuration

### Enabling PQC

- Nothing needed with OpenSSL 3.5 or later and no `ssl_ecdh_curve`. A classical-only list overrides the default; delete it or add the group:

```
ssl_ecdh_curve X25519MLKEM768:X25519:prime256v1;
```

- Check the OpenSSL in use with `nginx -V`; log the negotiated group with:

```
log_format tls '$remote_addr $ssl_protocol $ssl_curve';
```

### Disabling classical algorithms

```
ssl_ecdh_curve X25519MLKEM768;
```

Clients without the group cannot connect. Set per `http` or [`server` block](https://nginx.org/en/docs/http/ngx_http_ssl_module.html).

## Distributions

| Distribution | nginx | OpenSSL | Hybrid key agreement with default settings | Source |
|---|---|---|---|---|
| Debian 12 (bookworm) | 1.22.1 | 3.0.22 | no | [package page](https://packages.debian.org/bookworm/nginx) |
| Debian 13 (trixie) | 1.26.3 | 3.5.10 | yes | [package page](https://packages.debian.org/trixie/nginx) |
| Ubuntu 22.04 (jammy) | 1.18.0 | 3.0.2 | no | [package page](https://packages.ubuntu.com/jammy/nginx) |
| Ubuntu 24.04 (noble) | 1.24.0 | 3.0.13 | no | [package page](https://packages.ubuntu.com/noble/nginx) |
| Ubuntu 26.04 (resolute) | 1.28.3 | 3.5.5 | yes | [package page](https://packages.ubuntu.com/resolute/nginx) |
| Alpine 3.25 | 1.30.8 | 3.5.10 | yes | [package page](https://pkgs.alpinelinux.org/packages?name=nginx&branch=v3.25&arch=x86_64) |
| Docker official image `nginx:mainline` | 1.31.10 | from `debian:trixie-slim` | yes | [docs](https://github.com/nginxinc/docker-nginx/blob/d6e8ee84e5fa87b7279a3a25b0b6de7d55c24f3e/mainline/debian/Dockerfile) |

Last column is derived from the OpenSSL series and the `auto` default, assuming the distribution's configuration does not set `ssl_ecdh_curve`.
