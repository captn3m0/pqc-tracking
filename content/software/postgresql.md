---
title: PostgreSQL
description: Relational database server whose client connections use TLS from OpenSSL.
vendor: PostgreSQL Global Development Group
website: https://www.postgresql.org/
purl: pkg:generic/postgresql
reviewed: 2026-12-05
---

## Summary

- The server setting `ssl_groups` (`ssl_ecdh_curve` before 18) defaults to `X25519:prime256v1` ([X25519](/algorithms/x25519/) and NIST P-256) in 18 and 19, with no hybrid group, so key agreement is **classical** without configuration (checked 2026-12-05).[^1][^2]
- The documentation does not list a hybrid group such as [X25519MLKEM768](/algorithms/x25519mlkem768/) as an `ssl_groups` value; whether a given OpenSSL accepts it there is not documented (checked 2026-12-05).[^1]
- The `libpq` client has no option for key agreement groups.[^4]
- PostgreSQL 19 (2026-11-19) release notes mention no TLS or SSL settings; no post-quantum statement from the project was found (checked 2026-12-05).[^5]

## Mitigation

No mitigation is published by PostgreSQL (checked 2026-12-05). Groups come from the linked OpenSSL; see [OpenSSL](/software/openssl/).

## References

[^1]: PostgreSQL 18 documentation, 19.3 Connections and Authentication (`ssl_groups`, `ssl_min_protocol_version`). https://www.postgresql.org/docs/18/runtime-config-connection.html (accessed 2026-12-05)
[^2]: PostgreSQL 18 release notes, 2025-09-25. https://www.postgresql.org/docs/18/release-18.html (accessed 2026-12-05)
[^4]: PostgreSQL 18 documentation, 32.1 Database Connection Control Functions. https://www.postgresql.org/docs/18/libpq-connect.html (accessed 2026-12-05)
[^5]: PostgreSQL 19 release notes, 2026-11-19. https://www.postgresql.org/docs/19/release-19.html (accessed 2026-12-05)
