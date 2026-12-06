---
title: PostgreSQL
icon: postgresql
description: Relational database server whose client connections use TLS from OpenSSL.
vendor: PostgreSQL Global Development Group
website: https://www.postgresql.org/
purl: pkg:generic/postgresql
alternate_urls: /postgres, /pgsql
---

[PostgreSQL](https://www.postgresql.org/) is a relational database server. Client connections to it use TLS from OpenSSL.

The server setting `ssl_groups` (`ssl_ecdh_curve` before 18) defaults to `X25519:prime256v1` ([X25519](/x25519/) and NIST P-256) in 18 and 19. That has no hybrid group, so key agreement is [classical unless configured](https://www.postgresql.org/docs/18/release-18.html). The documentation does not list a hybrid group such as [X25519MLKEM768](/x25519mlkem768/) as an `ssl_groups` value, and whether a given OpenSSL accepts it there is not documented. The `libpq` client has no option for [key agreement groups](https://www.postgresql.org/docs/18/libpq-connect.html). The PostgreSQL 19 release notes (2026-11-19) mention no TLS or SSL settings, and no post-quantum statement from the [project was found](https://www.postgresql.org/docs/19/release-19.html).

## Mitigation

On a build linked to [OpenSSL](/openssl/) 3.5 or later you can try adding `X25519MLKEM768` to `ssl_groups`, though PostgreSQL does not document that it is accepted there. Otherwise you can reach the server through a tunnel with a hybrid handshake, such as [Tailscale](/tailscale/).
