---
title: ML-DSA
description: Post-quantum digital signature algorithm standardised in FIPS 204.
reviewed: 2026-12-05
---

## Summary

- ML-DSA is a digital signature algorithm. It is a post-quantum algorithm.
- It is specified by NIST in FIPS 204, published 2024-08-13.[^1]
- It has three parameter sets: ML-DSA-44, ML-DSA-65 and ML-DSA-87.[^2]
- Identifiers exist for X.509 certificates, TLS 1.3, JOSE and COSE, SSH and DNSSEC. Several of these are still defined by Internet-Drafts.
- It was previously known as CRYSTALS-Dilithium.

## What it does

ML-DSA produces and verifies signatures. It is used for authentication (proving who a peer is during a handshake) and for signatures that are stored (certificates, tokens, signed software, DNS records). It does not establish keys; see [ML-KEM](/algorithms/ml-kem/).

FIPS 204 describes it as "a set of algorithms that can be used to generate and verify digital signatures".[^1]

| Parameter set | Public key | Signature | Source |
|---|---|---|---|
| ML-DSA-44 | 1312 bytes | 2420 bytes |[^2][^3] |
| ML-DSA-65 | 1952 bytes | 3309 bytes |[^2][^11] |
| ML-DSA-87 | 2592 bytes | not confirmed for this page |[^2] |

## Identifiers

| Protocol | Identifier | Reference |
|---|---|---|
| X.509 (OID) | `id-ml-dsa-44` `2.16.840.1.101.3.4.3.17`, `id-ml-dsa-65` `2.16.840.1.101.3.4.3.18`, `id-ml-dsa-87` `2.16.840.1.101.3.4.3.19` |[^2] |
| TLS 1.3 signature scheme | `mldsa44` (`0x0904`), `mldsa65` (`0x0905`), `mldsa87` (`0x0906`) |[^4] |
| JOSE `alg` | `ML-DSA-44`, `ML-DSA-65`, `ML-DSA-87` |[^5] |
| COSE algorithm | `ML-DSA-44` (-48), `ML-DSA-65` (-49), `ML-DSA-87` (-50) |[^6] |
| SSH public key algorithm | `ssh-mldsa-44`, `ssh-mldsa-65`, `ssh-mldsa-87` |[^7] |
| DNSSEC algorithm number | 18, `MLDSA44` (ML-DSA-44 only) |[^8] |

The TLS registry lists the three ML-DSA signature schemes with Recommended set to `N`.[^4] The DNSSEC registry lists algorithm 18 against an Internet-Draft, with MAY for signing and validation.[^8]

Composite signatures that pair ML-DSA with a classical algorithm have their own identifiers. In SSH see [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/).

## Standards

- FIPS 204, Module-Lattice-Based Digital Signature Standard, 2024-08-13.[^1]
- RFC 9881 (October 2025, Standards Track) defines the algorithm identifiers for X.509 certificates and CRLs.[^2]
- RFC 9964 (May 2026, Standards Track) defines ML-DSA for JOSE and COSE.[^9]
- draft-ietf-tls-mldsa-06 (2026-09-11, intended status Informational) defines ML-DSA for authentication in TLS 1.3.[^10]
- draft-westerbaan-dnssec-mldsa-03 (2026-08-04) defines ML-DSA-44 for DNSSEC.[^3]

## Where it appears in guidance

- [CNSA 2.0](/guidance/cnsa-2.0/) lists ML-DSA-87 for digital signatures "for all classification levels".
- The [Chrome Root Program](/guidance/chrome-root-program/) testing page accepts only ML-DSA-44 keys for Merkle Tree Certificate cosigners, and says Chrome 150 supports ML-DSA in private PKI hierarchies.
- Chrome does not plan to add X.509 certificates containing post-quantum algorithms to its public root store; see [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/).

## References

[^1]: NIST, [FIPS 204: Module-Lattice-Based Digital Signature Standard](https://csrc.nist.gov/pubs/fips/204/final), published 2024-08-13. Accessed 2026-12-05.
[^2]: [RFC 9881](https://www.rfc-editor.org/rfc/rfc9881.html), Algorithm Identifiers for ML-DSA in the Internet X.509 PKI, October 2025. Accessed 2026-12-05.
[^3]: [draft-westerbaan-dnssec-mldsa-03](https://datatracker.ietf.org/doc/draft-westerbaan-dnssec-mldsa/03/), 2026-08-04, section 3: "An ML-DSA-44 public key consists of a 1312-octet value" and a signature "of a 2420-octet value". Accessed 2026-12-05.
[^4]: IANA, [TLS SignatureScheme registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-signaturescheme). Accessed 2026-12-05.
[^5]: IANA, [JSON Web Signature and Encryption Algorithms](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms). Accessed 2026-12-05.
[^6]: IANA, [COSE Algorithms](https://www.iana.org/assignments/cose/cose.xhtml#algorithms). Accessed 2026-12-05.
[^7]: IANA, [SSH Public Key Algorithm Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-19). Accessed 2026-12-05.
[^8]: IANA, [DNS Security Algorithm Numbers](https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xhtml). Accessed 2026-12-05.
[^9]: [RFC 9964](https://www.rfc-editor.org/rfc/rfc9964.html), ML-DSA for JOSE and COSE, May 2026. Accessed 2026-12-05.
[^10]: [draft-ietf-tls-mldsa-06](https://datatracker.ietf.org/doc/draft-ietf-tls-mldsa/06/), Use of ML-DSA in TLS 1.3, 2026-09-11. Accessed 2026-12-05.
[^11]: [draft-ietf-plants-merkle-tree-certs-09](https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/09/), 2026-12-02, section 1: "ML-DSA-65 uses 1,952 bytes per public key and 3,309 bytes per signature." Accessed 2026-12-05.
