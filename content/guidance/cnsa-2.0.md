---
title: CNSA 2.0
description: The NSA algorithm suite for US national security systems, and its TLS profile.
reviewed: 2026-12-05
---

## Summary

- The Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) is set by the NSA through Committee on National Security Systems policy and is, in the NSA's words, "the suite of post-quantum cryptography (PQC) approved for national security systems (NSS)".[^1]
- For public-key cryptography it names [ML-KEM-1024](/algorithms/ml-kem/) for key establishment and [ML-DSA-87](/algorithms/ml-dsa/) for signatures.[^1]
- Its TLS 1.3 profile, an Internet-Draft, permits only those two and no hybrids.[^2]
- Its predecessor, CNSA 1.0 (CNSS Policy 15, October 2016), is classical, with ECDH and ECDSA on "Curve P-384" and a "Minimum 3072-bit modulus" for Diffie-Hellman and [RSA](/algorithms/rsa/); the advisory presents it as an interim option where CNSA 2.0 is not yet possible.[^1]
- The NSA's own CNSA 2.0 FAQ could not be retrieved on 2026-12-05, so its transition timeline is not reproduced here.

{: .guidance }
> A CNSA-compliant TLS connection offers and accepts only the group `MLKEM1024` (`0x0202`) and the signature scheme `mldsa87` (`0x0906`), over TLS 1.3.[^2]

## Scope

- It applies to US national security systems; the algorithm table is reproduced in the NSA advisory of December 2026 "from CNSS Policy 15 (March 2025)".[^1]
- The TLS profile draft adds that the profile "is also appropriate for all other US Government systems that process high-value information, and is made publicly available for use by developers and operators of these and any other system deployments".[^2]
- It is not a requirement on commercial products in general; vendors refer to it when selling to US government customers.

## What it says

### Algorithms

From Table I of the NSA advisory:[^1]

| Algorithm | Function | Parameters |
|---|---|---|
| AES | Symmetric encryption | 256-bit keys |
| ML-KEM | Key establishment | ML-KEM-1024 |
| ML-DSA | Digital signatures "in any use case, including signing firmware and software" | ML-DSA-87 |
| SHA | Hashing | SHA-384 or SHA-512 |
| LMS and XMSS | Signing firmware and software only | All parameters approved; LMS SHA-256/192 recommended |
| SHA-3 | Internal hardware functionality only | SHA3-384 or SHA3-512 |

Not in the table: any elliptic curve algorithm, RSA, ML-KEM-768, ML-DSA-44, ML-DSA-65 and [SLH-DSA](/algorithms/slh-dsa/).

### TLS 1.3 profile

- draft-becker-cnsa2-tls-profile-06, dated 2026-10-30 (expires 2027-05-03), by A. Becker and M. Jenkins (NSA): an individual submission, intended status Informational; the datatracker notes it "is not endorsed by the IETF and has no formal standing" and shows it sent to the RFC Editor with status "blocked: Stream Hold" (as of 2026-12-05).[^2][^3]

Requirements for a CNSA-compliant connection:[^2]

- **Version**: "CNSA TLS clients and servers MUST negotiate TLS version 1.3". "Any connection negotiated to TLS version 1.2 or lower cannot be CNSA compliant."
- **Key establishment**: the group `MLKEM1024` (`0x0202`). "Any algorithm other than ML-KEM-1024 offered by the client MUST NOT be accepted by a CNSA TLS server establishing a CNSA-compliant connection."
- **Signatures**: the scheme `mldsa87` (`0x0906`). "Any signature algorithm values offered other than ML-DSA-87 MUST NOT be accepted by a CNSA TLS server establishing a CNSA-compliant connection."
- **Mixed environments**: "Compliant clients and servers MUST be configured such that CNSA compliance is preferred even if it is not intended or expected." Where interoperability with non-compliant peers is not intended, "the session MUST fail if any aspect of CNSA compliance is not achieved".

The draft does not mention hybrid key exchange, so the groups in [RFC 10024](/guidance/rfc-10024/), including [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/), are not CNSA 2.0 compliant under this profile.

### Relation to hybrids in the December 2026 advisory

The [NSA advisory of December 2026](/guidance/nsa-immediate-actions/) says: "If needing a hybrid key exchange, configure according to IETF RFC 10024 specifications."[^1] The TLS profile draft, dated five weeks earlier, permits only pure ML-KEM-1024.[^2] The advisory lists interim actions and the profile defines compliance; neither refers to the other on this point.

## References

[^1]: National Security Agency, [Immediate Actions to Push Toward Post-Quantum](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF), PP-26-4956, December 2026, footnote 1 and Appendix. Accessed 2026-12-05.
[^2]: [draft-becker-cnsa2-tls-profile-06](https://datatracker.ietf.org/doc/draft-becker-cnsa2-tls-profile/06/), Commercial National Security Algorithm (CNSA) Suite 2.0 Profile for TLS 1.3, 2026-10-30, sections 1, 5, 6 and 7. Accessed 2026-12-05.
[^3]: IETF Datatracker, [draft-becker-cnsa2-tls-profile](https://datatracker.ietf.org/doc/draft-becker-cnsa2-tls-profile/). Accessed 2026-12-05.
