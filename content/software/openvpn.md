---
title: OpenVPN
description: TLS-based VPN whose control channel takes its key agreement from OpenSSL or Mbed TLS.
vendor: OpenVPN
website: https://openvpn.net/community/
purl: pkg:generic/openvpn
reviewed: 2026-12-05
---

OpenVPN establishes keys over a TLS control channel and encrypts traffic on a separate data channel. It does not implement TLS itself; it is built against [OpenSSL](/software/openssl/) or Mbed TLS. The library decides which groups and signature algorithms are available.

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): inherited from the TLS library. With OpenSSL 3.5 or later the project documents hybrid key agreement such as [X25519MLKEM768](/algorithms/x25519mlkem768/). The community wiki says "OpenVPN version 2.7.0 and newer will display the key agreement in use".[^1]
- OpenVPN Inc's blog says that by default Access Server and OpenVPN clients "will try to negotiate a post-quantum key exchange mechanism" while allowing older peers to use a non-post-quantum one.[^2] This page has not tested which group a community-edition build negotiates by default (not verified).
- Classical groups **can be disabled** with `--tls-groups`, for example `tls-groups X25519MLKEM768`.[^1][^3]
- The man page documents a default list for `--tls-groups` under OpenSSL 1.1+ with no ML-KEM group: `X25519:secp256r1:X448:secp521r1:secp384r1`.[^3] The source applies the option only when it is set.[^4]
- Authentication: certificate signature algorithms come from the TLS library. The wiki shows an ML-DSA-65 self-signed certificate used with `--peer-fingerprint` and OpenSSL 3.5.0 or later.[^1]
- The data channel is symmetric (AES-GCM, ChaCha20-Poly1305) and not covered by this survey.[^1][^5]

## Cryptographic operations

### Control channel

Client and server run a TLS handshake. This is key agreement and authentication. The `--tls-groups` option "not only affects elliptic curve certificates but also the key exchange in TLS 1.3", and "using this option improperly will disable TLS 1.3".[^3]

The wiki distinguishes three layers:[^1]

- `tls-crypt` and `tls-crypt-v2` encrypt the control channel with a pre-shared symmetric key. The man page calls this "poor-man's" post-quantum security, "against attackers who will never know the pre-shared key (i.e. no forward secrecy)".[^1]
- Key agreement: "X25519MLKEM768, SecP256r1MLKEM768, and SecP384r1MLKEM1024" are listed as hybrid examples, with X25519MLKEM768 typical. They need a TLS library that supports them, "like OpenSSL 3.5.0".[^1]
- Signatures and certificates: certificates with post-quantum algorithms are possible. The wiki gives an `openssl req -x509 -newkey ML-DSA-65` example for use with `--peer-fingerprint`.[^1] No hybrid or composite certificate setup is documented there.

### Data channel

The data channel uses symmetric ciphers. The default `--data-ciphers` is `AES-256-GCM:AES-128-GCM`, and in 2.6 and later `AES-256-GCM:AES-128-GCM:CHACHA20-POLY1305` when ChaCha20-Poly1305 is available.[^5] The wiki says of AES-GCM and ChaCha20-Poly1305: "No change is necessary in this area."[^1]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| `--tls-groups` and `--tls-ciphersuites` added with TLS 1.3 support | 2.5 | not checked | `pkg:generic/openvpn@2.5.0` |[^6][^7] |
| Connection log shows `key agreement: <group>` (OpenSSL backend) | 2.7.0 | 2026-02-11 | `pkg:generic/openvpn@2.7.0` |[^1][^8][^9] |
| Latest release checked | 2.7.10 | 2026-12-02 | `pkg:generic/openvpn@2.7.10` |[^8] |

The 2.7 section of the project's `Changes.md` has no entry mentioning ML-KEM, a hybrid group or post-quantum algorithms (checked 2026-12-05).[^10] The 2.8 section, for the development branch, has none either.[^10] The only post-quantum mention in `Changes.md` is the 2.5 entry on `--tls-crypt`: "poor-man's post-quantum security".[^10]

