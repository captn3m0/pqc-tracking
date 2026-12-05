---
title: SecP384r1MLKEM1024
description: Hybrid key agreement for TLS 1.3 combining P-384 ECDH and ML-KEM-1024.
---

SecP384r1MLKEM1024 is a key agreement group for [TLS 1.3](/protocols/tls-1.3/) that combines ECDH on P-384 with [ML-KEM-1024](/algorithms/ml-kem/). It is defined in [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html) (August 2026, Standards Track).[^1]

It is hybrid. Its TLS code point is 4589 (`0x11ED`), listed with Recommended set to `N`.[^2] Both components use the sizes that CNSA 1.0 (P-384) and CNSA 2.0 (ML-KEM-1024) name, but the CNSA 2.0 TLS profile draft does not permit any hybrid.[^5]

## Construction

The elliptic curve part is placed first, as in [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/); RFC 10024 says the ECDHE implementation is the one that must be FIPS-certified.[^1]

| Item | Size | Composition |
|---|---|---|
| Client share | 1665 bytes | secp384r1 share (97) then ML-KEM-1024 encapsulation key (1568) |
| Server share | 1665 bytes | secp384r1 share (97) then ML-KEM-1024 ciphertext (1568) |
| Shared secret | 80 bytes | ECDHE secret (48) then ML-KEM secret (32) |

## Identifiers

| Protocol | Identifier | Reference |
|---|---|---|
| TLS 1.3 supported group | `SecP384r1MLKEM1024`, 4589 (`0x11ED`) |[^2] |
| SSH key exchange (separate construction) | `mlkem1024nistp384-sha384` (RFC 10042, August 2026, Informational)[^4] |[^3] |

## Where it appears in guidance

- The [NSA advisory of December 2026](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) points to RFC 10024 for hybrid key exchange without naming a group.
- The [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) TLS profile draft requires pure ML-KEM-1024 and says "Any algorithm other than ML-KEM-1024 offered by the client MUST NOT be accepted by a CNSA TLS server establishing a CNSA-compliant connection."[^5]

## References

[^1]: [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html), August 2026, sections 4 and 5. Accessed 2026-12-05.
[^2]: IANA, [TLS Supported Groups registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-parameters-8). Accessed 2026-12-05.
[^3]: IANA, [SSH Key Exchange Method Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-16). Accessed 2026-12-05.
[^4]: [RFC 10042](https://www.rfc-editor.org/rfc/rfc10042.html), August 2026. Accessed 2026-12-05.
[^5]: [draft-becker-cnsa2-tls-profile-06](https://datatracker.ietf.org/doc/draft-becker-cnsa2-tls-profile/06/), 2026-10-30, section 7.2.1. Accessed 2026-12-05.
