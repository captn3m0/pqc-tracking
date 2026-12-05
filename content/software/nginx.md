---
title: nginx
description: Web server and reverse proxy that takes its TLS from OpenSSL or a compatible library.
vendor: F5
website: https://nginx.org/
purl: pkg:generic/nginx
reviewed: 2026-12-05
---

nginx terminates TLS for a large share of websites. It does not implement TLS itself; it is built against [OpenSSL](/software/openssl/) or a compatible library such as [BoringSSL](/software/boringssl/). The library decides which key agreement groups and signature algorithms are available.

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): inherited from the TLS library. The default `ssl_ecdh_curve auto` uses the library's built-in list, so nginx built against OpenSSL 3.5 or later offers the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) by **default**. nginx built against an earlier OpenSSL is **classical**.
- No nginx release added post-quantum support of its own; nginx's changelog does not mention ML-KEM or a hybrid group (checked 2026-12-05).
- Classical groups **can be disabled** by the administrator with `ssl_ecdh_curve`.
- Authentication (server certificates): nginx documents loading RSA and ECDSA certificates. Its documentation does not mention [ML-DSA](/algorithms/ml-dsa/) certificates (checked 2026-12-05).
- The negotiated group can be logged with the `$ssl_curve` variable.

## Cryptographic operations

### Client connections

nginx is the TLS server. The `ssl_ecdh_curve` directive "sets the list of curves supported by the server". Its default is `auto`, which "instructs nginx to use a list built into the OpenSSL library when using OpenSSL 1.0.2 or higher".[^1]

With OpenSSL 3.5.0 or later, that built-in list starts with X25519MLKEM768; see [OpenSSL](/software/openssl/). A client that offers the hybrid group gets it; other clients fall back to a classical group.

### Server certificates

nginx presents the certificate configured with `ssl_certificate`. "Since version 1.11.0, this directive can be specified multiple times to load certificates of different types, for example, RSA and ECDSA".[^1] The documentation gives no example with a post-quantum certificate.

The `$ssl_sigalg` variable, added in 1.29.3, "returns the signature algorithm for the server certificate for an established SSL connection" and "is supported only when using OpenSSL version 3.5 or higher".[^1]

### Connections to upstream servers

When proxying to an HTTPS upstream, nginx is the TLS client. This page has not checked which directives control groups on that side (2026-12-05).

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `ssl_ecdh_curve` accepts a list; default becomes `auto` (the library's list) | 1.11.0 | `pkg:generic/nginx@1.11.0` |[^1][^2] |
| `$ssl_curve` variable reports the negotiated group (needs OpenSSL 3.0 or later) | 1.21.5 | `pkg:generic/nginx@1.21.5` |[^1] |
| `$ssl_sigalg` variable reports the certificate signature algorithm (needs OpenSSL 3.5 or later) | 1.29.3 | `pkg:generic/nginx@1.29.3` |[^1] |

## Configuration

### Enabling PQC

None needed when nginx is built against OpenSSL 3.5 or later and `ssl_ecdh_curve` is not set. A configuration that sets `ssl_ecdh_curve` to a list of classical curves, as many hardening guides do, overrides the default and removes the hybrid group. Either delete the directive or add the group:

```
ssl_ecdh_curve X25519MLKEM768:X25519:prime256v1;
```

To see which OpenSSL nginx was built with and is running:

```
nginx -V
```

To record what each connection negotiated, add `$ssl_curve` to a log format:

```
log_format tls '$remote_addr $ssl_protocol $ssl_curve';
```

### Disabling classical algorithms

List only hybrid groups:

```
ssl_ecdh_curve X25519MLKEM768;
```

Clients that do not support the group cannot connect. The directive is set per `http` or `server` block.[^1]

## Distributions

Checked 2026-12-05.

| Distribution | nginx | OpenSSL | Hybrid key agreement with default settings | Source |
|---|---|---|---|---|
| Debian 12 (bookworm) | 1.22.1 | 3.0.22 | no |[^3][^4] |
| Debian 13 (trixie) | 1.26.3 | 3.5.10 | yes |[^5][^6] |
| Ubuntu 22.04 (jammy) | 1.18.0 | 3.0.2 | no |[^7][^8] |
| Ubuntu 24.04 (noble) | 1.24.0 | 3.0.13 | no |[^9][^10] |
| Ubuntu 26.04 (resolute) | 1.28.3 | 3.5.5 | yes |[^11][^12] |
| Alpine 3.25 | 1.30.8 | 3.5.10 | yes |[^13][^14] |
| Docker official image `nginx:mainline` | 1.31.10 | from `debian:trixie-slim` | yes |[^15][^6] |

The last column is derived from the OpenSSL series and nginx's `auto` default, not from the distribution's documentation. It assumes the distribution's own configuration does not set `ssl_ecdh_curve`.

## References

[^1]: nginx documentation, Module ngx_http_ssl_module. https://nginx.org/en/docs/http/ngx_http_ssl_module.html (accessed 2026-12-05)
[^2]: nginx changelog, 1.11.0. https://nginx.org/en/CHANGES (accessed 2026-12-05)
[^3]: Debian package nginx in bookworm. https://packages.debian.org/bookworm/nginx (accessed 2026-12-05)
[^4]: Debian package openssl in bookworm. https://packages.debian.org/bookworm/openssl (accessed 2026-12-05)
[^5]: Debian package nginx in trixie. https://packages.debian.org/trixie/nginx (accessed 2026-12-05)
[^6]: Debian package openssl in trixie. https://packages.debian.org/trixie/openssl (accessed 2026-12-05)
[^7]: Ubuntu package nginx in jammy. https://packages.ubuntu.com/jammy/nginx (accessed 2026-12-05)
[^8]: Ubuntu package openssl in jammy. https://packages.ubuntu.com/jammy/openssl (accessed 2026-12-05)
[^9]: Ubuntu package nginx in noble. https://packages.ubuntu.com/noble/nginx (accessed 2026-12-05)
[^10]: Ubuntu package openssl in noble. https://packages.ubuntu.com/noble/openssl (accessed 2026-12-05)
[^11]: Ubuntu package nginx in resolute. https://packages.ubuntu.com/resolute/nginx (accessed 2026-12-05)
[^12]: Ubuntu package openssl in resolute. https://packages.ubuntu.com/resolute/openssl (accessed 2026-12-05)
[^13]: Alpine package nginx, branch v3.25. https://pkgs.alpinelinux.org/packages?name=nginx&branch=v3.25&arch=x86_64 (accessed 2026-12-05)
[^14]: Alpine package openssl, branch v3.25. https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64 (accessed 2026-12-05)
[^15]: nginxinc/docker-nginx, `mainline/debian/Dockerfile` at commit d6e8ee8. https://github.com/nginxinc/docker-nginx/blob/d6e8ee84e5fa87b7279a3a25b0b6de7d55c24f3e/mainline/debian/Dockerfile (accessed 2026-12-05)