## Configuration

### Enabling PQC

Build or run OpenVPN against OpenSSL 3.5 or later on both peers.[^1][^2] To require a hybrid group in the configuration of the server:[^1]

```
tls-groups X25519MLKEM768
```

The same option can be used on the client. Where the TLS library does not support the group, the wiki shows the failure `no suitable key share`.[^1]

### Disabling classical algorithms

`--tls-groups` replaces the group list. A list with only `X25519MLKEM768` allows only connections that use that group, and "a connection that cannot fulfill this requirement will fail".[^1] The man page warns that the option is an expert feature that can break a connection.[^3] OpenVPN Inc advises to enforce only after logs show that all clients support it, accepting that legacy clients "will no longer connect".[^2]

The option does not name signature algorithms separately; the man page says the listed groups "are allowed to be used in signatures and key exchange".[^3]

## Vendor commitments

OpenVPN Inc, blog post "Migrating to Post-Quantum Cryptography: OpenVPN's Plan", 2026-12-04.[^2]

- CloudConnexa: "Post-quantum key exchange for all customers is planned for January 2027." Servers are being migrated to a platform with OpenSSL 3.5+; the post-quantum key exchange will be enabled for everyone but not enforced, with an option to enforce. Open.
- OpenVPN Connect v3 for Windows with OpenSSL 3.5+ "is planned for release in December 2026". Open.
- CloudConnexa has enabled `tls-crypt` for new connection profiles since 2026-12-01, which the post calls "not a post-quantum key exchange".

These are statements about OpenVPN Inc's products, not about the community OpenVPN 2.x project.

## Distributions

Not verified. Which OpenSSL each distribution's `openvpn` package is built against was not checked.

## References

[^1]: OpenVPN community wiki, "Post-quantum cryptography security in OpenVPN". https://community.openvpn.net/PQCryptoOpenVPN (accessed 2026-12-05)
[^2]: OpenVPN Inc, "Migrating to Post-Quantum Cryptography: OpenVPN's Plan", 2026-12-04. https://blog.openvpn.net/ai-threat-to-encryption-post-quantum (accessed 2026-12-05)
[^3]: OpenVPN manual, TLS Mode Options, at tag v2.7.10. https://github.com/OpenVPN/openvpn/blob/v2.7.10/doc/man-sections/tls-options.rst (accessed 2026-12-05)
[^4]: OpenVPN source, `src/openvpn/ssl.c` at tag v2.7.10 (`if (options->tls_groups)`, line 560). https://github.com/OpenVPN/openvpn/blob/v2.7.10/src/openvpn/ssl.c (accessed 2026-12-05)
[^5]: OpenVPN manual, Data channel cipher negotiation, at tag v2.7.10. https://github.com/OpenVPN/openvpn/blob/v2.7.10/doc/man-sections/cipher-negotiation.rst (accessed 2026-12-05)
[^6]: OpenVPN manual, TLS Mode Options, at tag v2.5.0. https://github.com/OpenVPN/openvpn/blob/v2.5.0/doc/man-sections/tls-options.rst (accessed 2026-12-05)
[^7]: OpenVPN `Changes.md`, "Overview of changes in 2.5", TLS 1.3 support. https://github.com/OpenVPN/openvpn/blob/b898ae0567dbcf4b4c9b08e469d7e8d4e2eed46e/Changes.md (accessed 2026-12-05)
[^8]: OpenVPN releases on GitHub. https://github.com/OpenVPN/openvpn/releases (accessed 2026-12-05)
[^9]: OpenVPN source, `src/openvpn/ssl_openssl.c` at tag v2.7.0 (`key agreement: %s`, line 2476). https://github.com/OpenVPN/openvpn/blob/v2.7.0/src/openvpn/ssl_openssl.c (accessed 2026-12-05)
[^10]: OpenVPN `Changes.md` at commit b898ae0. https://github.com/OpenVPN/openvpn/blob/b898ae0567dbcf4b4c9b08e469d7e8d4e2eed46e/Changes.md (accessed 2026-12-05)
