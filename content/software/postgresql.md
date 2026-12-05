---
title: PostgreSQL
description: Relational database server whose client connections use TLS from OpenSSL.
vendor: PostgreSQL Global Development Group
website: https://www.postgresql.org/
purl: pkg:generic/postgresql
reviewed: 2026-12-05
---

PostgreSQL encrypts client connections with [TLS](/protocols/tls-1.3/). It does not implement TLS itself; the server and the `libpq` client library are built against [OpenSSL](/software/openssl/), and the OpenSSL version decides which groups exist. PostgreSQL decides which groups it asks OpenSSL to offer.

## Summary

- Key agreement: the server setting `ssl_groups` (named `ssl_ecdh_curve` before 18) has the default `X25519:prime256v1` in 18 and 19.[^1][^2] No hybrid group is in the default, so key agreement is **classical** without configuration (checked 2026-12-05).
- The PostgreSQL documentation does not list a hybrid group such as [X25519MLKEM768](/algorithms/x25519mlkem768/) as a value of `ssl_groups`; whether a given OpenSSL accepts it there is not documented (checked 2026-12-05). See [Configuration](#configuration).
- The classical groups **can be disabled** by the administrator by replacing the `ssl_groups` list.[^1]
- The `libpq` client documents `ssl_min_protocol_version` and `ssl_max_protocol_version` but no option for key agreement groups (checked 2026-12-05).[^4]
- PostgreSQL 19, released 2026-11-19, has no release note that mentions TLS or SSL settings (checked 2026-12-05).[^5]
- No post-quantum statement from the project was found (checked 2026-12-05).

## Cryptographic operations

### Client connections to the server

The server is the TLS server. Its key agreement groups come from `ssl_groups`: "Specifies the named group to use for TLS key exchange. It needs to be supported by all clients that connect. Multiple groups can be specified by using a colon-separated list." The default is `X25519:prime256v1`, that is [X25519](/algorithms/x25519/) and NIST P-256.[^1]

The value is set only in `postgresql.conf` or on the server command line.[^1]

Other documented TLS settings:

- `ssl_min_protocol_version` defaults to `TLSv1.2`.[^1]
- `ssl_tls13_ciphers` sets TLS 1.3 cipher suites; `ssl_ciphers` applies only to TLS 1.2 and lower.[^1] Both are symmetric choices and are not covered by this page.

### Client library

`libpq` is the TLS client. Its documented SSL connection parameters include `sslmode`, `sslcert`, `sslkey`, `sslrootcert`, `ssl_min_protocol_version` and `ssl_max_protocol_version`.[^4] It has no documented parameter for key agreement groups, so the groups it offers are those of the OpenSSL it is linked against (checked 2026-12-05).[^4]

### Certificates

Authentication of the server and, optionally, the client uses X.509 certificates configured by file. This page has not checked which signature algorithms PostgreSQL documents for them (2026-12-05).

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| `ssl_ecdh_curve` takes one curve, default `prime256v1` | 17 and earlier | | `pkg:generic/postgresql@17` |[^3] |
| `ssl_ecdh_curve` renamed `ssl_groups`, accepts a colon-separated list; default includes X25519; `ssl_tls13_ciphers` added | 18 | 2025-09-25 | `pkg:generic/postgresql@18` |[^1][^2] |
| `ssl_groups` documents that X25519 must be removed when OpenSSL is in FIPS mode | 19 | 2026-11-19 | `pkg:generic/postgresql@19` |[^6] |

The 18 release notes say: "Rename server variable ssl_ecdh_curve to ssl_groups and allow multiple colon-separated ECDH curves to be specified".[^2]

## Configuration

### Enabling PQC

No PostgreSQL release has a default hybrid group. A server built against OpenSSL 3.5 or later could be asked for the hybrid group by listing it, but the PostgreSQL documentation gives no example and this page has not tested it (2026-12-05):

```
ssl_groups = 'X25519MLKEM768:X25519:prime256v1'
```

The setting only matters if the client also offers the group.[^1]

### Disabling classical algorithms

Replace the list with only the groups wanted:

```
ssl_groups = 'X25519MLKEM768'
```

The documentation says every client "needs to" support the groups listed, so a client that offers none of them cannot connect.[^1] The value is untested for the reason given above.

## Open work

The `libpq` documentation for 18 and 19 shows no group option (checked 2026-12-05).[^4] No issue or proposal for one was found; the PostgreSQL mailing list archives were not searched (2026-12-05).

## Distributions

Official Docker images, checked 2026-12-05 against the `docker-library/postgres` repository.

| Image | PostgreSQL | Base | Source |
|---|---|---|---|
| `postgres:19` (Debian variant) | 19.0, from the PGDG apt repository | `debian:trixie-slim` |[^7] |
| `postgres:19-alpine` | 19.0, built from source with `--with-openssl` | `alpine:3.25` |[^8] |

The Dockerfiles do not state an OpenSSL version. The Alpine image installs `openssl-dev` from Alpine[^8]; for the Debian image, see [Debian](/platforms/debian/) and [Alpine](/platforms/alpine/) for the OpenSSL each base carries.

## References

[^1]: PostgreSQL 18 documentation, 19.3 Connections and Authentication (`ssl_groups`, `ssl_min_protocol_version`). https://www.postgresql.org/docs/18/runtime-config-connection.html (accessed 2026-12-05)
[^2]: PostgreSQL 18 release notes, 2025-09-25. https://www.postgresql.org/docs/18/release-18.html (accessed 2026-12-05)
[^3]: PostgreSQL 17 documentation, 19.3 Connections and Authentication (`ssl_ecdh_curve`). https://www.postgresql.org/docs/17/runtime-config-connection.html (accessed 2026-12-05)
[^4]: PostgreSQL 18 documentation, 32.1 Database Connection Control Functions. https://www.postgresql.org/docs/18/libpq-connect.html (accessed 2026-12-05)
[^5]: PostgreSQL 19 release notes, 2026-11-19. https://www.postgresql.org/docs/19/release-19.html (accessed 2026-12-05)
[^6]: PostgreSQL 19 documentation, 19.3 Connections and Authentication. https://www.postgresql.org/docs/current/runtime-config-connection.html (accessed 2026-12-05). The note reads: "X25519 is not allowed when OpenSSL is configured for FIPS mode and must be removed from the server configuration when FIPS mode is enabled."
[^7]: docker-library/postgres, `19/trixie/Dockerfile` at commit d01214e. https://github.com/docker-library/postgres/blob/d01214e73b32f5c9795c54fc70ee169fbb9ea03d/19/trixie/Dockerfile (accessed 2026-12-05)
[^8]: docker-library/postgres, `19/alpine3.25/Dockerfile` at commit d01214e. https://github.com/docker-library/postgres/blob/d01214e73b32f5c9795c54fc70ee169fbb9ea03d/19/alpine3.25/Dockerfile (accessed 2026-12-05)
