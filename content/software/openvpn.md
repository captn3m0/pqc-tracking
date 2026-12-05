---
title: OpenVPN
description: TLS-based VPN whose control channel takes its key agreement from OpenSSL or Mbed TLS.
vendor: OpenVPN
website: https://openvpn.net/community/
purl: pkg:generic/openvpn
---

[OpenVPN](https://openvpn.net/community/) is a TLS-based VPN. Its control channel takes key agreement from OpenSSL or Mbed TLS, and its data channel is symmetric ([AES-GCM or ChaCha20-Poly1305](https://community.openvpn.net/PQCryptoOpenVPN)).

In [TLS 1.3](/protocols/tls-1.3/) the group comes from the TLS library. With OpenSSL 3.5 or later the project documents hybrid groups such as [X25519MLKEM768](/algorithms/x25519mlkem768/). OpenVPN Inc's blog says Access Server and its clients "will try to negotiate a post-quantum key exchange mechanism" by default and let older peers use a non-post-quantum one. Which group a community-edition build negotiates by default was not tested. `--tls-groups` can drop classical groups. Its man page default under OpenSSL 1.1+ is `X25519:secp256r1:X448:secp521r1:secp384r1`, which has no ML-KEM group, and the source applies the option only when it is set. Certificate signature algorithms also come from the TLS library, and the wiki shows an ML-DSA-65 self-signed certificate used with `--peer-fingerprint` and OpenSSL 3.5.0 or later.

{: .guidance }
> To require a hybrid group, set `tls-groups X25519MLKEM768`; "a connection that cannot fulfill this requirement will fail".

{: .target }
> CloudConnexa: "Post-quantum key exchange for all customers is planned for January 2027."

## Cryptographic operations

- **Control channel** (TLS handshake: key agreement and authentication): [`--tls-groups`](https://github.com/OpenVPN/openvpn/blob/v2.7.10/doc/man-sections/tls-options.rst) "not only affects elliptic curve certificates but also the key exchange in TLS 1.3", and "using this option improperly will disable TLS 1.3".
- `tls-crypt` and `tls-crypt-v2` encrypt the control channel with a pre-shared symmetric key; the man page calls this "poor-man's" [post-quantum security](https://community.openvpn.net/PQCryptoOpenVPN), "against attackers who will never know the pre-shared key (i.e. no forward secrecy)".
- Hybrid examples: "X25519MLKEM768, SecP256r1MLKEM768, and SecP384r1MLKEM1024", needing a library "like OpenSSL 3.5.0".
- Certificates with post-quantum algorithms are possible (`openssl req -x509 -newkey ML-DSA-65` with `--peer-fingerprint`); no hybrid or composite certificate setup is documented.
- **Data channel**: default `--data-ciphers` is `AES-256-GCM:AES-128-GCM`, plus `CHACHA20-POLY1305` in 2.6 and later when available; the wiki says "No change is necessary in this area."

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| `--tls-groups` and `--tls-ciphersuites` added with TLS 1.3 support | 2.5 | not checked | `pkg:generic/openvpn@2.5.0` | [docs](https://github.com/OpenVPN/openvpn/blob/v2.5.0/doc/man-sections/tls-options.rst) |
| Log shows `key agreement: <group>` (OpenSSL backend); "OpenVPN version 2.7.0 and newer will display the key agreement in use" | 2.7.0 | 2026-02-11 | `pkg:generic/openvpn@2.7.0` | [docs](https://community.openvpn.net/PQCryptoOpenVPN) |
| Latest release checked | 2.7.10 | 2026-12-02 | `pkg:generic/openvpn@2.7.10` | [release notes](https://github.com/OpenVPN/openvpn/releases) |

[`Changes.md`](https://github.com/OpenVPN/openvpn/blob/b898ae0567dbcf4b4c9b08e469d7e8d4e2eed46e/Changes.md) sections 2.7 and 2.8 have no entry on ML-KEM, hybrid groups or post-quantum algorithms; the only mention is the 2.5 `--tls-crypt` entry "poor-man's post-quantum security".

## Configuration

### Enabling PQC

Use OpenSSL 3.5 or later on both peers. Where the library lacks the group, the wiki shows the failure `no suitable key share`.

```
tls-groups X25519MLKEM768
```

### Disabling classical algorithms

- `--tls-groups` replaces the group list; the man page calls it an expert feature that can [break a connection](https://community.openvpn.net/PQCryptoOpenVPN).
- [OpenVPN Inc advises](https://blog.openvpn.net/ai-threat-to-encryption-post-quantum) enforcing only after logs show all clients support it, accepting that legacy clients "will no longer connect".
- [Signature algorithms are not named separately](https://github.com/OpenVPN/openvpn/blob/v2.7.10/doc/man-sections/tls-options.rst); the listed groups "are allowed to be used in signatures and key exchange".

## Vendor commitments

OpenVPN Inc blog, 2026-12-04, about its products, not the [community 2.x project](https://blog.openvpn.net/ai-threat-to-encryption-post-quantum).

- CloudConnexa: post-quantum key exchange planned for January 2027, enabled for everyone but not enforced, with an option to enforce; servers are moving to a platform with OpenSSL 3.5+. Open.
- OpenVPN Connect v3 for Windows with OpenSSL 3.5+ "is planned for release in December 2026". Open.
- CloudConnexa has enabled `tls-crypt` for new connection profiles since 2026-12-01, which the post calls "not a post-quantum key exchange".

## Distributions

Not verified (OpenSSL version per distribution package not checked).
