---
title: ECDSA P-256
description: Classical elliptic curve signatures and key agreement on the NIST P-256 curve.
---

P-256 (also `secp256r1`, `prime256v1` or `nistp256`) is an elliptic curve standardised by NIST, and ECDSA on it is specified in [FIPS 186-5](https://csrc.nist.gov/pubs/fips/186-5/final).[^11] It is used for signatures (ECDSA) and for key agreement (ECDH), with identifiers in TLS, SSH, IKEv2, DNSSEC, JOSE and COSE.

It is classical, so it is not post-quantum. It also serves as the classical half of the hybrid [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/). CNSA 1.0 names P-384, not P-256, for ECDH and ECDSA.[^2]

{: .target }
> 2027-03-15: Chrome intends to stop trusting certification authority keys that use ECDSA P-256.[^1]

## Identifiers

| Protocol | Identifier | Reference |
|---|---|---|
| Curve OID | `1.2.840.10045.3.1.7` (`nistp256`, `secp256r1`) |[^3] |
| TLS supported group | `secp256r1`, 23 |[^4] |
| TLS signature scheme | `ecdsa_secp256r1_sha256`, `0x0403` |[^5] |
| SSH key exchange | `ecdh-sha2-nistp256` |[^6] |
| SSH public key algorithm | `ecdsa-sha2-nistp256` |[^3] |
| IKEv2 key exchange method | 19, "256-bit random ECP group" |[^7] |
| DNSSEC algorithm number | 13, `ECDSAP256SHA256` |[^8] |
| JOSE `alg` | `ES256` |[^9] |
| COSE algorithm | `ESP256` (-9); `ES256` (-7) is marked deprecated |[^10] |

Standards: FIPS 186-5 (2023-02-03, superseding FIPS 186-4);[^11] RFC 5656 (SSH), RFC 6605 (DNSSEC), RFC 7518 (JOSE), RFC 9846 (TLS 1.3).

## Guidance

- [Chrome Root Program](https://blog.google/security/keeping-https-connections-safe-in-chrome/): the same post encourages site operators "to migrate their own server's keys away from ECDSA P-256".[^1]
- [NSA advisory of December 2026](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF): the inventory step gives "elliptic curves other than P-384 or P-521 for ECDH or ECDSA" as not approved in CNSA 2.0 or CNSA 1.0, without naming P-256; CNSA 1.0 says "Use Curve P-384 for all classification levels".[^2]
- Registry status as of 2026-12-05: DNSSEC algorithm 13 is RECOMMENDED for signing and MUST implement;[^8] JOSE `ES256` is "Recommended+".[^9]

## References

[^1]: Google, [Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/), 2026-12-03. Accessed 2026-12-05.
[^2]: NSA, [Immediate Actions to Push Toward Post-Quantum](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF), PP-26-4956, December 2026, section 1 and Appendix Table II. Accessed 2026-12-05.
[^3]: [RFC 5656](https://www.rfc-editor.org/rfc/rfc5656.html), Elliptic Curve Algorithm Integration in the Secure Shell Transport Layer, December 2009, sections 3.1 and 10.1. Accessed 2026-12-05.
[^4]: IANA, [TLS Supported Groups registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-parameters-8). Accessed 2026-12-05.
[^5]: IANA, [TLS SignatureScheme registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-signaturescheme). Accessed 2026-12-05.
[^6]: IANA, [SSH Key Exchange Method Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-16). Accessed 2026-12-05.
[^7]: IANA, [IKEv2 Transform Type 4 - Key Exchange Method Transform IDs](https://www.iana.org/assignments/ikev2-parameters/ikev2-parameters.xhtml#ikev2-parameters-8). Accessed 2026-12-05.
[^8]: IANA, [DNS Security Algorithm Numbers](https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xhtml). Accessed 2026-12-05.
[^9]: IANA, [JSON Web Signature and Encryption Algorithms](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms). Accessed 2026-12-05.
[^10]: IANA, [COSE Algorithms](https://www.iana.org/assignments/cose/cose.xhtml#algorithms). Accessed 2026-12-05.
[^11]: NIST, [FIPS 186-5: Digital Signature Standard (DSS)](https://csrc.nist.gov/pubs/fips/186-5/final), published 2023-02-03. Accessed 2026-12-05.
