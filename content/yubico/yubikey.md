---
title: YubiKey
description: YubiKey 5 algorithms, which are classical, and Yubico's post-quantum beta statement.
vendor: Yubico
website: https://www.yubico.com/
---

The [YubiKey](https://www.yubico.com/) is a hardware security key from Yubico that holds private keys for login, signing and encryption, and is used through applications such as PIV, OpenPGP, FIDO2 and FIDO U2F.

As of firmware 5.8, every YubiKey 5 application with public-key keys is classical: PIV ([RSA](/algorithms/rsa/), [ECDSA](/algorithms/ecdsa-p256/) P-256 and P-384, [Ed25519](/algorithms/ed25519/) and [X25519](/algorithms/x25519/)), OpenPGP, FIDO2 and FIDO U2F. No post-quantum algorithm is documented for them (checked 2026-12-05).[^1][^2][^3][^4] Firmware "cannot be updated to another version", and Yubico says post-quantum algorithms "don't fit on today's keys".[^9][^10] Yubico's next-generation YubiKey with [ML-DSA](/algorithms/ml-dsa/) (FIPS 204) and [ML-KEM](/algorithms/ml-kem/) (FIPS 203) is in beta, announced 2026-11-03, with a new secure element, and no release date is published.[^7][^8]

## Mitigation

Yubico's advice to customers, 2026-12-03: "understand your threat model thoroughly, continue deploying phishing-resistant authentication" and "accelerate post-quantum migration".[^15]

## References

[^1]: Yubico, YubiKey Technical Manual, "Smart Card - PIV Compatible Specifics". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-piv.html (accessed 2026-12-05)
[^2]: Yubico, YubiKey Technical Manual, "5.7 - 5.6 Firmware Specifics". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-5.7.html (accessed 2026-12-05)
[^3]: Yubico, YubiKey Technical Manual, "FIDO Specifics". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-fido.html (accessed 2026-12-05)
[^4]: Yubico, YubiKey Technical Manual, "OpenPGP Specifics". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-openpgp.html (accessed 2026-12-05)
[^7]: Yubico, "PQC Beta Program". https://www.yubico.com/pqc-beta-program/ (accessed 2026-12-05)
[^8]: Yubico, "YubiNation 2026", Jerrod Chong, 2026-11-03. https://www.yubico.com/blog/yubination-2026-future-of-digital-trust/ (accessed 2026-12-05)
[^9]: Yubico, YubiKey Technical Manual, "Firmware Overview". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-overview.html (accessed 2026-12-05)
[^10]: Yubico Blog, "Future-proofing authentication: A look at the future of post-quantum cryptography", Christopher Harrell, 2025-10-21. https://www.yubico.com/blog/future-proofing-authentication-a-look-at-the-future-of-post-quantum-cryptography/ (accessed 2026-12-05)
[^15]: Yubico Blog, "Accelerating post-quantum readiness: Four key considerations for cryptographic resilience", Albert Biketi, 2026-12-03. https://www.yubico.com/blog/post-quantum-cryptography-readiness/ (accessed 2026-12-05)
