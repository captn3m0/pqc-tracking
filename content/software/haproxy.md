---
title: HAProxy
description: Load balancer and reverse proxy that takes its TLS from OpenSSL or a compatible library.
vendor: HAProxy Technologies
website: https://www.haproxy.org/
purl: pkg:generic/haproxy
reviewed: 2026-12-05
---

HAProxy terminates TLS on its frontends and originates TLS to backend servers. It does not implement TLS itself; it is built against [OpenSSL](/software/openssl/) or another library. The HAProxy wiki lists OpenSSL, QuicTLS, LibreSSL, AWS-LC and wolfSSL as libraries known to build and generally work with current versions.[^9] The library decides which key agreement groups exist; HAProxy only passes a group list to it.

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): inherited from the TLS library. HAProxy's manual and changelog name no post-quantum group (checked 2026-12-05).[^1][^4] Whether a default HAProxy build negotiates the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) when no curve setting is present is **not documented by HAProxy**; the OpenSSL default list from 3.5 puts that group first.[^8]
- A maintainer's position, 2024 and 2025: "it's the SSL library that provides PQC".[^5][^6]
- Frontend setting: `ssl-default-bind-curves` (global) or `curves` on a `bind` line. Backend setting: `ssl-default-server-curves` or `curves` on a `server` line.[^1]
- Classical groups **can be disabled** by the administrator by listing only the hybrid group in those settings. The hybrid name string is not shown in HAProxy's manual (see Configuration).
- Authentication (certificates): HAProxy's manual documents `sigalgs` and `client-sigalgs` lists; it names no [ML-DSA](/algorithms/ml-dsa/) value (checked 2026-12-05).[^1]

## Cryptographic operations

### Client connections (frontend)

HAProxy is the TLS server. `ssl-default-bind-curves` "sets the default string describing the list of elliptic curves algorithms ("curve suite") that are negotiated during the SSL/TLS handshake with ECDHE. The format of the string is a colon-delimited list of curve name."[^1] The same text is given for the `curves` bind option, which overrides it for one `bind` line.[^1] The manual does not state a default list; with no setting the library's own defaults apply (inferred, not stated by HAProxy).

The `bind` option `ecdhe` "sets the named curve (RFC 4492) used to generate ECDH ephemeral keys. By default, used named curve is prime256v1", and "When `curves` is set, `ecdhe` parameter is ignored".[^1] The manual does not say how `ecdhe` interacts with the library's default group list when `curves` is unset, so this page does not claim what a default build offers (checked 2026-12-05).

Key agreement here is classical or hybrid depending on the library and the list; HAProxy performs no key agreement itself.

### Connections to backend servers

HAProxy is the TLS client. `ssl-default-server-curves` and the `curves` server option take the same colon-delimited list.[^1]

### Server certificates

`sigalgs` and `client-sigalgs` (and `ssl-default-bind-sigalgs`, `ssl-default-bind-client-sigalgs`, `ssl-default-server-sigalgs`) set signature algorithm lists; the manual's text for them is generic and names no post-quantum algorithm.[^1] Authentication stays classical unless the library and certificates provide otherwise.

### Reporting what was negotiated

The `ssl_fc_curve` (frontend) and `ssl_bc_curve` (backend) sample fetches return "the name of the curve used in the key agreement". The manual says the output "depends on the HAProxy and SSL library versions" and that "Spelling and case may also vary"; compatibility is OpenSSL 3.0.0 or later and AWS-LC 3.0.0 or later.[^1] Whether they report a hybrid group name was not tested.

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `ssl-default-bind-curves` and bind `curves` in the manual; no server-side equivalent | 2.4 and 2.8 manuals | `pkg:generic/haproxy@2.8` |[^3] |
| `ssl-default-server-curves` and server `curves` in the manual | 3.0 manual | `pkg:generic/haproxy@3.0` |[^2] |
| 3.5.0 released; no ML-KEM entry in the changelog | 2026-12-02 | `pkg:generic/haproxy@3.5.0` |[^4] |

The 2.4 and 2.8 rows reflect which keywords the manual of that version documents; earlier versions were not checked. No HAProxy release has a changelog entry naming ML-KEM, Kyber or a hybrid group (checked 2026-12-05).[^4]

## Configuration

### Enabling PQC

HAProxy has no switch of its own. The administrator needs a TLS library that offers a post-quantum group, and a curve list that includes it or is left to the library default. In 2024 a maintainer answered a request for X25519Kyber768Draft00 by pointing to loading an OpenSSL provider with `ssl-provider` and setting `curves`.[^6] The wiki example, written for the pre-standard `kyber768` name and the oqsprovider, is:

```
global
	ssl-provider oqsprovider
listen encrypt
	bind 0.0.0.0:8443 ssl crt kikyo.pem.rsa curves p384_frodo976shake:p256_frodo640shake:kyber768
```

[^10] That example uses draft-era names from a research provider, not X25519MLKEM768. In 2025 the maintainer replied to a request for ML-KEM support with the same position and added: "Just put the ciphers you want in the configuration." [^5]

