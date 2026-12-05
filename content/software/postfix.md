---
title: Postfix
description: Mail transfer agent whose SMTP client and server take their TLS from OpenSSL.
vendor: Wietse Venema
website: https://www.postfix.org/
purl: pkg:generic/postfix
reviewed: 2026-12-05
---

Postfix sends and receives mail over SMTP and protects connections with STARTTLS. It does not implement TLS itself; it is built against [OpenSSL](/software/openssl/), which supplies the key agreement groups and signature algorithms. The same group settings apply to the SMTP client (`smtp`) and the SMTP server (`smtpd`).[^1]

## Summary

- Key agreement: when built against OpenSSL 3.5 or later, the Postfix default group list is "a minor adjustment of the OpenSSL compiled-in default setting", so the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is **default**. With an earlier OpenSSL it is **classical**.[^1]
- The Postfix client does not send the hybrid key share in its first message; it "delays generation of the hybrid post-quantum X25519MLKEM768 key-share until it is explicitly requested by the server", to avoid trouble with SMTP servers that cannot handle a large Client Hello.[^1]
- Postfix 3.10 (2025-02-16) and the legacy releases 3.9.2, 3.8.8, 3.7.13 and 3.6.17 allow `tls_eecdh_auto_curves` and `tls_ffdhe_auto_groups` to be empty so that group selection can be done in an OpenSSL configuration file.[^2][^3]
- Classical groups **can be disabled** only through that OpenSSL configuration path; Postfix documents no hybrid-only setting, and recommends against restricting groups for opportunistic TLS (checked 2026-12-05).[^1]
- Authentication: the Postfix documentation describes a test of SNI-selected [ML-DSA](/algorithms/ml-dsa/) keys, which needs OpenSSL 3.5 or later. It says certificates of that type "will become relevant once certification authorities start to issue post-quantum certificates".[^4]

## Cryptographic operations

### SMTP server and client key agreement

Postfix passes a prioritized group list to OpenSSL. `tls_eecdh_auto_curves` is "the prioritized list of elliptic curves, that should be enabled in the Postfix SMTP client and server". The default is "see postconf -d output"; this page has not read the compiled-in value (2026-12-05).[^1]

On the client, "the first curve listed will be used to construct the client's initial TLS 1.3 keyshare". If the server does not support it, a HelloRetryRequest costs an extra round trip.[^1]

From Postfix 3.10, built with OpenSSL 3.0 or later, "the "curve" names can be more general key encapsulation mechanisms (KEMs), and/or may be loaded from an external "provider"".[^1]

`tls_ffdhe_auto_groups` lists the finite-field groups for TLS 1.3, from Postfix 3.8 with OpenSSL 3.0 or later. Its default contains the 2048 and 3072-bit groups.[^1]

`smtpd_tls_eecdh_grade` is obsolete: "As of Postfix 3.6, the value of this parameter is always ignored".[^5]

### Certificates

Postfix serves the certificate chains an administrator configures. Its documentation does not name the signature algorithms it supports; they come from OpenSSL. The only post-quantum certificate material in the documentation is the ML-DSA SNI test mentioned above.[^4]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| `smtpd_tls_eecdh_grade` ignored; automatic curve selection only | 3.6 | | `pkg:generic/postfix@3.6.0` |[^5] |
| `tls_config_file` and `tls_config_name` (OpenSSL configuration file) | 3.9, backported to 3.8.1, 3.7.6, 3.6.10, 3.5.20 | | `pkg:generic/postfix@3.9.0` |[^6][^7] |
| `tls_ffdhe_auto_groups` added | 3.8 | | `pkg:generic/postfix@3.8.0` |[^1] |
| Empty `tls_eecdh_auto_curves` and `tls_ffdhe_auto_groups` allowed, for OpenSSL 3.5 post-quantum group syntax | 3.10.0 | 2025-02-16 | `pkg:generic/postfix@3.10.0` |[^2][^3] |
| KEM names accepted in `tls_eecdh_auto_curves` | 3.10 | 2025-02-16 | `pkg:generic/postfix@3.10.0` |[^1] |

The latest stable release is 3.11.8, announced 2026-11-22.[^3] The 3.10.0 announcement says: "Forward compatibility: Support for OpenSSL 3.5 post-quantum cryptography. To manage algorithm selection, OpenSSL introduces new TLS group syntax that Postfix will not attempt to imitate."[^2]

## Configuration

### Enabling PQC

Build or run Postfix against OpenSSL 3.5 or later and leave `tls_eecdh_auto_curves` at its default. To see the values in use:

```
postconf -d tls_eecdh_auto_curves tls_ffdhe_auto_groups
```

For control over groups, the postconf documentation gives this example for Postfix 3.6.17, 3.7.13, 3.8.8, 3.9.2 or later. In `main.cf`:[^1]

```
tls_config_file = ${config_directory}/openssl.cnf
tls_config_name = postfix
tls_eecdh_auto_curves =
tls_ffdhe_auto_groups =
```

In `openssl.cnf` (OpenSSL 3.5 syntax, as printed in the documentation):[^1]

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

Postfix has no directive for hybrid-only groups. The only documented route is the `Groups` line in the OpenSSL configuration above, which an administrator could shorten; this page has not tested a hybrid-only value (2026-12-05).

The documentation advises against it: "Be sure to include at least "x25519" and "prime256v1"", and "Overly strict system-wide TLS settings will conflict with Postfix's opportunistic TLS, where being less restrictive is better than downgrading to cleartext SMTP."[^1] A peer that cannot offer a listed group cannot complete TLS.

## Open work

No Postfix issue tracker or mailing list thread about post-quantum signatures or about hybrid-only group settings was checked (2026-12-05).

## References

[^1]: Postfix documentation, postconf(5): `tls_eecdh_auto_curves`, `tls_ffdhe_auto_groups`, `tls_config_file`. https://www.postfix.org/postconf.5.html (accessed 2026-12-05)
[^2]: Postfix stable release 3.10.0 announcement, 2025-02-16. https://www.postfix.org/announcements/postfix-3.10.0.html (accessed 2026-12-05)
[^3]: Postfix announcements list. https://www.postfix.org/announcements.html (accessed 2026-12-05)
[^4]: Postfix TLS_README, "Testing SNI support". https://www.postfix.org/TLS_README.html (accessed 2026-12-05)
[^5]: Postfix documentation, postconf(5): `smtpd_tls_eecdh_grade`. https://www.postfix.org/postconf.5.html (accessed 2026-12-05)
[^6]: Postfix documentation, postconf(5): `tls_config_file`. https://www.postfix.org/postconf.5.html (accessed 2026-12-05)
[^7]: Postfix documentation, postconf(5): `tls_config_name`. https://www.postfix.org/postconf.5.html (accessed 2026-12-05)
