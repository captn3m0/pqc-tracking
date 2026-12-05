---
title: OpenVPN protocol
description: What the OpenVPN protocol itself allows for post-quantum algorithms, which it inherits from TLS.
reviewed: 2026-12-05
---

## Summary

- OpenVPN has a control channel, where "authentication and key agreement occurs", and a data channel that "transports the encrypted payload".[^1]
- The control channel runs a TLS handshake. Key agreement and authentication are therefore those of [TLS 1.3](/protocols/tls-1.3/) in the TLS library, so a hybrid group such as [X25519MLKEM768](/algorithms/x25519mlkem768/) is possible when the library has it.[^1]
- The project's wiki lists three layers: symmetric pre-shared protection of the control channel (`tls-crypt`, `tls-crypt-v2`), post-quantum key agreement, and post-quantum certificates.[^1]
- The data channel uses symmetric ciphers. The wiki says "No change is necessary in this area."[^1]
- The man page documents `--tls-groups`, which limits the groups used for key exchange.[^2]

Versions, defaults and vendor statements are on the [OpenVPN software page](/software/openvpn/).

## Where public-key cryptography is used

### Key agreement

The TLS handshake on the control channel. The wiki says "TLS 1.3 typically uses ECDH with the X25519 curve for the key agreement" and names the hybrid examples X25519MLKEM768, SecP256r1MLKEM768 and SecP384r1MLKEM1024.[^1]

### Peer authentication

TLS certificates. The wiki says certificates with post-quantum algorithms "is also possible", with a self-signed ML-DSA-65 certificate used through `--peer-fingerprint` as its example, created with OpenSSL 3.5.0 or later.[^1]

### Certificate chain

As in TLS.

### Stored signatures

None.

## Post-quantum options

### Key agreement

Hybrid groups are available through the TLS library; the wiki gives `tls-groups X25519MLKEM768` as an example that "will only allow connections that use" that group.[^1] The protocol does not define groups of its own; see [ML-KEM](/algorithms/ml-kem/) and [TLS 1.3](/protocols/tls-1.3/) for what the library implements.

### Pre-shared control channel keys

`tls-crypt` and `tls-crypt-v2` encrypt the control channel with a pre-shared symmetric key. The wiki quotes the man page: "poor-man's" post-quantum security, "against attackers who will never know the pre-shared key (i.e. no forward secrecy)".[^1] This is symmetric and not a post-quantum key agreement.

### Authentication

Certificate algorithms come from the TLS library. The wiki's ML-DSA-65 example is a pure [ML-DSA](/algorithms/ml-dsa/) certificate; it shows no hybrid or composite certificate (checked 2026-12-05).[^1]

## Downgrade and enforcement

`--tls-groups` is a list of allowed groups. The man page says the groups "are allowed to be used in signatures and key exchange", and warns that the option "not only affects elliptic curve certificates but also the key exchange in TLS 1.3 and using this option improperly will disable TLS 1.3".[^2] A connection that cannot use a listed group fails; the wiki shows the failure.[^1] Each side sets its own list.

## Implementations

- [OpenVPN](/software/openvpn/): community releases, the TLS libraries they build against, and the `--tls-groups` default.
- [OpenSSL](/software/openssl/): the library whose version decides which groups and certificates work.

## References

[^1]: OpenVPN community wiki, "Post-quantum cryptography security in OpenVPN". https://community.openvpn.net/PQCryptoOpenVPN (accessed 2026-12-05)
[^2]: OpenVPN manual, TLS Mode Options, at tag v2.7.10. https://github.com/OpenVPN/openvpn/blob/v2.7.10/doc/man-sections/tls-options.rst (accessed 2026-12-05)
