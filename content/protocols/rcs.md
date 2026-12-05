---
title: RCS messaging
description: Which layers of Rich Communication Services use public-key cryptography, what the GSMA end-to-end encryption specification says, and what post-quantum work exists.
---

Rich Communication Suite (RCS) is the GSMA's messaging standard, with end-to-end encryption specified in [RCC.16](https://media.gsma.com/assets/2026/rcs/RCC.16+v3.0.pdf). It uses TLS between client and servers and, since GSMA Universal Profile 3.0, an optional end-to-end layer based on [MLS](/protocols/mls/).

The [registered MLS ciphersuites](https://www.iana.org/assignments/mls/mls-ciphersuites.csv) are all classical, and [RCC.16 certificate profiles](https://media.gsma.com/assets/2026/rcs/RCC.16+v3.0.pdf) specify ECDSA keys on secp256r1, secp384r1 and secp521r1. GSMA RCC.16 v3.0 (2026-02-19) says MLS "supports post-quantum encryption" but names no MLS ciphersuite, and nothing post-quantum is specified for RCS. Before that, Google Messages used the Signal protocol (X3DH on Curve25519 keys, Double Ratchet) between Google Messages users, and [the paper](https://www.gstatic.com/messages/papers/messages_e2ee.pdf) describes no post-quantum algorithm. [Apple](https://www.apple.com/newsroom/2026/05/end-to-end-encrypted-rcs-messaging-begins-rolling-out-today-in-beta/) and [Google](https://blog.google/products-and-platforms/platforms/android/android-ios-end-to-end-encrypted-rcs-messaging) began rolling out end-to-end encrypted RCS in beta on 2026-05-11. Neither [vendor page](https://support.apple.com/en-us/104972) read mentions post-quantum protection, and no plan is published.

## Mitigation

There is nothing to configure on the user's side. The end-to-end layer is MLS; see [MLS](/protocols/mls/) for its ciphersuites and drafts.
