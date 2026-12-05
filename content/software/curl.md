---
title: curl
description: Command-line tool and library (libcurl) for transferring data over HTTPS and many other protocols.
vendor: curl project
website: https://curl.se/
purl: pkg:generic/curl
reviewed: 2026-12-05
---

curl and libcurl do not implement TLS. They are built against a TLS library, most often [OpenSSL](/software/openssl/), and can also be built against others such as wolfSSL, GnuTLS, [BoringSSL](/software/boringssl/) or [rustls](/software/rustls/). The TLS library decides which key agreement groups are offered. Many other programs, including [PHP](/software/php/), reach HTTPS through libcurl.

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): inherited from the TLS library. curl does not set a group list unless asked, so a curl built against OpenSSL 3.5 or later offers the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) by **default**. A curl built against an earlier OpenSSL is **classical**.
- No curl release added post-quantum support of its own. The capability arrives with the TLS library.
- Classical groups **can be disabled** by the user with `--curves`, or by an application with `CURLOPT_SSL_EC_CURVES`, on builds that use OpenSSL or wolfSSL.
- Authentication (server certificates): whatever the TLS library accepts. curl has no post-quantum setting for it.
- The curl project has published no commitment about post-quantum support that this page could find (checked 2026-12-05).

## Cryptographic operations

### HTTPS and other TLS connections

curl is the TLS client. For the key agreement groups, the libcurl documentation gives the default as: "embedded in SSL backend".[^2] The command-line documentation says of `--curves`: "If this option is set, the default curves list built into OpenSSL are ignored."[^1]

So without the option, the TLS library's default list applies. For OpenSSL 3.5.0 and later that list starts with X25519MLKEM768 and sends a key share for it; see [OpenSSL](/software/openssl/). For other TLS libraries, see their pages.

The same option is how a user restricts or reorders groups.

### SFTP and SCP

curl uses a separate SSH library (libssh2 or libssh) for SFTP and SCP. This page has not checked their key exchange support (2026-12-05).

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `--curves` and `CURLOPT_SSL_EC_CURVES` added | 7.73.0 | `pkg:generic/curl@7.73.0` |[^1][^2] |

To see which TLS library and version a build uses:

```
curl -V
```

The first line lists the TLS library, for example `OpenSSL/3.5.10`.

## Configuration

### Enabling PQC

None needed when curl is built against a TLS library that offers a hybrid group by default.

To request a hybrid group explicitly, on a build that uses OpenSSL 3.5 or later:

```
curl --curves X25519MLKEM768:X25519 https://example.com/
```

The option takes a colon-separated list, and "is available identically in the OpenSSL s_client and s_server utilities".[^1]

In an application using libcurl:[^2]

```c
curl_easy_setopt(curl, CURLOPT_SSL_EC_CURVES, "X25519MLKEM768:X25519");
```

The libcurl option is documented for the OpenSSL and wolfSSL backends.[^2]

### Disabling classical algorithms

List only hybrid groups:

```
curl --curves X25519MLKEM768 https://example.com/
```

A server that does not support the group fails the handshake. The setting applies to that invocation or handle only. To change it for all programs on a system that use OpenSSL, set the group list in OpenSSL's configuration instead.

## Distributions

Checked 2026-12-05. The OpenSSL series is the distribution's; confirm the TLS library of a particular build with `curl -V`, since distributions can ship curl built against other TLS libraries.

| Distribution | curl | OpenSSL in the distribution | Source |
|---|---|---|---|
| Debian 12 (bookworm) | 7.88.1 | 3.0.22 |[^3][^4] |
| Debian 13 (trixie) | 8.14.1 | 3.5.10 |[^5][^6] |
| Ubuntu 22.04 (jammy) | 7.81.0 | 3.0.2 |[^7][^8] |
| Ubuntu 24.04 (noble) | 8.5.0 | 3.0.13 |[^9][^10] |
| Ubuntu 26.04 (resolute) | 8.18.0 | 3.5.5 |[^11][^12] |
| Alpine 3.25 | 8.23.0 | 3.5.10 |[^13][^14] |

## Proofs

```proof
curl-latest
```

## References

[^1]: curl documentation, `--curves`, at commit 7799f72. https://github.com/curl/curl/blob/7799f720cb9bd3ce1c1e41d18967816e07238e87/docs/cmdline-opts/curves.md (accessed 2026-12-05)
[^2]: libcurl documentation, `CURLOPT_SSL_EC_CURVES`, at commit 7799f72. https://github.com/curl/curl/blob/7799f720cb9bd3ce1c1e41d18967816e07238e87/docs/libcurl/opts/CURLOPT_SSL_EC_CURVES.md (accessed 2026-12-05)
[^3]: Debian package curl in bookworm. https://packages.debian.org/bookworm/curl (accessed 2026-12-05)
[^4]: Debian package openssl in bookworm. https://packages.debian.org/bookworm/openssl (accessed 2026-12-05)
[^5]: Debian package curl in trixie. https://packages.debian.org/trixie/curl (accessed 2026-12-05)
[^6]: Debian package openssl in trixie. https://packages.debian.org/trixie/openssl (accessed 2026-12-05)
[^7]: Ubuntu package curl in jammy. https://packages.ubuntu.com/jammy/curl (accessed 2026-12-05)
[^8]: Ubuntu package openssl in jammy. https://packages.ubuntu.com/jammy/openssl (accessed 2026-12-05)
[^9]: Ubuntu package curl in noble. https://packages.ubuntu.com/noble/curl (accessed 2026-12-05)
[^10]: Ubuntu package openssl in noble. https://packages.ubuntu.com/noble/openssl (accessed 2026-12-05)
[^11]: Ubuntu package curl in resolute. https://packages.ubuntu.com/resolute/curl (accessed 2026-12-05)
[^12]: Ubuntu package openssl in resolute. https://packages.ubuntu.com/resolute/openssl (accessed 2026-12-05)
[^13]: Alpine package curl, branch v3.25. https://pkgs.alpinelinux.org/packages?name=curl&branch=v3.25&arch=x86_64 (accessed 2026-12-05)
[^14]: Alpine package openssl, branch v3.25. https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.25&arch=x86_64 (accessed 2026-12-05)
