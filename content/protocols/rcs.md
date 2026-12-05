---
title: RCS messaging
description: Which layers of Rich Communication Services use public-key cryptography, what the GSMA end-to-end encryption specification says, and what post-quantum work exists.
---

Rich Communication Suite (RCS) is the GSMA's messaging standard, with end-to-end encryption specified in [RCC.16](https://media.gsma.com/assets/2026/rcs/RCC.16+v3.0.pdf). It uses TLS between client and servers and, since GSMA Universal Profile 3.0, an optional end-to-end layer based on [MLS](/protocols/mls/).

The registered MLS ciphersuites are all classical, and RCC.16 certificate profiles specify ECDSA keys on secp256r1, secp384r1 and secp521r1.[^2][^3][^4] GSMA RCC.16 v3.0 (2026-02-19) says MLS "supports post-quantum encryption" but names no MLS ciphersuite, and nothing post-quantum is specified for RCS (checked 2026-12-05).[^2] Before that, Google Messages used the Signal protocol (X3DH on Curve25519 keys, Double Ratchet) between Google Messages users, and the paper describes no post-quantum algorithm.[^3] Apple and Google began rolling out end-to-end encrypted RCS in beta on 2026-05-11. Neither vendor page read mentions post-quantum protection, and no plan is published.[^6][^7][^8]

## Mitigation

There is nothing to configure on the user's side. The end-to-end layer is MLS; see [MLS](/protocols/mls/) for its ciphersuites and drafts.

## References

[^2]: GSMA, RCC.16 Rich Communication Suite End-to-End Encryption Specification, version 3.0, 19 February 2026. https://media.gsma.com/assets/2026/rcs/RCC.16+v3.0.pdf (accessed 2026-12-05)
[^3]: Google, "Messages End-to-End Encryption Overview", version 1.2, February 2022. https://www.gstatic.com/messages/papers/messages_e2ee.pdf (accessed 2026-12-05)
[^4]: IANA, MLS Cipher Suites registry (CSV). https://www.iana.org/assignments/mls/mls-ciphersuites.csv (accessed 2026-12-05)
[^6]: Google, "End-to-end encrypted RCS messaging begins rolling out today for Android and iPhone users", 2026-05-11. https://blog.google/products-and-platforms/platforms/android/android-ios-end-to-end-encrypted-rcs-messaging (accessed 2026-12-05)
[^7]: Apple Newsroom, "End-to-end encrypted RCS messaging begins rolling out today in beta", 2026-05-11. https://www.apple.com/newsroom/2026/05/end-to-end-encrypted-rcs-messaging-begins-rolling-out-today-in-beta/ (accessed 2026-12-05)
[^8]: Apple Support, "What is the difference between iMessage, RCS, and SMS/MMS?". https://support.apple.com/en-us/104972 (accessed 2026-12-05)
