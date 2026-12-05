---
title: RSA
description: Classical public-key algorithm used for signatures and, in older protocols, key transport.
---

RSA is a public-key algorithm specified in [RFC 8017](https://www.rfc-editor.org/rfc/rfc8017.html) (PKCS #1). It is used mainly for signatures on certificates, TLS handshakes, SSH keys, DNSSEC records and JSON Web Tokens, and it can also encrypt a key to a recipient, although TLS 1.3 "does not use RSA key transport".[^1]

RSA is classical, so it is not post-quantum. Guidance about it is always about a modulus size (2048, 3072 or 4096 bits), and CNSA 1.0 sets a "Minimum 3072-bit modulus".[^2] It is not in the [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) table.[^2]

## Identifiers

| Protocol | Identifier | Reference |
|---|---|---|
| TLS signature scheme | `rsa_pss_rsae_sha256` (`0x0804`), `rsa_pss_rsae_sha384` (`0x0805`), `rsa_pss_rsae_sha512` (`0x0806`); `rsa_pkcs1_sha256` (`0x0401`) and siblings |[^4] |
| SSH public key algorithm | `rsa-sha2-256`, `rsa-sha2-512`; `ssh-rsa` is the SHA-1 form |[^5] |
| DNSSEC algorithm number | 8, `RSASHA256`; 10, `RSASHA512` |[^6] |
| JOSE `alg` | `RS256` (RSASSA-PKCS1-v1_5 with SHA-256), `PS256` (RSASSA-PSS) |[^7] |

- Standards: RFC 8017 (PKCS #1 v2.2: RSASSA-PSS, RSASSA-PKCS1-v1_5, RSAES-OAEP)[^3] and FIPS 186-5 (2023-02-03).[^8]
- Identifiers give the scheme and hash, not usually the key size, which has to be read from the key or certificate.
- In SSH, the three names use the same `ssh-rsa` key format; the name selects the signature hash.[^5]

## Where it appears in guidance

- CNSA 1.0, as tabulated in the [NSA advisory of December 2026](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF): "Minimum 3072-bit modulus for all classification levels", for both key establishment and digital signatures.[^2]
- The same advisory, on roots of trust: "Verify the use of RSA 3K or P-384 as the base size for roots when updating infrastructure", with the footnote "2K may be required for legacy support in certain instances."[^2]
- The IANA JOSE registry lists `RS256` as "Recommended" (as of 2026-12-05).[^7]
- The IANA DNSSEC registry lists algorithm 8 as RECOMMENDED for signing and MUST implement (as of 2026-12-05).[^6]

## References

[^1]: [RFC 9846](https://www.rfc-editor.org/rfc/rfc9846.html), The Transport Layer Security (TLS) Protocol Version 1.3, July 2026, Appendix F. Accessed 2026-12-05.
[^2]: NSA, [Immediate Actions to Push Toward Post-Quantum](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF), PP-26-4956, December 2026, section 3 and Appendix Table II. Accessed 2026-12-05.
[^3]: [RFC 8017](https://www.rfc-editor.org/rfc/rfc8017.html), PKCS #1: RSA Cryptography Specifications Version 2.2. Accessed 2026-12-05.
[^4]: IANA, [TLS SignatureScheme registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-signaturescheme). Accessed 2026-12-05.
[^5]: IANA, [SSH Public Key Algorithm Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-19). Accessed 2026-12-05.
[^6]: IANA, [DNS Security Algorithm Numbers](https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xhtml). Accessed 2026-12-05.
[^7]: IANA, [JSON Web Signature and Encryption Algorithms](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms). Accessed 2026-12-05.
[^8]: NIST, [FIPS 186-5: Digital Signature Standard (DSS)](https://csrc.nist.gov/pubs/fips/186-5/final), published 2023-02-03. Accessed 2026-12-05.
