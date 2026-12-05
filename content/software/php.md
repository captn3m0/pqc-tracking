---
title: PHP
description: The PHP runtime, which takes its TLS and public-key cryptography from OpenSSL, libcurl and libsodium.
vendor: The PHP Group
website: https://www.php.net/
purl: pkg:generic/php
---

[PHP](https://www.php.net/) is a server-side scripting language. Its runtime takes TLS and public-key cryptography from OpenSSL, libcurl and libsodium.

PHP sets no group list, so a build against [OpenSSL](/software/openssl/) 3.5 or later offers the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) in [TLS 1.3](/protocols/tls-1.3/) by default. With an earlier OpenSSL it is classical. Streams have no option for choosing TLS groups, so classical groups cannot be dropped per stream. A pull request to add one is open, and the `curl` extension already has [such an option](https://github.com/php/php-src/pull/26064). The `openssl` extension defines key types for classical algorithms only, and a request for [ML-KEM](/algorithms/ml-kem/) and [ML-DSA](/algorithms/ml-dsa/) [support is open](https://github.com/php/php-src/issues/22862). The `sodium` extension has ML-KEM-768 and the X-Wing hybrid KEM from PHP 8.6 with libsodium [1.0.22 or later](https://github.com/php/php-src/blob/474d5e0805abd78d145cddea8cec6393856177d6/UPGRADING#L868-L879). The PHP project has published no commitment or roadmap for post-quantum support.

{: .guidance }
> For `curl` extension requests, call `curl_setopt($ch, CURLOPT_SSL_EC_CURVES, 'X25519MLKEM768:X25519');` to [set groups explicitly](https://github.com/php/php-src/blob/94519df8b69ad4c886789b983254695675de22c0/ext/curl/curl.stub.php#L3397-L3405).

{: .blocked }
> Disabling classical groups for PHP streams waits on pull request #26064, which adds a `groups` SSL context option and is not merged.

## Cryptographic operations

- **Outbound HTTPS and TLS streams** (PHP is the client): the stream `ssl` context options include `ciphers`, `security_level`, `min_proto_version` and `max_proto_version`, but none for [key exchange groups](https://www.php.net/manual/en/context.ssl.php). In the PHP 8.4 source the only group code is a server-side `ecdh_curve` option compiled for OpenSSL [older than 1.1.0](https://github.com/php/php-src/blob/497318f0e65d527e617961cdb7a3a91293dcb303/ext/openssl/xp_ssl.c#L1356-L1391). The connection uses OpenSSL's default list.
- [PR #26064](https://github.com/php/php-src/pull/26064): "OpenSSL lets applications choose the TLS key exchange groups, but PHP code currently has no way to do it per stream."
- **curl extension**: exposes [`CURLOPT_SSL_EC_CURVES`](https://github.com/php/php-src/blob/94519df8b69ad4c886789b983254695675de22c0/ext/curl/curl.stub.php#L3397-L3405) and `CURLOPT_SSL_SIGNATURE_ALGORITHMS`; without them libcurl uses its TLS library's default. See [curl](/software/curl/).
- **TLS servers** (`stream_socket_server()`): group list is OpenSSL's default; TLS is usually terminated by a web server such as [nginx](/software/nginx/).
- **Keys and signatures**: key types are `OPENSSL_KEYTYPE_RSA`, `_DSA`, `_DH`, `_EC`, `_X25519`, `_ED25519`, `_X448`, `_ED448`; none for ML-KEM, [ML-DSA or SLH-DSA](https://github.com/php/php-src/blob/94519df8b69ad4c886789b983254695675de22c0/ext/openssl/openssl.stub.php#L407-L450). [PR #26063](https://github.com/php/php-src/pull/26063): "With OpenSSL 3.5+, part of the post-quantum support already works in ext/openssl without any code changes, but nothing covers it."
- **Sodium** (8.6): `sodium_crypto_kem_*` for X-Wing ("hybrid ML-KEM768+X25519, libsodium's recommended KEM") and `sodium_crypto_kem_mlkem768_*`, "available when PHP is built against libsodium >= 1.0.22". They do not change TLS.

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| X-Wing and ML-KEM-768 KEM functions in `sodium` (libsodium 1.0.22 or later) | 8.6.0 | 2026-11-19 | `pkg:generic/php@8.6.0` | [docs](https://github.com/php/php-src/blob/474d5e0805abd78d145cddea8cec6393856177d6/UPGRADING#L868-L879) |

No PHP release has changed TLS group handling; hybrid TLS key agreement arrives with OpenSSL 3.5.0.

## Configuration

### Enabling PQC

Streams: nothing can be set in PHP; check the OpenSSL version, where 3.5.0 or later offers X25519MLKEM768:

```
php -r 'echo OPENSSL_VERSION_TEXT, PHP_EOL;'
```

### Disabling classical algorithms

- Streams: not possible from PHP code; the proposed `groups` option would allow it.
- `curl` extension: set `CURLOPT_SSL_EC_CURVES` to `'X25519MLKEM768'` (needs libcurl built with OpenSSL or wolfSSL); a server without the group fails the handshake.
- System-wide: OpenSSL's configuration file; see [OpenSSL](/software/openssl/).

## Open work

Status as of 2026-12-05.

- **requested**: issue #22862, "Add Post-Quantum Cryptography Support", [opened 2026-07-22](https://github.com/php/php-src/issues/22862).
- **in progress**: [PR #26064](https://github.com/php/php-src/pull/26064), "ext/openssl: add SSL stream context option "groups"", opened 2026-12-04, not merged.
- **in progress**: [PR #26063](https://github.com/php/php-src/pull/26063), "ext/openssl: Add tests for PQC key support", opened 2026-12-04, not merged; changes no source code.
- Issue #23421, "OpenSSL: Expose Post-Quantum Cryptography (PQC) functionality", opened 2026-08-23, closed as a [duplicate 2026-08-25](https://github.com/php/php-src/issues/23421).

## Distributions

The last column is derived from the OpenSSL series; the proofs test it. Official Docker images compile PHP against the base image's OpenSSL dev package, so `trixie` and `bookworm` variants differ; `php:8.4-cli` pointed at [trixie when checked](https://github.com/docker-library/php/tree/8f7cce49542f60a52d87a852a46a734cc1de78fc/8.4).

| Distribution | PHP | OpenSSL | Hybrid TLS key agreement from streams | Source |
|---|---|---|---|---|
| Debian 12 (bookworm) | 8.2 | 3.0.22 | no | [package page](https://packages.debian.org/bookworm/php-cli) |
| Debian 13 (trixie) | 8.4 | 3.5.10 | yes | [package page](https://packages.debian.org/trixie/php-cli) |
| Ubuntu 22.04 (jammy) | 8.1 | 3.0.2 | no | [package page](https://packages.ubuntu.com/jammy/php-cli) |
| Ubuntu 24.04 (noble) | 8.3 | 3.0.13 | no | [package page](https://packages.ubuntu.com/noble/php-cli) |
| Ubuntu 26.04 (resolute) | 8.5 | 3.5.5 | yes | [package page](https://packages.ubuntu.com/resolute/php-cli) |
| Alpine 3.25 | 8.4.28 (`php84`), 8.5.13 (`php85`) | 3.5.10 | yes | [package page](https://pkgs.alpinelinux.org/packages?name=php8*&branch=v3.25&arch=x86_64) |
| Docker official image `php:8.4-cli` | 8.4.28 | from `debian:trixie-slim` | yes | [docs](https://github.com/docker-library/php/tree/8f7cce49542f60a52d87a852a46a734cc1de78fc/8.4) |
| Docker official image `php:8.4-cli-bookworm` | 8.4.28 | from `debian:bookworm-slim` | no | [docs](https://github.com/docker-library/php/tree/8f7cce49542f60a52d87a852a46a734cc1de78fc/8.4) |
| Docker official image `php:8.4-cli-alpine` | 8.4.28 | from `alpine:3.24` (3.5.10) | yes | [docs](https://github.com/docker-library/php/tree/8f7cce49542f60a52d87a852a46a734cc1de78fc/8.4) |

## Proofs

```proof
php-8.4-cli
php-8.4-alpine
php-8.3-cli
```
