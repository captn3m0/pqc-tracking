---
title: RCS messaging
description: Which layers of Rich Communication Services use public-key cryptography, what the GSMA end-to-end encryption specification says, and what post-quantum work exists.
reviewed: 2026-12-05
---

## Summary

- RCS has a transport layer (SIP and MSRP over TLS between client and servers) and, since GSMA Universal Profile 3.0, an optional end-to-end layer based on MLS ([MLS](/protocols/mls/), RFC 9420).[^1][^2][^3]
- Before that, Google Messages used the Signal protocol (X3DH on Curve25519 keys, Double Ratchet) for RCS between Google Messages users; the paper describes no post-quantum algorithm.[^3]
- GSMA RCC.16 v3.0 says MLS "supports post-quantum encryption" but names no MLS ciphersuite; nothing post-quantum is specified for RCS (checked 2026-12-05).[^2]
- No MLS ciphersuite registered with IANA is post-quantum; hybrid ML-KEM ciphersuites are only in `draft-ietf-mls-pq-ciphersuites-08`.[^4][^5]
- Apple (iOS 26.5) and Google Messages began rolling out end-to-end encrypted RCS in beta on 2026-05-11; neither vendor page read mentions post-quantum protection for RCS (checked 2026-12-05).[^6][^7][^8]

{: .blocked }
> No post-quantum or hybrid ciphersuite is specified for RCS end-to-end encryption in RCC.16 v3.0 (checked 2026-12-05).[^2]

## Where public-key cryptography is used

| Layer | What it protects | Public-key use | Source |
|---|---|---|---|
| Client to RCS server, server to server | SIP signalling and MSRP message sessions | TLS ("The client-to-server and server-to-server network connections are all encrypted using Transport Layer Security (TLS)") | Google paper[^3] |
| Google RCS infrastructure | messages when end-to-end encryption is unavailable | TLS: "RCS chats by Google uses Transport Layer Security (TLS) encryption to protect your messages even when end-to-end encryption is not available" | Google help[^9] |
| Client to key delivery service (KDS), KDS to KDS | MLS KeyPackages | TLS "at least TLS version 1.3", mutual TLS between KDSes, ciphersuites from GSMA PRD-FS.35 | RCC.16 v3.0[^2] |
| Message content (Google Messages before UP 3.0) | RCS between Google Messages users | Signal protocol: Curve25519 identity, signed and one-time prekeys, X3DH | Google paper[^3] |
| Message content (UP 3.0) | RCS conversations, 1-to-1 and group | MLS: HPKE key pairs in KeyPackages, signatures, certificates | RCC.16 v3.0[^2] |

- TLS between client and operator or hub: the GSMA profile document that defines it (PRD-RCC.07) was not read; the statement above is Google's (checked 2026-12-05).
- RCC.16 certificate profiles (Annex A) specify ECDSA keys on secp256r1, secp384r1 and secp521r1.[^2]
- No RCS document read names a TLS version or group for the client-to-server connection (checked 2026-12-05).

## Post-quantum options

| Question | Answer (checked 2026-12-05) |
|---|---|
| Does the GSMA profile specify a post-quantum or hybrid ciphersuite? | No. RCC.16 v3.0 (19 February 2026) says ciphersuites "are defined in [RFC 9420]" and the KDS picks a common one from the lists clients upload; it names none.[^2] |
| What does GSMA say about post-quantum? | "MLS is a formally verified standard that ... supports post-quantum encryption."[^2] |
| MLS ciphersuites registered | {red}seven classical suites; none post-quantum (see [MLS](/protocols/mls/))[^4][^10] |
| IETF post-quantum MLS work | {orange}`draft-ietf-mls-pq-ciphersuites-08`, "ML-KEM and Hybrid Cipher Suites for Messaging Layer Security", Standards Track, with the IESG; `draft-ietf-mls-combiner-02`, expired[^5][^11] |
| Google statement for RCS | {grey}nothing found on the Google Messages help pages, the 2026-05-11 blog post or the technical paper (checked 2026-12-05)[^3][^6][^9][^12] |
| Apple statement for RCS | {grey}nothing found on the Apple newsroom post or the two support pages read (checked 2026-12-05)[^7][^8][^13] |

- RCC.16 history: version 1.0 28 February 2025, 2.0 18 July 2025, 3.0 19 February 2026.[^2]
- GSMA announced on 2025-03-14 "new GSMA specifications for RCS that include end-to-end encryption (E2EE) based on the Messaging Layer Security (MLS) protocol", the "cornerstone" of RCS Universal Profile 3.0.[^1]
- The Google paper (version 1.2, February 2022) predates MLS in RCS and does not contain the word "quantum".[^3]

## Downgrade and enforcement

- GSMA: a conversation moves from encrypted to unencrypted when an unsigned delivery report or a plaintext RCS message is received, when a participant who does not support encryption is added, or when a capability check returns no MLS capability.[^2]
- GSMA: while encrypted, "the clients shall not send unencrypted messages"; if any participant is not capable, or the KDS returns no KeyPackages or no common cipher suite, the client creates the conversation unencrypted.[^2]
- Google: "End-to-end encryption isn't available for SMS/MMS messages"; if either side loses RCS chats, or data and Wi-Fi, "the conversation will downgrade to SMS"; it switches back to encrypted RCS when both regain RCS.[^9][^14]
- Apple: SMS/MMS "aren't end-to-end encrypted"; RCS is encrypted only "when all participants have carriers that support encryption", and without the lock indicator "your RCS messages aren't protected from a third-party reading them".[^8]
- Apple: the beta setting is Settings > Apps > Messages > RCS Messaging > End-to-End Encryption (Beta), on by default.[^13]
- No vendor page read lets a user require a post-quantum RCS ciphersuite, because none is specified (checked 2026-12-05).

