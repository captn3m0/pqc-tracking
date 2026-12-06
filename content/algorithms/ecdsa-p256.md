---
title: ECDSA P-256
description: Classical elliptic curve signatures and key agreement on the NIST P-256 curve.
alternate_urls: /p-256, /p256, /prime256v1, /secp256r1, /nistp256, /ecdsa
---

P-256 (also `secp256r1`, `prime256v1` or `nistp256`) is an elliptic curve standardised by NIST, and ECDSA on it is specified in [FIPS 186-5](https://csrc.nist.gov/pubs/fips/186-5/final). It is used for signatures (ECDSA) and for key agreement (ECDH), with identifiers in TLS, SSH, IKEv2, DNSSEC, JOSE and COSE.

It is classical, so it is not post-quantum. It also serves as the classical half of the hybrid [SecP256r1MLKEM768](/secp256r1mlkem768/). [CNSA 1.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) names P-384, not P-256, for ECDH and ECDSA.

{: .target }
> 2027-03-15: [Chrome intends](https://blog.google/security/keeping-https-connections-safe-in-chrome/) to stop trusting certification authority keys that use ECDSA P-256.

## Identifiers

| Protocol | Identifier | Reference |
|---|---|---|
| Curve OID | `1.2.840.10045.3.1.7` (`nistp256`, `secp256r1`) | [RFC 5656](https://www.rfc-editor.org/rfc/rfc5656.html) |
| TLS supported group | `secp256r1`, 23 | [IANA TLS Supported Groups registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-parameters-8) |
| TLS signature scheme | `ecdsa_secp256r1_sha256`, `0x0403` | [IANA TLS SignatureScheme registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-signaturescheme) |
| SSH key exchange | `ecdh-sha2-nistp256` | [IANA SSH Key Exchange Method Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-16) |
| SSH public key algorithm | `ecdsa-sha2-nistp256` | [RFC 5656](https://www.rfc-editor.org/rfc/rfc5656.html) |
| IKEv2 key exchange method | 19, "256-bit random ECP group" | [IKEv2 Transform Type 4 - Key Exchange Method Transform IDs](https://www.iana.org/assignments/ikev2-parameters/ikev2-parameters.xhtml#ikev2-parameters-8) |
| DNSSEC algorithm number | 13, `ECDSAP256SHA256` | [IANA DNS Security Algorithm Numbers](https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xhtml) |
| JOSE `alg` | `ES256` | [JSON Web Signature and Encryption Algorithms](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms) |
| COSE algorithm | `ESP256` (-9); `ES256` (-7) is marked deprecated | [IANA COSE Algorithms](https://www.iana.org/assignments/cose/cose.xhtml#algorithms) |

Standards: [FIPS 186-5](https://csrc.nist.gov/pubs/fips/186-5/final) (2023-02-03, superseding FIPS 186-4); RFC 5656 (SSH), RFC 6605 (DNSSEC), RFC 7518 (JOSE), RFC 9846 (TLS 1.3).

## Guidance

- [Chrome Root Program](https://blog.google/security/keeping-https-connections-safe-in-chrome/): the same post encourages site operators "to migrate their own server's keys away from ECDSA P-256".
- [NSA advisory of December 2026](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF): the inventory step gives "elliptic curves other than P-384 or P-521 for ECDH or ECDSA" as not approved in CNSA 2.0 or CNSA 1.0, without naming P-256; CNSA 1.0 says "Use Curve P-384 for all classification levels".
- Registry status as of 2026-12-05: [DNSSEC algorithm 13](https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xhtml) is RECOMMENDED for signing and MUST implement; [JOSE `ES256`](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms) is "Recommended+".
