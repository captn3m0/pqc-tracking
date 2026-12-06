---
title: IKEv2 and IPsec
description: Where post-quantum algorithms fit into IKEv2, the key exchange protocol for IPsec.
alternate_urls: /ipsec, /ike
---

IKEv2 is the protocol that sets up the keys for IPsec tunnels. It negotiates a key exchange method and authenticates the two peers.

[RFC 9370](https://www.rfc-editor.org/rfc/rfc9370.html) (May 2023, Standards Track) lets peers run more than one key exchange and combine them. [ML-KEM](/ml-kem/) has method numbers 35 to 37, defined by [draft-ietf-ipsecme-ikev2-mlkem-09](https://datatracker.ietf.org/doc/draft-ietf-ipsecme-ikev2-mlkem/09/), which is still a draft. Post-quantum signatures for authentication are also a draft, [draft-ietf-ipsecme-ikev2-pqc-auth-12](https://datatracker.ietf.org/doc/draft-ietf-ipsecme-ikev2-pqc-auth/), and so is [downgrade prevention](https://datatracker.ietf.org/doc/draft-ietf-ipsecme-ikev2-downgrade-prevention/). [RFC 8784](https://www.rfc-editor.org/rfc/rfc8784.html) (June 2020, Standards Track) takes another route: it mixes a pre-shared key into the exchange so it resists a quantum computer, without any post-quantum algorithm.

## Where public-key cryptography is used

Peers negotiate a Key Exchange Method (Transform Type 4, formerly the Diffie-Hellman group; [RFC 9370](https://www.rfc-editor.org/rfc/rfc9370.html) renamed the field and registry) and authenticate with signatures, usually X.509, or a pre-shared key. [Common classical methods](https://www.iana.org/assignments/ikev2-parameters/ikev2-parameters.xhtml#ikev2-parameters-8) are group 14 (2048-bit MODP), 19 and 20 (P-256 and P-384) and 31 (Curve25519).

## Post-quantum options

| Method | Number | Status |
|---|---|---|
| `ml-kem-512` | 35 | [draft-ietf-ipsecme-ikev2-mlkem-09](https://datatracker.ietf.org/doc/draft-ietf-ipsecme-ikev2-mlkem/09/) (2026-07-05) |
| `ml-kem-768` | 36 | {orange}same draft |
| `ml-kem-1024` | 37 | {orange}same draft |

Source: [IKEv2 Transform Type 4 - Key Exchange Method Transform IDs](https://www.iana.org/assignments/ikev2-parameters/ikev2-parameters.xhtml#ikev2-parameters-8), [draft-ietf-ipsecme-ikev2-mlkem-09](https://datatracker.ietf.org/doc/draft-ietf-ipsecme-ikev2-mlkem/09/). The draft "specifies how to use ML-KEM by itself or as an additional key exchange in IKEv2 along with a traditional key exchange".

- A hybrid in IKEv2 is a classical key exchange followed by one or more additional ones, using the `IKE_INTERMEDIATE` exchange from [RFC 9370](https://www.rfc-editor.org/rfc/rfc9370.html), not one combined method as in TLS; for example group 20 with `ml-kem-768`.
- The draft gives a practical reason to pair them: hybrid exchanges "prevent fragmentation of key exchanges with the high security parameters of ML-KEM which may not fit in common network packet payload sizes".
- **Pre-shared keys**: [RFC 8784](https://www.rfc-editor.org/rfc/rfc8784.html) describes "an extension of IKEv2 to allow it to be resistant to a quantum computer by using preshared keys"; it adds a symmetric secret and does not appear as an algorithm in a negotiation.
- **Peer authentication**: [draft-ietf-ipsecme-ikev2-pqc-auth-12](https://datatracker.ietf.org/doc/draft-ietf-ipsecme-ikev2-pqc-auth/) specifies "a generic mechanism for integrating post-quantum cryptographic (PQC) digital signature algorithms into the IKEv2 protocol", covering ML-DSA and SLH-DSA; the datatracker shows it in the RFC Editor queue (as of 2026-12-05).

## Downgrade and enforcement

- A peer enforces its choice through the proposals it sends and accepts; a responder that accepts both a classical-only and a hybrid proposal uses whichever the initiator proposes.
- [draft-ietf-ipsecme-ikev2-downgrade-prevention-08](https://datatracker.ietf.org/doc/draft-ietf-ipsecme-ikev2-downgrade-prevention/) defines an extension "in which the peers authenticate the full IKE_SA_INIT transcript"; its abstract says: "When both peers implement the extension and at least one relevant authentication credential is not compromised, this prevents certain downgrade attacks on IKEv2." The datatracker shows it in the RFC Editor queue (as of 2026-12-05).
