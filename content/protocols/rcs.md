---
title: RCS messaging
description: Which layers of Rich Communication Services use public-key cryptography, what the GSMA end-to-end encryption specification says, and what post-quantum work exists.
reviewed: 2026-12-05
---

## Summary

- RCS uses TLS between client and servers and, since GSMA Universal Profile 3.0, an optional end-to-end layer based on [MLS](/protocols/mls/), whose registered ciphersuites are all classical; RCC.16 certificate profiles specify ECDSA keys on secp256r1, secp384r1 and secp521r1.[^2][^3][^4]
- Before that, Google Messages used the Signal protocol (X3DH on Curve25519 keys, Double Ratchet) for RCS between Google Messages users; the paper describes no post-quantum algorithm.[^3]
- GSMA RCC.16 v3.0 (2026-02-19) says MLS "supports post-quantum encryption" but names no MLS ciphersuite; nothing post-quantum is specified for RCS (checked 2026-12-05).[^2]
- Apple and Google began rolling out end-to-end encrypted RCS in beta on 2026-05-11; neither vendor page read mentions post-quantum protection, and no plan is published (checked 2026-12-05).[^6][^7][^8]

## Mitigation

No mitigation is published by GSMA, Apple or Google (checked 2026-12-05). The end-to-end layer is MLS; see [MLS](/protocols/mls/) for its ciphersuites and drafts.

## References

[^2]: GSMA, RCC.16 Rich Communication Suite End-to-End Encryption Specification, version 3.0, 19 February 2026. https://media.gsma.com/assets/2026/rcs/RCC.16+v3.0.pdf (accessed 2026-12-05)
[^3]: Google, "Messages End-to-End Encryption Overview", version 1.2, February 2022. https://www.gstatic.com/messages/papers/messages_e2ee.pdf (accessed 2026-12-05)
[^4]: IANA, MLS Cipher Suites registry (CSV). https://www.iana.org/assignments/mls/mls-ciphersuites.csv (accessed 2026-12-05)
[^6]: Google, "End-to-end encrypted RCS messaging begins rolling out today for Android and iPhone users", 2026-05-11. https://blog.google/products-and-platforms/platforms/android/android-ios-end-to-end-encrypted-rcs-messaging (accessed 2026-12-05)
[^7]: Apple Newsroom, "End-to-end encrypted RCS messaging begins rolling out today in beta", 2026-05-11. https://www.apple.com/newsroom/2026/05/end-to-end-encrypted-rcs-messaging-begins-rolling-out-today-in-beta/ (accessed 2026-12-05)
[^8]: Apple Support, "What is the difference between iMessage, RCS, and SMS/MMS?". https://support.apple.com/en-us/104972 (accessed 2026-12-05)
