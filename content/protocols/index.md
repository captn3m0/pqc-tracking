---
title: Protocols
description: Where post-quantum algorithms fit into each protocol.
reviewed: 2026-12-05
---

Each page explains which parts of the protocol use public-key cryptography, which post-quantum options are standardised for each part, and what remains unspecified.

| Protocol and function | State | Page |
|---|---|---|
| TLS key agreement | hybrid key agreement standardised (RFC 10024) | [TLS 1.3](/protocols/tls-1.3/) |
| TLS authentication | {orange}ML-DSA signature schemes defined in an Internet-Draft | [TLS 1.3](/protocols/tls-1.3/) |
| TLS certificates on the public web | draft (Merkle Tree Certificates) | [Web PKI](/protocols/web-pki/) |
| X.509 certificates outside the Web PKI | {green}standardised (ML-DSA RFC 9881, SLH-DSA RFC 9909, ML-KEM RFC 9935, composite ML-DSA RFC 10073); composite ML-KEM draft | [X.509 outside the Web PKI](/protocols/x509/) |
| SSH key exchange | hybrid key agreement standardised (RFC 9941, RFC 10042) | [SSH](/protocols/ssh/) |
| SSH host and user keys | draft (draft-ietf-sshm-composite-sigs-00) | [SSH](/protocols/ssh/) |
| IKEv2 key agreement | {orange}ML-KEM draft; multiple key exchanges standardised (RFC 9370) | [IKEv2 and IPsec](/protocols/ikev2/) |
| IKEv2 authentication | draft | [IKEv2 and IPsec](/protocols/ikev2/) |
| DKIM signatures | {orange}nothing standardised; drafts | [DKIM](/protocols/dkim/) |
| WebAuthn credential signatures | {orange}ML-DSA COSE identifiers registered (RFC 9964); not in the WebAuthn Level 3 text | [WebAuthn and FIDO](/protocols/webauthn/) |
| WireGuard handshake | {red}nothing standardised; optional pre-shared key | [WireGuard protocol](/protocols/wireguard/) |
| DNSSEC signatures | draft (ML-DSA-44, algorithm 18) | [DNSSEC](/protocols/dnssec/) |
| Wi-Fi WPA/WPA2-Personal and WEP | symmetric only; nothing to standardise for key establishment | [Wi-Fi link security](/protocols/wi-fi/) |
| Wi-Fi WPA3-Personal key establishment (SAE) | classical; no post-quantum group defined; IEEE P802.11bt in letter ballot | [Wi-Fi link security](/protocols/wi-fi/) |
| Wi-Fi Enterprise authentication (EAP-TLS) | draft (draft-ietf-emu-pqc-eap-tls) | [Wi-Fi link security](/protocols/wi-fi/) |
| RCS transport (client to operator or hub) | {red}SIP and MSRP over TLS (per Google); no post-quantum option specified in the documents read | [RCS messaging](/protocols/rcs/) |
| RCS end-to-end encryption | {red}MLS (RFC 9420) in GSMA RCC.16 v3.0; no post-quantum ciphersuite specified | [RCS messaging](/protocols/rcs/) |
| MLS ciphersuites | {orange}seven registered, all classical; hybrid ML-KEM ciphersuite draft with the IESG | [MLS](/protocols/mls/) |
| OpenVPN control channel | inherits TLS from the library | [OpenVPN protocol](/protocols/openvpn/) |
| JOSE and JWT signatures | {green}ML-DSA standardised (RFC 9964) | [JOSE and JWT](/protocols/jose/) |

The [isitpostquantum](https://github.com/hannob/isitpostquantum) project keeps a related overview of post-quantum support across protocols.