{: .guidance }
> On iOS 26.5, end-to-end encrypted RCS is switched off in Settings > Apps > Messages > RCS Messaging > End-to-End Encryption (Beta).[^13]

## Implementations

| Implementation | RCS | RCS end-to-end encryption | Source |
|---|---|---|---|
| Apple Messages | iOS 18 and a carrier that supports RCS | iOS 26.5, beta, supported carriers only, from 2026-05-11 | [^7][^8] |
| Google Messages | RCS chats turned on | latest version of Google Messages, beta cross-platform from 2026-05-11; Google Messages to Google Messages before that | [^6][^9][^14] |

- Google's help page still says "Currently only Google Messages supports end-to-end encrypted RCS", which predates the 2026-05-11 announcement.[^14]
- Which MLS ciphersuite either client uses is not stated in the pages read (checked 2026-12-05).
- Android platform post-quantum work is on [Android](/google/android/); it does not mention Google Messages or RCS.
- Signal is a separate protocol and service: see [Signal](/signal/) (PQXDH, SPQR). The earlier Google Messages encryption used the Signal protocol design, not Signal's current post-quantum versions.[^3]
- [iMessage PQ3](/apple/imessage/): Apple's Platform Security page lists iMessage PQ3 and does not mention RCS; Apple lists iMessage and RCS as different message types ("If you aren't using iMessage, you can use RCS"). Apple has published no statement that PQ3 covers RCS (checked 2026-12-05).[^8][^15][^16]

## References

[^1]: GSMA, "RCS Encryption: A Leap Towards Secure and Interoperable Messaging", 2025-03-14. https://www.gsma.com/newsroom/article/rcs-encryption-a-leap-towards-secure-and-interoperable-messaging (accessed 2026-12-05)
[^2]: GSMA, RCC.16 Rich Communication Suite End-to-End Encryption Specification, version 3.0, 19 February 2026. https://media.gsma.com/assets/2026/rcs/RCC.16+v3.0.pdf (accessed 2026-12-05)
[^3]: Google, "Messages End-to-End Encryption Overview", version 1.2, February 2022. https://www.gstatic.com/messages/papers/messages_e2ee.pdf (accessed 2026-12-05)
[^4]: IANA, MLS Cipher Suites registry (CSV). https://www.iana.org/assignments/mls/mls-ciphersuites.csv (accessed 2026-12-05)
[^5]: IETF, draft-ietf-mls-pq-ciphersuites-08, 18 November 2026. https://www.ietf.org/archive/id/draft-ietf-mls-pq-ciphersuites-08.txt (accessed 2026-12-05)
[^6]: Google, "End-to-end encrypted RCS messaging begins rolling out today for Android and iPhone users", 2026-05-11. https://blog.google/products-and-platforms/platforms/android/android-ios-end-to-end-encrypted-rcs-messaging (accessed 2026-12-05)
[^7]: Apple Newsroom, "End-to-end encrypted RCS messaging begins rolling out today in beta", 2026-05-11. https://www.apple.com/newsroom/2026/05/end-to-end-encrypted-rcs-messaging-begins-rolling-out-today-in-beta/ (accessed 2026-12-05)
[^8]: Apple Support, "What is the difference between iMessage, RCS, and SMS/MMS?". https://support.apple.com/en-us/104972 (accessed 2026-12-05)
[^9]: Google Messages Help, "How RCS chats keep your conversations secure". https://support.google.com/messages/answer/9592174?hl=en (accessed 2026-12-05)
[^10]: IANA, Messaging Layer Security registry page. https://www.iana.org/assignments/mls/mls.xhtml (accessed 2026-12-05)
[^11]: IETF Datatracker, draft-ietf-mls-pq-ciphersuites and draft-ietf-mls-combiner (state, IESG telechat 2026-12-17). https://datatracker.ietf.org/doc/draft-ietf-mls-pq-ciphersuites/ (accessed 2026-12-05); draft-ietf-mls-combiner-02, 20 October 2025. https://www.ietf.org/archive/id/draft-ietf-mls-combiner-02.txt (accessed 2026-12-05)
[^12]: GSMA, "iOS 26.5 brings E2EE for RCS", 2026-05-11, read for post-quantum text, none found. https://www.gsma.com/newsroom/press-release/ios-26-5-brings-e2ee-for-rcs-a-new-milestone-for-secure-cross%E2%80%91platform-messaging/ (accessed 2026-12-05)
[^13]: Apple Support, "Turn on RCS messaging on your iPhone", 2026-05-11. https://support.apple.com/en-us/122195 (accessed 2026-12-05)
[^14]: Google Messages Help, "How end-to-end encryption in Google Messages provides more security". https://support.google.com/messages/answer/10262381?hl=en (accessed 2026-12-05)
[^15]: Apple Platform Security, "Quantum-secure cryptography in Apple operating systems". https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web (accessed 2026-12-05)
[^16]: Apple Security Research, "iMessage with PQ3", 2024-02-21; the text does not contain "RCS". https://security.apple.com/blog/imessage-pq3/ (accessed 2026-12-05)
