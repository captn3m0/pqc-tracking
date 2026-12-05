---
title: PQC Directory
description: Where post-quantum cryptography is supported, by product and by version.
---

This is a reference for where post-quantum cryptography (PQC) is deployed: which products support it, since which version, whether it is on by default, and whether the older algorithms can be switched off.

Every page answers the same four questions about a product:

1. Does it support PQC, and to what degree? Which algorithms, hybrid or not, and is any configuration needed?
2. Which version or release date brought each capability?
3. Has the vendor committed to anything that has not shipped yet?
4. Can classical algorithms, especially elliptic curves, be disabled?

Pages are written by people and cite first-party sources. Where a claim can be tested on the wire, the page also carries a proof: a recorded command and its output, re-run on a schedule.

The site records what is supported and what vendors have said. It does not rate products or say which algorithms are safe. See the [guidance](/guidance/) section for what standards bodies and browser vendors require.

## Why now

In the first week of December 2026 several primary sources asked for the migration to be brought forward. Each has a page here that quotes it.

- 2026-12-01: the NSA published [Immediate Actions to Push Toward Post-Quantum](/guidance/nsa-immediate-actions/).[^1]
- 2026-12-02: ONCD, NSA and CISA issued a [joint statement](/guidance/us-joint-statement-2026-12/) that American companies "have disclosed discoveries that impact the security of some cryptography currently in use".[^2]
- 2026-12-02: Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI and Oracle said they "strongly support" that guidance.[^3]
- 2026-12-03: NIST said it will release "a revised and more aggressive deprecation timeline"; see the [NIST statement](/guidance/nist-statement-2026-12/).[^4]
- 2026-12-03: Chrome set 2027-03-15 as the date it intends to stop trusting ECDSA P-256 certificate authority keys; see the [Chrome root program](/guidance/chrome-root-program/).[^5]
- 2026-12-05: [Anthropic and OpenAI](/guidance/anthropic-openai-statement-2026-12/) said their researchers found "weaknesses in some of the cryptography that protects the internet", that these "do not affect NIST's post-quantum standards", and that both companies are moving their own migration to the first half of 2027.[^6]

## At a glance

What the pages on this site record, as of 2026-12-05. Each row links to the page that carries the sources and the detail. Green is available or deployed (hybrid counts), orange is in progress, red is classical with nothing planned, grey is not documented.

### Protocols

| Protocol | Key agreement | Authentication and signatures |
|---|---|---|
| [TLS 1.3](/protocols/tls-1.3/) | {green}hybrid groups standardised (RFC 10024) | {orange}ML-DSA schemes in an Internet-Draft |
| [SSH](/protocols/ssh/) | {green}two hybrid methods published as RFCs | {orange}composite ML-DSA key type in an Internet-Draft |
| [IKEv2 and IPsec](/protocols/ikev2/) | {orange}ML-KEM in an Internet-Draft | {orange}Internet-Draft |
| [Web PKI](/protocols/web-pki/) | {plain}not applicable | {orange}Merkle Tree Certificates planned for 2027; no public post-quantum certificates |
| [DNSSEC](/protocols/dnssec/) | {plain}not applicable | {orange}ML-DSA-44 assigned algorithm 18 against an Internet-Draft |
| [WebAuthn and FIDO](/protocols/webauthn/) | {plain}not applicable | {orange}ML-DSA identifiers registered; not in WebAuthn Level 3 or CTAP 2.3 |
| [MLS](/protocols/mls/) and [RCS](/protocols/rcs/) | {orange}hybrid ciphersuites in an Internet-Draft | {orange}same draft |
| [Wi-Fi](/protocols/wi-fi/) | {orange}nothing published; IEEE P802.11bt in ballot | {orange}Internet-Draft for TLS-based EAP |
| [WireGuard](/protocols/wireguard/) | {red}classical; optional pre-shared key | {red}classical |

### Software and platforms

