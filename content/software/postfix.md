---
title: Postfix
description: Mail transfer agent whose SMTP client and server take their TLS from OpenSSL.
vendor: Wietse Venema
website: https://www.postfix.org/
purl: pkg:generic/postfix
---

[Postfix](https://www.postfix.org/) is a mail transfer agent. Its SMTP client and server take their TLS from OpenSSL.

When built against [OpenSSL](/software/openssl/) 3.5 or later, Postfix's default group list is "a minor adjustment of the OpenSSL compiled-in default setting", so the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is in the default. With an earlier OpenSSL it is classical. The client "delays generation of the hybrid post-quantum X25519MLKEM768 key-share until it is explicitly requested by the server", to avoid trouble with servers that cannot handle a large Client Hello. Postfix 3.10 (2025-02-16) and 3.9.2, 3.8.8, 3.7.13 and 3.6.17 allow empty `tls_eecdh_auto_curves` and `tls_ffdhe_auto_groups`, so groups can be set in an [OpenSSL configuration file](https://www.postfix.org/announcements/postfix-3.10.0.html). That is the only way to drop classical groups. Postfix documents no hybrid-only setting and recommends against restricting groups for opportunistic TLS. The documentation also describes [a test of SNI-selected](https://www.postfix.org/TLS_README.html) [ML-DSA](/algorithms/ml-dsa/) keys with OpenSSL 3.5 or later, which "will become relevant once certification authorities start to issue post-quantum certificates".

{: .guidance }
> To control groups, set `tls_config_file` and `tls_config_name` and leave `tls_eecdh_auto_curves` and `tls_ffdhe_auto_groups` empty, with a `Groups` line in the OpenSSL configuration.

## Cryptographic operations

- **SMTP client and server key agreement** (same settings for `smtp` and `smtpd`): `tls_eecdh_auto_curves` is "the prioritized list of elliptic curves, that should be enabled in the Postfix SMTP client and server"; compiled-in default not read ([2026-12-05](https://www.postfix.org/postconf.5.html)).
- Client: "the first curve listed will be used to construct the client's initial TLS 1.3 keyshare"; a server that does not support it causes a HelloRetryRequest and an extra round trip.
- From 3.10 with OpenSSL 3.0 or later, "the "curve" names can be more general key encapsulation mechanisms (KEMs), and/or may be loaded from an external "provider"".
- `tls_ffdhe_auto_groups`: finite-field groups for TLS 1.3 from 3.8 with OpenSSL 3.0 or later; default has the 2048 and 3072-bit groups.
- `smtpd_tls_eecdh_grade` is obsolete: "As of Postfix 3.6, the value of this parameter is always ignored".
- **Certificates**: signature algorithms come from OpenSSL and are not named in the documentation; the only post-quantum certificate material is the [ML-DSA SNI test](https://www.postfix.org/TLS_README.html).

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| `smtpd_tls_eecdh_grade` ignored; automatic curve selection only | 3.6 | | `pkg:generic/postfix@3.6.0` | [docs](https://www.postfix.org/postconf.5.html) |
| `tls_config_file` and `tls_config_name` (OpenSSL configuration file) | 3.9, backported to 3.8.1, 3.7.6, 3.6.10, 3.5.20 | | `pkg:generic/postfix@3.9.0` | [docs](https://www.postfix.org/postconf.5.html) |
| `tls_ffdhe_auto_groups` added | 3.8 | | `pkg:generic/postfix@3.8.0` | [docs](https://www.postfix.org/postconf.5.html) |
| Empty `tls_eecdh_auto_curves` and `tls_ffdhe_auto_groups` allowed, for OpenSSL 3.5 post-quantum group syntax | 3.10.0 | 2025-02-16 | `pkg:generic/postfix@3.10.0` | [release notes](https://www.postfix.org/announcements/postfix-3.10.0.html) |
| KEM names accepted in `tls_eecdh_auto_curves` | 3.10 | 2025-02-16 | `pkg:generic/postfix@3.10.0` | [docs](https://www.postfix.org/postconf.5.html) |

Latest stable release 3.11.8, [announced 2026-11-22](https://www.postfix.org/announcements.html). The 3.10.0 [announcement](https://www.postfix.org/announcements/postfix-3.10.0.html): "Forward compatibility: Support for OpenSSL 3.5 post-quantum cryptography. To manage algorithm selection, OpenSSL introduces new TLS group syntax that Postfix will not attempt to imitate."

## Configuration

### Enabling PQC

Use OpenSSL 3.5 or later and leave `tls_eecdh_auto_curves` at its default; inspect with `postconf -d tls_eecdh_auto_curves tls_ffdhe_auto_groups`. For control over groups (3.6.17, 3.7.13, 3.8.8, 3.9.2 or later), in [`main.cf`](https://www.postfix.org/postconf.5.html):

```
tls_config_file = ${config_directory}/openssl.cnf
tls_config_name = postfix
tls_eecdh_auto_curves =
tls_ffdhe_auto_groups =
```

In `openssl.cnf` (OpenSSL 3.5 syntax, as printed in the documentation):

```
postfix = postfix_settings
[postfix_settings]
ssl_conf = postfix_ssl_settings
[postfix_ssl_settings]
system_default = baseline_postfix_settings
[baseline_postfix_settings]
Groups = ?X25519MLKEM768 / ?*X25519:?secp256r1 / ?X448:?secp384r1:?secp521r1 / ?ffdhe2048:?ffdhe3072
```

### Disabling classical algorithms

- No directive for hybrid-only groups; the only documented route is shortening the `Groups` line above, untested here (2026-12-05).
- [The documentation advises](https://www.postfix.org/postconf.5.html) against it: "Be sure to include at least "x25519" and "prime256v1"", and "Overly strict system-wide TLS settings will conflict with Postfix's opportunistic TLS, where being less restrictive is better than downgrading to cleartext SMTP."

## Open work

No Postfix issue tracker or mailing list thread about post-quantum signatures or hybrid-only group settings was checked (2026-12-05).
