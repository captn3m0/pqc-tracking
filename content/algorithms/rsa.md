---
title: RSA
description: Classical public-key algorithm used for signatures and, in older protocols, key transport.
reviewed: 2026-12-05
---

## Summary

- RSA is a classical public-key algorithm. It is not post-quantum.
- It is used mainly for signatures: certificates, TLS handshakes, SSH keys, DNSSEC records and JSON Web Tokens.
- It can also encrypt a key to a recipient (key transport). TLS 1.3 "does not use RSA key transport".[^1]
- Its strength depends on the modulus size, so guidance about RSA is always about a size: 2048, 3072 or 4096 bits.
- CNSA 1.0 sets a "Minimum 3072-bit modulus" for RSA.[^2]

## What it does

RFC 8017 specifies two signature schemes, RSASSA-PSS and RSASSA-PKCS1-v1_5, and the encryption scheme RSAES-OAEP.[^3] Protocol identifiers say which scheme and hash are used; they do not usually say the key size, which has to be read from the key or certificate.

## Identifiers

| Protocol | Identifier | Reference |
|---|---|---|
| TLS signature scheme | `rsa_pss_rsae_sha256` (`0x0804`), `rsa_pss_rsae_sha384` (`0x0805`), `rsa_pss_rsae_sha512` (`0x0806`); `rsa_pkcs1_sha256` (`0x0401`) and siblings |[^4] |
| SSH public key algorithm | `rsa-sha2-256`, `rsa-sha2-512`; `ssh-rsa` is the SHA-1 form |[^5] |
| DNSSEC algorithm number | 8, `RSASHA256`; 10, `RSASHA512` |[^6] |
| JOSE `alg` | `RS256` (RSASSA-PKCS1-v1_5 with SHA-256), `PS256` (RSASSA-PSS) |[^7] |

In SSH, the three names use the same `ssh-rsa` key format; the name selects the hash used in the signature.[^5]

## Standards

- RFC 8017, PKCS #1: RSA Cryptography Specifications Version 2.2.[^3]
- FIPS 186-5, Digital Signature Standard, 2023-02-03.[^8]
- RFC 7518 for JOSE; RFC 9846 for TLS 1.3.

## Where it appears in guidance

- CNSA 1.0, as tabulated in the [NSA advisory of December 2026](/guidance/nsa-immediate-actions/): "Minimum 3072-bit modulus for all classification levels", for both key establishment and digital signatures.[^2]
- The same advisory, on roots of trust: "Verify the use of RSA 3K or P-384 as the base size for roots when updating infrastructure", with the footnote "2K may be required for legacy support in certain instances."[^2]
- RSA is not in the [CNSA 2.0](/guidance/cnsa-2.0/) table.[^2]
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