| Product | Key agreement | Authentication and signatures | Classical can be turned off |
|---|---|---|---|
| [OpenSSL](/software/openssl/) | {green}hybrid, default from 3.5.0 | {green}ML-DSA available from 3.5.0 | {green}yes, `Groups` setting |
| [OpenSSH](/software/openssh/) | {green}hybrid, default since 9.0 | {green}hybrid ML-DSA key type available from 10.6 | {green}yes, by configuration |
| [Go](/software/go/) | {green}hybrid, default from 1.24 | {green}ML-DSA in TLS available from 1.27 | {green}yes, by the program's author |
| [OpenJDK](/software/openjdk/) | {green}hybrid, default from JDK 27 and 25.0.5 | {orange}ML-DSA in TLS fixed in JDK 28, not released | {green}yes, `jdk.tls.namedGroups` |
| [nginx](/software/nginx/) and [curl](/software/curl/) | {green}hybrid, default when built against OpenSSL 3.5 or later | {grey}not documented | {green}yes, `ssl_ecdh_curve` and `--curves` |
| [GnuPG](/software/gnupg/) | {green}hybrid Kyber encryption keys available from 2.5.0 | {red}none in a `gpg` release | {orange}for encryption only, `--require-pqc-encryption` |
| [WireGuard](/software/wireguard/) | {red}classical; optional pre-shared key | {red}classical | {red}no |
| [Chrome](/google/chrome/) | {green}hybrid, default since Chrome 131 | {orange}ML-DSA for private PKI from Chrome 150; Merkle Tree Certificates in Canary | {red}no setting |
| [Firefox](/mozilla/firefox/) | {green}hybrid, default from Firefox 132 | {grey}not documented | {grey}not documented |
| [Apple platforms](/apple/platforms/) | {green}hybrid, default from iOS 26 and macOS 26 | {green}ML-DSA available in CryptoKit from 26.0 | {grey}not documented |
| [Windows](/microsoft/windows/) | {green}hybrid available in Schannel, not default | {green}ML-DSA in TLS available from the 2026-10 update | {green}yes, by an administrator |
| [Android](/google/android/) | {grey}not documented for app TLS | {orange}ML-DSA in Keystore and Verified Boot announced for Android 17 | {grey}not documented |
| [YubiKey](/yubico/yubikey/) | {red}classical on YubiKey 5 | {orange}classical on YubiKey 5; ML-DSA key in beta | {plain}not applicable |

### Services

| Service | Key agreement | Authentication and signatures | Classical can be turned off |
|---|---|---|---|
| [Cloudflare visitor connections](/cloudflare/visitor-connections/) | {green}hybrid, default on every plan | {orange}classical certificates; Merkle Tree Certificates targeted for early 2027 | {red}no |
| [AWS service endpoints](/aws/tls-endpoints/) | {green}hybrid, default on the server side | {red}classical; no post-quantum certificates described | {grey}not documented |
| [GitHub SSH](/github/ssh/) | {green}hybrid, default; not in the GHE.com United States region | {red}classical host and user keys | {red}no |
| [GitHub HTTPS](/github/https/) | {red}no hybrid group offered (proof); nothing published | {red}classical certificates (proof) | {red}no setting |
| [GitHub webhooks](/github/webhooks/) | {green}hybrid offered by the delivery client (proof) | {plain}set by the receiving server | {plain}set by the receiving server |
| [Let's Encrypt](/lets-encrypt/) | {plain}not applicable | {orange}all keys classical; Merkle Tree Certificates aimed at early 2027 | {plain}not applicable |
| [Signal](/signal/) | {green}hybrid, PQXDH and SPQR | {red}classical | {red}no |
| [iMessage](/apple/imessage/) | {green}hybrid, PQ3 since iOS 17.4 | {red}classical, ECDSA P-256 | {grey}not documented |

## Where to start

- [Protocols](/protocols/) explains where PQC fits into TLS, SSH and others.
- [Algorithms](/algorithms/) has one page per algorithm, with its identifiers in each protocol.
- [Software](/software/) covers open source libraries, servers and clients.
- Vendor pages are listed below.

## Contributing

Anyone can edit. Use **Edit this page** on any page, or [start a new page](/contributing/new-page/). Edits are reviewed before they are published. Read the [editorial guidelines](/contributing/editorial-guidelines/) and the [style guide](/contributing/style-guide/) first.

## References

[^1]: NSA, "Immediate Actions to Push Toward Post-Quantum", PP-26-4956, December 2026. https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF (accessed 2026-12-05)
[^2]: ONCD, NSA and CISA, "Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities", 2026-12-02. https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities (accessed 2026-12-05)
[^3]: Anthropic, "Joint statement on transition to post-quantum cryptography", 2026-12-02. https://www.anthropic.com/news/joint-statement-post-quantum-cryptography (accessed 2026-12-05)
[^4]: NIST, "NIST Statement on Implications of Recent Research on Cryptographic Security", 2026-12-03. https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security (accessed 2026-12-05)
[^5]: Chrome Security Team, "Keeping HTTPS connections safe in Chrome", 2026-12-03. https://blog.google/security/keeping-https-connections-safe-in-chrome/ (accessed 2026-12-05)
[^6]: Anthropic, "Joint statement from Anthropic and OpenAI on recent advances in cryptography", 2026-12-05. https://www.anthropic.com/news/joint-statement-cryptography (accessed 2026-12-05)
