---
title: SLH-DSA
description: Stateless hash-based post-quantum signature algorithm standardised in FIPS 205.
---

SLH-DSA is a hash-based digital signature algorithm, specified by NIST in [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final), published 2024-08-13, and "based on SPHINCS+".[^1]

It is post-quantum and is used as a pure algorithm, with no classical half. X.509 identifiers are defined for twelve parameter sets in RFC 9909.[^2] It is not part of [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF), which lists [ML-DSA](/algorithms/ml-dsa/) for general signatures.

## Identifiers

| Protocol | Identifier | Reference |
|---|---|---|
| X.509 (OID; RFC 9909, December 2025, Standards Track) | `id-slh-dsa-sha2-128s` through `id-slh-dsa-shake-256f`, `2.16.840.1.101.3.4.3.20` to `2.16.840.1.101.3.4.3.31` |[^2] |
| TLS 1.3 signature scheme | `slhdsa_sha2_128s` (`0x0911`) through `slhdsa_shake_256f` (`0x091C`) |[^3] |

- The twelve parameter sets are SHA-2 and SHAKE variants at three sizes (128, 192, 256), each in a small-signature (`s`) and a fast (`f`) form.[^2]
- The TLS code points are registered against the individual Internet-Draft `draft-reddy-tls-slhdsa-01`, with Recommended set to `N`.[^3]
- No SLH-DSA entries were found in the SSH public key, JOSE, COSE or DNSSEC registries (checked 2026-12-05).[^4][^5][^6][^7]

## Where it appears in guidance

The CNSA 2.0 table in the [NSA advisory of December 2026](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) does not list SLH-DSA. For hash-based signatures it lists the stateful schemes LMS and XMSS, for signing firmware and software.

## References

[^1]: NIST, [FIPS 205: Stateless Hash-Based Digital Signature Standard](https://csrc.nist.gov/pubs/fips/205/final), published 2024-08-13. Accessed 2026-12-05.
[^2]: [RFC 9909](https://www.rfc-editor.org/rfc/rfc9909.html), Algorithm Identifiers for SLH-DSA in the Internet X.509 PKI, December 2025, section 3. Accessed 2026-12-05.
[^3]: IANA, [TLS SignatureScheme registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-signaturescheme). Accessed 2026-12-05.
[^4]: IANA, [SSH Public Key Algorithm Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-19). Accessed 2026-12-05.
[^5]: IANA, [JSON Web Signature and Encryption Algorithms](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms). Accessed 2026-12-05.
[^6]: IANA, [COSE Algorithms](https://www.iana.org/assignments/cose/cose.xhtml#algorithms). Accessed 2026-12-05.
[^7]: IANA, [DNS Security Algorithm Numbers](https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xhtml). Accessed 2026-12-05.
