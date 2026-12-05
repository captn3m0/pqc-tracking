---
title: YubiKey
description: Algorithms and firmware versions of the YubiKey 5 series applications, with the post-quantum prototype and beta statements.
vendor: Yubico
website: https://www.yubico.com/
reviewed: 2026-12-05
---

## Summary

- Every YubiKey 5 application with public-key keys is classical as of firmware 5.8: PIV, OpenPGP, FIDO2 and FIDO U2F; no post-quantum algorithm is documented for them (checked 2026-12-05).[^1][^2][^3][^4]
- Yubico OTP (AES-128) and OATH (HMAC) are symmetric and use no public-key algorithm.[^5][^6]
- Yubico's next-generation YubiKey with ML-DSA (FIPS 204) and ML-KEM (FIPS 203) is in beta, announced 2026-11-03, with a new secure element; no release date is published.[^7][^8]
- Firmware "cannot be updated to another version", and Yubico says post-quantum algorithms "don't fit on today's keys".[^9][^10]
- SSH on a YubiKey uses `ed25519-sk` (firmware 5.2.3 or newer) or `ecdsa-sk`, both classical.[^11]

{: .blocked }
> "Once programmed, YubiKeys cannot be updated to another version."[^9]

{: .progress }
> 2026-11-03: Yubico's PQC Beta Program, with ML-DSA and ML-KEM in a next-generation YubiKey, opens to developers and early adopters.[^7]

## Applications

| Application | Algorithms | Added in firmware | Kind |
|---|---|---|---|
| PIV | RSA-1024, RSA-2048, [ECDSA](/algorithms/ecdsa-p256/) P-256, P-384 | 5.0.x | classical[^1] |
| PIV | [RSA](/algorithms/rsa/) 3072 and 4096; [Ed25519](/algorithms/ed25519/) and X25519 | 5.7.x[^1][^2] | classical |
| OpenPGP | RSA-2048, RSA-3072, RSA-4096; RSA-1024 removed in 5.3.2 | not stated[^4] | classical |
| OpenPGP | secp256r1, secp256k1, secp384r1, secp521r1, brainpoolP256r1, brainpoolP384r1, brainpoolP512r1, curve25519, x25519 (decipher), ed25519 (sign, auth) | 5.2.3[^4] | classical |
| FIDO2 / WebAuthn | ECC P-256 | 5.0.x | classical[^3] |
| FIDO2 / WebAuthn | EdDSA/Ed25519 | 5.2.x[^3] | classical |
| FIDO2 / WebAuthn | ECC P-384 | 5.6.x[^3] | classical |
| FIDO U2F | algorithm not stated on the Yubico pages checked | not stated | not stated |
| OATH | OATH-HOTP, OATH-TOTP, HMAC | not applicable | symmetric[^6][^12] |
| Yubico OTP | AES-128 | not applicable | symmetric[^5] |

- The PIV table lists 5.0.x-5.6.x, 5.7.4 and 5.8.x; the 5.7 page says "5.7.x and later" for RSA-3072, RSA-4096, Ed25519 and X25519.[^1][^2]
- The PIV management key default changed from 3DES to AES-192 in 5.7; it is symmetric.[^2]
- FIDO U2F: Yubico says resetting FIDO2 "also resets the U2F application"; no algorithm is stated there (checked 2026-12-05).[^3]

## Post-quantum status

| Item | State | Wording and date |
|---|---|---|
| YubiKey 5, firmware 5.8 | classical | CTAP 2.3 `attestationFormats` is "future proofing"; "there are no standard post-quantum attestation formats defined"[^3][^13] |
| Prototype, 2025-10-21 | {orange}prototype | "an early prototype of post-quantum (PQ) signatures running on a hardware security key"; "Prototype ≠ product"[^10] |
| Next-generation YubiKey | in progress | beta: ML-DSA (FIPS 204) signatures, ML-KEM (FIPS 203) key encapsulation, "a new secure element"[^7] |
| Beta test scope | in progress | passkeys based on ML-DSA, PIV x.509 credentials backed by ML-DSA and ML-KEM[^7] |
| Release date, pricing | nothing published | checked 2026-12-05[^7][^8][^15] |

