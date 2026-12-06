---
title: Protocols
description: Where post-quantum algorithms fit into each protocol.
---

Each page explains which parts of the protocol use public-key cryptography, which post-quantum options are standardised for each part, and what remains unspecified.

| Protocol and function | State | Page |
|---|---|---|
| TLS key agreement | hybrid key agreement standardised (RFC 10024) | [TLS 1.3](/tls-1.3/) |
| TLS authentication | {orange}ML-DSA signature schemes defined in an Internet-Draft | [TLS 1.3](/tls-1.3/) |
| TLS certificates on the public web | draft (Merkle Tree Certificates) | [Web PKI](/web-pki/) |
| X.509 certificates outside the Web PKI | {green}standardised (ML-DSA RFC 9881, SLH-DSA RFC 9909, ML-KEM RFC 9935, composite ML-DSA RFC 10073); composite ML-KEM draft | [X.509 outside the Web PKI](/x509/) |
| SSH key exchange | hybrid key agreement standardised (RFC 9941, RFC 10042) | [SSH](/ssh/) |
| SSH host and user keys | draft (draft-ietf-sshm-composite-sigs-00) | [SSH](/ssh/) |
| IKEv2 key agreement | {orange}ML-KEM draft; multiple key exchanges standardised (RFC 9370) | [IKEv2 and IPsec](/ikev2/) |
| IKEv2 authentication | draft | [IKEv2 and IPsec](/ikev2/) |
| DKIM signatures | {orange}nothing standardised; drafts | [DKIM](/dkim/) |
| WebAuthn credential signatures | {orange}ML-DSA COSE identifiers registered (RFC 9964); not in the WebAuthn Level 3 text | [WebAuthn and FIDO](/webauthn/) |
| WireGuard handshake | {red}nothing standardised; optional pre-shared key | [WireGuard protocol](/wireguard-protocol/) |
| DNSSEC signatures | draft (ML-DSA-44, algorithm 18) | [DNSSEC](/dnssec/) |
| Wi-Fi WPA/WPA2-Personal and WEP | symmetric only; nothing to standardise for key establishment | [Wi-Fi link security](/wi-fi/) |
| Wi-Fi WPA3-Personal key establishment (SAE) | classical; no post-quantum group defined; IEEE P802.11bt in letter ballot | [Wi-Fi link security](/wi-fi/) |
| Wi-Fi Enterprise authentication (EAP-TLS) | draft (draft-ietf-emu-pqc-eap-tls) | [Wi-Fi link security](/wi-fi/) |
| RCS transport (client to operator or hub) | {red}SIP and MSRP over TLS (per Google); no post-quantum option specified in the documents read | [RCS messaging](/rcs/) |
| RCS end-to-end encryption | {red}MLS (RFC 9420) in GSMA RCC.16 v3.0; no post-quantum ciphersuite specified | [RCS messaging](/rcs/) |
| MLS ciphersuites | {orange}seven registered, all classical; hybrid ML-KEM ciphersuite draft with the IESG | [MLS](/mls/) |
| OpenVPN control channel | inherits TLS from the library | [OpenVPN protocol](/openvpn-protocol/) |
| JOSE and JWT signatures | {green}ML-DSA standardised (RFC 9964) | [JOSE and JWT](/jose/) |
| HPKE key encapsulation | {orange}ML-KEM and hybrid KEMs registered; specification is an Internet-Draft | [HPKE](/hpke/) |
| Noise handshakes | {red}classical; no KEM in the framework | [Noise](/noise/) |
| Kerberos certificate login (PKINIT) | {orange}ML-KEM draft | [Kerberos](/kerberos/) |
| S/MIME and CMS encryption and signatures | {green}standardised (ML-KEM RFC 9936, ML-DSA RFC 9882, SLH-DSA RFC 9814) | [S/MIME and CMS](/smime/) |
| XML Signature and XML Encryption | {orange}identifiers in an individual Internet-Draft | [XML Signature](/xml-dsig/) |
| PDF signatures (PAdES) | {orange}CMS algorithms standardised; PDF specification update in progress | [PDF signatures](/pdf-signatures/) |
| SAML assertions | {red}nothing standardised; depends on XML Signature | [SAML](/saml/) |
| OCSP responses | {grey}nothing published; OCSP is being phased out | [OCSP](/ocsp/) |
| Certificate revocation lists | {green}standardised (ML-DSA RFC 9881, SLH-DSA RFC 9909) | [CRLs](/crl/) |
| Certificate Transparency log signatures | {red}nothing published; Chrome's policy keeps post-quantum chains out of logs | [Certificate Transparency](/certificate-transparency/) |
| UEFI signature databases | {orange}ML-DSA proposed for UEFI 2.12, not published | [UEFI](/uefi/) |
| Secure Boot chain | {red}classical; Linux kernel modules can use ML-DSA | [Secure Boot](/secure-boot/) |

The [isitpostquantum](https://github.com/hannob/isitpostquantum) project keeps a related overview of post-quantum support across protocols.