Frontends that inspect the TLS ClientHello with `req.ssl_sni` need `tcp-request inspect-delay` plus `tcp-request content accept if { req.ssl_hello_type 1 }`. With larger ClientHello messages from X25519MLKEM768 clients, a configuration without them failed intermittently; the maintainer attributed it to the configuration, not to the group.[^7]

### Disabling classical algorithms

List only hybrid groups, for clients and for backends:

```
global
	ssl-default-bind-curves X25519MLKEM768
	ssl-default-server-curves X25519MLKEM768
```

This is the setting from the manual, with the group name written as the IANA registry names it, as [OpenSSL](/software/openssl/) accepts it. That HAProxy accepts the string `X25519MLKEM768` in these keywords was not tested or found in HAProxy's documentation (checked 2026-12-05). Peers that do not offer the group would fail the handshake.

## Open work

- Request "Post-Quantum Cryptography (PQC) Support", opened 2025-10-24, closed 2025-11-07 after a maintainer said the library provides PQC.[^5]
- Request "Support X25519Kyber768Draft00 or X25519Kyber768", opened 2024-06-11, closed 2024-08-07 after a wiki example was added.[^6]

## Distributions

Checked 2026-12-05. The Docker official image builds HAProxy from source in a Dockerfile; the version of OpenSSL comes from the base image.

| Image or package | HAProxy | Built on | Source |
|---|---|---|---|
| Docker official `haproxy` 3.5 | 3.5.0 | `debian:trixie-slim`, `libssl-dev`, `USE_OPENSSL=1`; trixie has OpenSSL 3.5.10 |[^11][^12] |
| Docker official `haproxy` 3.5 alpine | 3.5.0 | `alpine:3.25`, `openssl-dev`; Alpine 3.25 has OpenSSL 3.5.10 |[^13][^14] |
| Debian 13 (trixie) package | 3.0.11 | OpenSSL library linkage not verified |[^15] |
| Alpine 3.24 package | 3.4.9 | OpenSSL library linkage not verified |[^16] |

The Dockerfile comment says "Openssl 3.5+ is available on Debian Trixie and Alpine 3.22 and newer".[^11] The project's `ghcr.io/haproxy/haproxy:aws-lc` image, mentioned in an issue discussion, was not checked.[^5]

## References

[^1]: HAProxy 3.5 Configuration Manual. https://docs.haproxy.org/3.5/configuration.html (accessed 2026-12-05)
[^2]: HAProxy 3.0 Configuration Manual. https://docs.haproxy.org/3.0/configuration.html (accessed 2026-12-05)
[^3]: HAProxy 2.8 Configuration Manual. https://docs.haproxy.org/2.8/configuration.html (accessed 2026-12-05)
[^4]: HAProxy CHANGELOG, master. https://raw.githubusercontent.com/haproxy/haproxy/master/CHANGELOG (accessed 2026-12-05)
[^5]: haproxy/haproxy issue 3171, Post-Quantum Cryptography (PQC) Support, 2025-10-24. https://github.com/haproxy/haproxy/issues/3171 (accessed 2026-12-05)
[^6]: haproxy/haproxy issue 2603, Support X25519Kyber768Draft00 or X25519Kyber768, 2024-06-11. https://github.com/haproxy/haproxy/issues/2603 (accessed 2026-12-05)
[^7]: haproxy/haproxy issue 3148, req.ssl_sni: TCP Abort after TLS "Client Hello" with X25519MLKEM768, 2025-10-04. https://github.com/haproxy/haproxy/issues/3148 (accessed 2026-12-05)
[^8]: OpenSSL 3.5 manual, SSL_CONF_cmd: "Starting with OpenSSL 3.5, the hybrid algorithm X25519MLKEM768 is first in this default list." https://docs.openssl.org/3.5/man3/SSL_CONF_cmd/ (accessed 2026-12-05)
[^9]: HAProxy wiki, SSL Libraries Support Status. https://github.com/haproxy/wiki/wiki/SSL-Libraries-Support-Status (accessed 2026-12-05)
[^10]: HAProxy wiki, OpenSSL Providers in HAProxy, section oqsprovider. https://github.com/haproxy/wiki/wiki/OpenSSL-Providers-in-HAProxy (accessed 2026-12-05)
[^11]: docker-library/haproxy, `3.5/Dockerfile` at commit ef446db. https://github.com/docker-library/haproxy/blob/ef446db/3.5/Dockerfile (accessed 2026-12-05)
[^12]: Debian package libssl-dev in trixie. https://packages.debian.org/trixie/libssl-dev (accessed 2026-12-05)
[^13]: docker-library/haproxy, `3.5/alpine/Dockerfile` at commit ef446db. https://github.com/docker-library/haproxy/blob/ef446db/3.5/alpine/Dockerfile (accessed 2026-12-05)
[^14]: Alpine package openssl, branch v3.25. https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64 (accessed 2026-12-05)
[^15]: Debian package haproxy in trixie. https://packages.debian.org/trixie/haproxy (accessed 2026-12-05)
[^16]: Alpine package haproxy, branch v3.24. https://pkgs.alpinelinux.org/packages?name=haproxy&branch=v3.24&arch=x86_64 (accessed 2026-12-05)