- [ML-DSA](/algorithms/ml-dsa/) and [ML-KEM](/algorithms/ml-kem/) are named without a parameter set (checked 2026-12-05).[^7]
- 2025-10-21: "The post-quantum work is prototype level ... it's not product-ready yet because new hardware and further standards maturity is required."[^10]
- 2025-10-21: "New hardware is required: PQ algorithms have bigger footprints; they don't fit on today's keys."[^10]
- 2026-12-03: Yubico "distributed beta units of our next-generation, PQC-ready YubiKey to customers and partners" at YubiNation.[^15]
- The beta page says the key is "Designed to evolve alongside emerging FIDO standards for post-quantum authentication"; see [WebAuthn](/protocols/webauthn/) for the state of those standards.[^7]
- Firmware 5.8 `previewSign` and ARKG provide ECDSA P-256 signing; Yubico calls the code "experimental".[^13]
- Existing YubiKey 5 firmware cannot be updated, so a post-quantum algorithm on an existing key is not possible by firmware; Yubico points to new hardware.[^9][^10]

## Other products

- Security Key series: FIDO2 and U2F only; it receives "the latest FIDO updates" with the latest firmware.[^16]
- YubiHSM 2: the command reference lists RSA2048, RSA3072, RSA4096, EC and EdDSA key types, and no post-quantum algorithm (checked 2026-12-05).[^17]

## SSH

- `ed25519-sk`: "a modern EdDSA key backed by the security key. Requires YubiKey firmware 5.2.3 or newer; on older firmware, use ecdsa-sk".[^11]
- Both rely on FIDO2; the FIDO2 table lists ECC P-256 and EdDSA/Ed25519 credentials.[^3][^11] See [SSH](/protocols/ssh/) and [OpenSSH](/software/openssh/).
- RSA-3072 and RSA-4096 over PIV and PKCS #11 need firmware 5.7 or later.[^18]
- No post-quantum SSH user key can be held on a YubiKey 5; see [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) for the OpenSSH type (checked 2026-12-05).

## Vendor commitments

- 2026-11-03: Public Beta of the PQC-ready YubiKey; "We'll share more in the coming months."[^8]
- No release date for the next-generation key is published (checked 2026-12-05).[^7][^15]

## References

[^1]: Yubico, YubiKey Technical Manual, "Smart Card - PIV Compatible Specifics". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-piv.html (accessed 2026-12-05)
[^2]: Yubico, YubiKey Technical Manual, "5.7 - 5.6 Firmware Specifics". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-5.7.html (accessed 2026-12-05)
[^3]: Yubico, YubiKey Technical Manual, "FIDO Specifics". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-fido.html (accessed 2026-12-05)
[^4]: Yubico, YubiKey Technical Manual, "OpenPGP Specifics". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-openpgp.html (accessed 2026-12-05)
[^5]: Yubico Developers, "OTPs Explained": "encrypted with a unique AES-128 bit key". https://developers.yubico.com/OTP/OTPs_Explained.html (accessed 2026-12-05)
[^6]: Yubico, YubiKey Technical Manual, "OATH Specifics". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-oath.html (accessed 2026-12-05)
[^7]: Yubico, "PQC Beta Program". https://www.yubico.com/pqc-beta-program/ (accessed 2026-12-05)
[^8]: Yubico, "YubiNation 2026", Jerrod Chong, 2026-11-03. https://www.yubico.com/blog/yubination-2026-future-of-digital-trust/ (accessed 2026-12-05)
[^9]: Yubico, YubiKey Technical Manual, "Firmware Overview". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-overview.html (accessed 2026-12-05)
[^10]: Yubico Blog, "Future-proofing authentication: A look at the future of post-quantum cryptography", Christopher Harrell, 2025-10-21. https://www.yubico.com/blog/future-proofing-authentication-a-look-at-the-future-of-post-quantum-cryptography/ (accessed 2026-12-05)
[^11]: Yubico Developers, "Securing SSH with FIDO2". https://developers.yubico.com/SSH/Securing_SSH_with_FIDO2.html (accessed 2026-12-05)
[^12]: Yubico Developers, "OATH": code "generated using HMAC(sharedSecret, timestamp)". https://developers.yubico.com/OATH/ (accessed 2026-12-05)
[^13]: Yubico, YubiKey Technical Manual, "5.8 Firmware Specifics". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-5.8.html (accessed 2026-12-05)
[^15]: Yubico Blog, "Accelerating post-quantum readiness: Four key considerations for cryptographic resilience", Albert Biketi, 2026-12-03. https://www.yubico.com/blog/post-quantum-cryptography-readiness/ (accessed 2026-12-05)
[^16]: Yubico, YubiKey Technical Manual, "Introduction". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-intro.html (accessed 2026-12-05)
[^17]: Yubico, YubiHSM 2 User Guide, "Command Reference". https://docs.yubico.com/hardware/yubihsm-2/hsm-2-user-guide/hsm2-cmd-reference.html (accessed 2026-12-05)
[^18]: Yubico Developers, "SSH with PIV and PKCS11". https://developers.yubico.com/PIV/Guides/SSH_with_PIV_and_PKCS11.html (accessed 2026-12-05)
