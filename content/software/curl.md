---
title: curl
description: Command-line tool and library (libcurl) for transferring data over HTTPS and many other protocols.
vendor: curl project
website: https://curl.se/
purl: pkg:generic/curl
---

[curl](https://curl.se/) is a command-line tool and library (libcurl) for transferring data over HTTPS and many other protocols.

curl does not implement TLS itself and sets no group list unless asked, so key agreement in [TLS 1.3](/protocols/tls-1.3/) is whatever its TLS library does. A curl built against [OpenSSL](/software/openssl/) 3.5 or later offers the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) by default, and with an earlier OpenSSL it is classical. On OpenSSL or wolfSSL builds the user can drop classical groups with `--curves`, or an application can with `CURLOPT_SSL_EC_CURVES`. No curl release added post-quantum support of its own, and no curl commitment about it was found. Server certificate authentication is whatever the TLS library accepts, and curl has no post-quantum setting for it.

{: .guidance }
> To require the hybrid group on an OpenSSL 3.5 or later build, run `curl --curves X25519MLKEM768 https://example.com/`.

## TLS backends

What curl offers in a handshake depends on which TLS library it was built with. [curl's install guide](https://github.com/curl/curl/blob/master/docs/INSTALL.md#select-tls-backend) lists these; `curl --version` shows which one a given build uses.

| Backend | Build option | Page here |
|---|---|---|
| OpenSSL | `--with-openssl` | [OpenSSL](/software/openssl/) |
| AWS-LC | `--with-openssl` | [AWS-LC](/software/aws-lc/) |
| BoringSSL | `--with-openssl` | [BoringSSL](/software/boringssl/) |
| LibreSSL | `--with-openssl` | [LibreSSL](/software/libressl/) |
| quictls | `--with-openssl` | no page yet |
| GnuTLS | `--with-gnutls` | [GnuTLS](/software/gnutls/) |
| mbedTLS | `--with-mbedtls` | [Mbed TLS](/software/mbedtls/) |
| Rustls | `--with-rustls` | [rustls](/software/rustls/) |
| Schannel | `--with-schannel` | [Windows](/microsoft/windows/) |
| wolfSSL | `--with-wolfssl` | [wolfSSL](/software/wolfssl/) |
| AmiSSL | `--with-amissl` | no page yet |

## Cryptographic operations

- **TLS connections**: curl is the TLS client, built against one of the backends listed above; [PHP](/software/php/) and other programs reach HTTPS through libcurl. [libcurl documents](https://github.com/curl/curl/blob/7799f720cb9bd3ce1c1e41d18967816e07238e87/docs/libcurl/opts/CURLOPT_SSL_EC_CURVES.md) the default group list as "embedded in SSL backend"; [of `--curves`](https://github.com/curl/curl/blob/7799f720cb9bd3ce1c1e41d18967816e07238e87/docs/cmdline-opts/curves.md): "If this option is set, the default curves list built into OpenSSL are ignored." From OpenSSL 3.5.0 the default list starts with X25519MLKEM768 with a key share; see [OpenSSL](/software/openssl/).
- **SFTP and SCP**: use a separate SSH library (libssh2 or libssh); their key exchange support was not checked (2026-12-05).

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `--curves` and `CURLOPT_SSL_EC_CURVES` added | 7.73.0 | `pkg:generic/curl@7.73.0` | [docs](https://github.com/curl/curl/blob/7799f720cb9bd3ce1c1e41d18967816e07238e87/docs/cmdline-opts/curves.md) |

`curl -V` lists the TLS library on its first line, for example `OpenSSL/3.5.10`.

## Configuration

### Enabling PQC

- Nothing is needed when the TLS library offers a hybrid group by default.
- Explicitly, on OpenSSL 3.5 or later; [the option takes a colon-separated list](https://github.com/curl/curl/blob/7799f720cb9bd3ce1c1e41d18967816e07238e87/docs/cmdline-opts/curves.md) and "is available identically in the OpenSSL s_client and s_server utilities":

```
curl --curves X25519MLKEM768:X25519 https://example.com/
```

- libcurl, documented for the OpenSSL and [wolfSSL backends](https://github.com/curl/curl/blob/7799f720cb9bd3ce1c1e41d18967816e07238e87/docs/libcurl/opts/CURLOPT_SSL_EC_CURVES.md):

```c
curl_easy_setopt(curl, CURLOPT_SSL_EC_CURVES, "X25519MLKEM768:X25519");
```

### Disabling classical algorithms

```
curl --curves X25519MLKEM768 https://example.com/
```

- A server without the group fails the handshake; the setting applies to that invocation or handle only. For all OpenSSL programs on a system, set the group list in OpenSSL's configuration instead.

## Distributions

Confirm the TLS library of a build with `curl -V`; distributions can ship curl built against other TLS libraries.

| Distribution | curl | OpenSSL in the distribution | Source |
|---|---|---|---|
| Debian 12 (bookworm) | 7.88.1 | 3.0.22 | [package page](https://packages.debian.org/bookworm/curl) |
| Debian 13 (trixie) | 8.14.1 | 3.5.10 | [package page](https://packages.debian.org/trixie/curl) |
| Ubuntu 22.04 (jammy) | 7.81.0 | 3.0.2 | [package page](https://packages.ubuntu.com/jammy/curl) |
| Ubuntu 24.04 (noble) | 8.5.0 | 3.0.13 | [package page](https://packages.ubuntu.com/noble/curl) |
| Ubuntu 26.04 (resolute) | 8.18.0 | 3.5.5 | [package page](https://packages.ubuntu.com/resolute/curl) |
| Alpine 3.25 | 8.23.0 | 3.5.10 | [package page](https://pkgs.alpinelinux.org/packages?name=curl&branch=v3.25&arch=x86_64) |

## Proofs

```proof
curl-latest
```
