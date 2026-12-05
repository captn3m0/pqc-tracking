---
title: ML-KEM
description: Post-quantum key encapsulation mechanism standardised in FIPS 203.
---

ML-KEM (previously CRYSTALS-Kyber) is a key encapsulation mechanism used for key agreement, specified by NIST in [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final), published 2024-08-13.[^1] It has three parameter sets: ML-KEM-512, ML-KEM-768 and ML-KEM-1024.[^1] It does not sign or authenticate; for that see [ML-DSA](/algorithms/ml-dsa/).

ML-KEM is post-quantum. In deployed protocols it mostly appears in a hybrid with a classical elliptic curve exchange, such as [X25519MLKEM768](/algorithms/x25519mlkem768/) in TLS 1.3 and [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) in SSH. Pre-standard "Kyber" code points are not compatible with ML-KEM and are marked obsolete in the TLS registry.[^2]

## Sizes

FIPS 203 lists the parameter sets "in order of increasing security strength and decreasing performance".[^1] Sizes are the ML-KEM parts of the hybrid shares in RFC 10024.[^3]

| Parameter set | Encapsulation key | Ciphertext |
|---|---|---|
| ML-KEM-768 | 1184 bytes | 1088 bytes |
| ML-KEM-1024 | 1568 bytes | 1568 bytes |

## Identifiers

Pure ML-KEM, without a classical component:

| Protocol | Identifier | Reference |
|---|---|---|
| TLS 1.3 supported group | `MLKEM512` (512, `0x0200`), `MLKEM768` (513, `0x0201`), `MLKEM1024` (514, `0x0202`) |[^2][^4] |
| IKEv2 key exchange method | `ml-kem-512` (35), `ml-kem-768` (36), `ml-kem-1024` (37) |[^5] |
| SSH key exchange | `mlkem512-sha256`, `mlkem768-sha256`, `mlkem1024-sha384` |[^6] |

- The TLS registry lists the three pure groups with Recommended set to `N`.[^2]
- The pure SSH names are registered against an individual Internet-Draft with status MAY.[^6]

Hybrids containing ML-KEM:

- TLS 1.3: [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/), [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/)
- SSH: [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/)

## Standards

FIPS 203, 2024-08-13;[^1] draft-ietf-tls-mlkem-10 (2026-09-02, Informational) for pure TLS 1.3 groups;[^4] RFC 10024 for TLS 1.3 hybrids;[^3] draft-ietf-ipsecme-ikev2-mlkem-09 (2026-07-05) for IKEv2.[^7]

## Where it appears in guidance

- [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) lists ML-KEM-1024 for key establishment "for all classification levels".
- The [NSA advisory of December 2026](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) points to [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html) for hybrid key exchange in TLS.
- The [Chrome Root Program](https://blog.google/security/keeping-https-connections-safe-in-chrome/) post of 2026-12-03 encourages site operators to adopt hybrid ML-KEM key agreement.

## References

[^1]: NIST, [FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard](https://csrc.nist.gov/pubs/fips/203/final), published 2024-08-13. Accessed 2026-12-05.
[^2]: IANA, [TLS Supported Groups registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-parameters-8). Accessed 2026-12-05.
[^3]: [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html), Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3, August 2026, sections 4.1 and 4.2. Accessed 2026-12-05.
[^4]: [draft-ietf-tls-mlkem-10](https://datatracker.ietf.org/doc/draft-ietf-tls-mlkem/10/), ML-KEM Post-Quantum Key Agreement for TLS 1.3, 2026-09-02. Accessed 2026-12-05.
[^5]: IANA, [IKEv2 Transform Type 4 - Key Exchange Method Transform IDs](https://www.iana.org/assignments/ikev2-parameters/ikev2-parameters.xhtml#ikev2-parameters-8). Accessed 2026-12-05.
[^6]: IANA, [SSH Key Exchange Method Names](https://www.iana.org/assignments/ssh-parameters/ssh-parameters.xhtml#ssh-parameters-16). Accessed 2026-12-05.
[^7]: [draft-ietf-ipsecme-ikev2-mlkem-09](https://datatracker.ietf.org/doc/draft-ietf-ipsecme-ikev2-mlkem/09/), Post-quantum Key Exchange with ML-KEM in IKEv2, 2026-07-05. Accessed 2026-12-05.
