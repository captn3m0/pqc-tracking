---
title: YubiKey
description: YubiKey 5 algorithms, which are classical, and Yubico's post-quantum beta statement.
vendor: Yubico
website: https://www.yubico.com/
---

The [YubiKey](https://www.yubico.com/) is a hardware security key from Yubico that holds private keys for login, signing and encryption, and is used through applications such as PIV, OpenPGP, FIDO2 and FIDO U2F.

As of firmware 5.8, every YubiKey 5 application with public-key keys is classical: PIV ([RSA](/algorithms/rsa/), [ECDSA](/algorithms/ecdsa-p256/) P-256 and P-384, [Ed25519](/algorithms/ed25519/) and [X25519](/algorithms/x25519/)), [OpenPGP](https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-openpgp.html), [FIDO2 and FIDO U2F](https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-fido.html). No [post-quantum algorithm is documented for them](https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-piv.html). Firmware ["cannot be updated to another version"](https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-overview.html), and Yubico says post-quantum algorithms ["don't fit on today's keys"](https://www.yubico.com/blog/future-proofing-authentication-a-look-at-the-future-of-post-quantum-cryptography/). Yubico's next-generation YubiKey with [ML-DSA](/algorithms/ml-dsa/) (FIPS 204) and [ML-KEM](/algorithms/ml-kem/) (FIPS 203) is in beta, [announced 2026-11-03](https://www.yubico.com/blog/yubination-2026-future-of-digital-trust/), with a new secure element, and no [release date is published](https://www.yubico.com/pqc-beta-program/).

## Mitigation

Yubico's advice to customers, 2026-12-03: "understand your threat model thoroughly, continue deploying phishing-resistant authentication" and ["accelerate post-quantum migration"](https://www.yubico.com/blog/post-quantum-cryptography-readiness/).
