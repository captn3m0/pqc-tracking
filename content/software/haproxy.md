---
title: HAProxy
description: Load balancer and reverse proxy that takes its TLS from OpenSSL or a compatible library.
vendor: HAProxy Technologies
website: https://www.haproxy.org/
purl: pkg:generic/haproxy
---

[HAProxy](https://www.haproxy.org/) is a load balancer and reverse proxy. It builds against OpenSSL or a compatible library and only passes that library a group list.

The wiki lists OpenSSL, QuicTLS, LibreSSL, AWS-LC and wolfSSL as options, and HAProxy's manual and changelog name [no post-quantum group](https://raw.githubusercontent.com/haproxy/haproxy/master/CHANGELOG). Whether a default build negotiates the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) in [TLS 1.3](/protocols/tls-1.3/) is not documented by HAProxy, though OpenSSL's default list from 3.5 [puts it first](https://docs.openssl.org/3.5/man3/SSL_CONF_cmd/). [A maintainer wrote](https://github.com/haproxy/haproxy/issues/3171) in 2024 and 2025 that "it's the SSL library that provides PQC". Listing only the hybrid group in `ssl-default-bind-curves` or `curves` (frontend) and `ssl-default-server-curves` or `curves` (backend) drops classical groups, though the manual does not show the [hybrid name string](https://docs.haproxy.org/3.5/configuration.html). `sigalgs` and `client-sigalgs` are documented with no [ML-DSA](/algorithms/ml-dsa/) value.

{: .guidance }
> To restrict groups, set `ssl-default-bind-curves` and `ssl-default-server-curves` in `global`; that HAProxy accepts the string `X25519MLKEM768` there was not tested.

## Cryptographic operations

- **Frontend** (TLS server): `ssl-default-bind-curves` "sets the default string describing the list of elliptic curves algorithms ("curve suite") that are negotiated during the SSL/TLS handshake with ECDHE. The format of the string is a colon-delimited list of curve name."; bind `curves` overrides it. No default list is stated, so the library's applies (inferred); `ecdhe` ("By default, used named curve is prime256v1") is ignored when [`curves` is set](https://docs.haproxy.org/3.5/configuration.html).
- **Backends** (TLS client): `ssl-default-server-curves` and server `curves`.
- **Certificates**: the `sigalgs` family has generic text naming no post-quantum algorithm; authentication stays classical unless library and certificates provide otherwise.
- **Negotiated group**: `ssl_fc_curve` and `ssl_bc_curve` return "the name of the curve used in the key agreement"; output "depends on the HAProxy and SSL library versions" and "Spelling and case may also vary"; OpenSSL 3.0.0 or later and AWS-LC 3.0.0 or later; hybrid names not tested.

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `ssl-default-bind-curves` and bind `curves` in the manual; no server-side equivalent | 2.4 and 2.8 manuals | `pkg:generic/haproxy@2.8` | [docs](https://docs.haproxy.org/2.8/configuration.html) |
| `ssl-default-server-curves` and server `curves` in the manual | 3.0 manual | `pkg:generic/haproxy@3.0` | [docs](https://docs.haproxy.org/3.0/configuration.html) |
| 3.5.0 released; no ML-KEM entry in the changelog | 2026-12-02 | `pkg:generic/haproxy@3.5.0` | [release notes](https://raw.githubusercontent.com/haproxy/haproxy/master/CHANGELOG) |

Rows reflect the keywords each manual documents; earlier versions were not checked. No changelog entry names ML-KEM, Kyber or a [hybrid group](https://raw.githubusercontent.com/haproxy/haproxy/master/CHANGELOG).

## Configuration

- Enable: no HAProxy switch; needs a library offering a post-quantum group and a curve list including it or left to the library default. In 2024 a maintainer pointed to `ssl-provider` and `curves`; the wiki example uses draft-era names from a [research provider](https://github.com/haproxy/haproxy/issues/2603):

```
global
	ssl-provider oqsprovider
listen encrypt
	bind 0.0.0.0:8443 ssl crt kikyo.pem.rsa curves p384_frodo976shake:p256_frodo640shake:kyber768
```

- [In 2025](https://github.com/haproxy/haproxy/issues/3171): "Just put the ciphers you want in the configuration."
- Frontends inspecting the ClientHello with `req.ssl_sni` need `tcp-request inspect-delay` plus `tcp-request content accept if { req.ssl_hello_type 1 }`; larger X25519MLKEM768 ClientHellos failed intermittently without them, [attributed by the maintainer](https://github.com/haproxy/haproxy/issues/3148) to the configuration, not the group.
- Disable classical (name acceptance by HAProxy not tested; peers not offering the group would fail):

```
global
	ssl-default-bind-curves X25519MLKEM768
	ssl-default-server-curves X25519MLKEM768
```

## Open work

- "Post-Quantum Cryptography (PQC) Support", opened 2025-10-24, closed 2025-11-07 after a maintainer said the [library provides PQC](https://github.com/haproxy/haproxy/issues/3171).
- "Support X25519Kyber768Draft00 or X25519Kyber768", opened 2024-06-11, closed 2024-08-07 after a wiki [example was added](https://github.com/haproxy/haproxy/issues/2603).

## Distributions

The Docker official image builds from source; OpenSSL comes from the base image.

| Image or package | HAProxy | Built on | Source |
|---|---|---|---|
| Docker official `haproxy` 3.5 | 3.5.0 | `debian:trixie-slim`, `libssl-dev`, `USE_OPENSSL=1`; trixie has OpenSSL 3.5.10 | [docs](https://github.com/docker-library/haproxy/blob/ef446db/3.5/Dockerfile) |
| Docker official `haproxy` 3.5 alpine | 3.5.0 | `alpine:3.25`, `openssl-dev`; Alpine 3.25 has OpenSSL 3.5.10 | [docs](https://github.com/docker-library/haproxy/blob/ef446db/3.5/alpine/Dockerfile) |
| Debian 13 (trixie) package | 3.0.11 | OpenSSL library linkage not verified | [package page](https://packages.debian.org/trixie/haproxy) |
| Alpine 3.24 package | 3.4.9 | OpenSSL library linkage not verified | [package page](https://pkgs.alpinelinux.org/packages?name=haproxy&branch=v3.24&arch=x86_64) |

- [Dockerfile comment](https://github.com/docker-library/haproxy/blob/ef446db/3.5/Dockerfile): "Openssl 3.5+ is available on Debian Trixie and Alpine 3.22 and newer".
- The `ghcr.io/haproxy/haproxy:aws-lc` image, mentioned in an issue discussion, was not checked.
