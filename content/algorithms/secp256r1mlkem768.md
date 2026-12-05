---
title: SecP256r1MLKEM768
description: Hybrid key agreement for TLS 1.3 combining P-256 ECDH and ML-KEM-768.
---

SecP256r1MLKEM768 is a key agreement group for [TLS 1.3](/protocols/tls-1.3/) that combines ECDH on P-256 (see [ECDSA P-256](/algorithms/ecdsa-p256/)) with [ML-KEM-768](/algorithms/ml-kem/). It is defined in [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html) (August 2026, Standards Track).[^1]

It is hybrid. Its TLS code point is 4587 (`0x11EB`), listed with Recommended set to `N`.[^2] Products with a FIPS mode sometimes offer it where others offer [X25519MLKEM768](/algorithms/x25519mlkem768/).

## Construction

The elliptic curve part is placed first.

| Item | Size | Composition |
|---|---|---|
| Client share | 1249 bytes | secp256r1 share (65) then ML-KEM-768 encapsulation key (1184) |
| Server share | 1153 bytes | secp256r1 share (65) then ML-KEM-768 ciphertext (1088) |
| Shared secret | 64 bytes | ECDHE secret (32) then ML-KEM secret (32) |

RFC 10024 explains the ordering: NIST SP 800-56C approves key derivation from two secrets "with the condition that the first one is computed by a FIPS-approved key-establishment scheme". It continues: "for SecP256r1MLKEM768 and SecP384r1MLKEM1024, the ECDHE implementation must be certified, whereas the ML-KEM implementation does not require certification".[^1]

## Identifiers

| Protocol | Identifier | Reference |
|---|---|---|
| TLS 1.3 supported group | `SecP256r1MLKEM768`, 4587 (`0x11EB`) |[^2] |
| SSH key exchange (separate construction) | `mlkem768nistp256-sha256` (RFC 10042, August 2026, Informational)[^4] |[^3] |

The pre-standard group `SecP256r1Kyber768Draft00` (25498) is marked obsolete in the registry.[^2]

## Where it appears in guidance

The [NSA advisory of December 2026](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) points to RFC 10024 for hybrid key exchange without naming a group. Its inventory step lists "elliptic curves other than P-384 or P-521 for ECDH or ECDSA" among algorithms not approved in CNSA 2.0 or CNSA 1.0; it does not say how that applies to the P-256 component here.

## References

[^1]: [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html), August 2026, sections 4 and 5. Accessed 2026-12-05.
[^2]: IANA, [TLS Supported Groups registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-parameters-8). Accessed 2026-12-05.
[^3]: IANA, [SSH Key Exchange Method Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-16). Accessed 2026-12-05.
[^4]: [RFC 10042](https://www.rfc-editor.org/rfc/rfc10042.html), PQ/T Hybrid Key Exchange with ML-KEM for Use in SSH, August 2026. Accessed 2026-12-05.
