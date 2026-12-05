---
title: Messaging Layer Security (MLS)
description: The ciphersuites registered for MLS (RFC 9420) and the state of post-quantum and hybrid ciphersuite drafts.
reviewed: 2026-12-05
---

## Summary

- MLS is RFC 9420 (Standards Track, July 2023); its mandatory-to-implement ciphersuite is `MLS_128_DHKEMX25519_AES128GCM_SHA256_Ed25519`.[^1]
- The IANA registry lists seven ciphersuites (0x0001 to 0x0007), all classical; none is post-quantum or hybrid (checked 2026-12-05).[^2]
- `draft-ietf-mls-pq-ciphersuites-08` defines ML-KEM and hybrid ML-KEM ciphersuites and is with the IESG; it is not an RFC and nothing is registered from it yet.[^3][^4]
- `draft-ietf-mls-combiner-02` (amortized PQ combiner) is expired on the datatracker.[^5][^6]

{: .blocked }
> No post-quantum or hybrid MLS ciphersuite can be negotiated from the registry until the ciphersuite draft is published and registered (checked 2026-12-05).[^2][^3]

## Registered ciphersuites

| Value | Name | Kind |
|---|---|---|
| 0x0001 | `MLS_128_DHKEMX25519_AES128GCM_SHA256_Ed25519` | classical, [X25519](/algorithms/x25519/), [Ed25519](/algorithms/ed25519/) |
| 0x0002 | `MLS_128_DHKEMP256_AES128GCM_SHA256_P256` | classical, P-256 |
| 0x0003 | `MLS_128_DHKEMX25519_CHACHA20POLY1305_SHA256_Ed25519` | classical |
| 0x0004 | `MLS_256_DHKEMX448_AES256GCM_SHA512_Ed448` | classical |
| 0x0005 | `MLS_256_DHKEMP521_AES256GCM_SHA512_P521` | classical |
| 0x0006 | `MLS_256_DHKEMX448_CHACHA20POLY1305_SHA512_Ed448` | classical |
| 0x0007 | `MLS_256_DHKEMP384_AES256GCM_SHA384_P384` | classical |

- Source: IANA CSV, each "Recommended: Y", reference RFC 9420; the rest of the table is GREASE values and 0xF000-0xFFFF private use.[^2]
- Key agreement is HPKE with a Diffie-Hellman KEM; signatures are Ed25519, Ed448 or ECDSA.[^1][^2]

## Post-quantum and hybrid drafts

| Draft | Revision | Status (checked 2026-12-05) |
|---|---|---|
| `draft-ietf-mls-pq-ciphersuites` | -08, 18 November 2026 | {orange}Standards Track; WG state "Submitted to IESG for Publication", IESG state "Waiting for AD Go-Ahead", IESG telechat 2026-12-17; IANA review state "IANA - Not OK"[^3][^4] |
| `draft-ietf-mls-combiner` | -02, 20 October 2025 | Standards Track; datatracker state "Expired"[^5][^6] |

- Proposed suites in -08 (codepoints are "RFCXXXX" placeholders, not registered): hybrid `MLS_128_MLKEM768X25519_AES128GCM_SHA256_Ed25519` (0x0010), `MLS_128_MLKEM768P256_AES128GCM_SHA256_P256` (0x0012), `MLS_192_MLKEM1024P384_AES256GCM_SHA384_P384` (0x0014); pure ML-KEM 0x0015 to 0x0017.[^3]
- Post-quantum signatures in -08: `MLS_128_MLKEM768X25519_CHACHA20POLY1305_SHA384_MLDSA44` (0x0020, hybrid KEM), `MLS_192_MLKEM768_AES256GCM_SHA384_MLDSA65` (0x0021) and `MLS_256_MLKEM1024_AES256GCM_SHA384_MLDSA87` (0x0022), pure ML-KEM; see [ML-KEM](/algorithms/ml-kem/) and [ML-DSA](/algorithms/ml-dsa/).[^3]
- The draft's classical-signature suites address "harvest now, decrypt later" and avoid post-quantum signature cost.[^3]
- The combiner draft seeds post-quantum secrets from a separate PQ MLS session's exporter secret into a traditional-ciphersuite session.[^5]

## Implementations

- [RCS messaging](/protocols/rcs/): GSMA RCC.16 v3.0 builds RCS end-to-end encryption on MLS and names no ciphersuite.
- No other page on this wiki uses MLS (searched the content directory, 2026-12-05).

## References

[^1]: RFC 9420, The Messaging Layer Security (MLS) Protocol, July 2023, section on ciphersuites. https://www.rfc-editor.org/rfc/rfc9420.txt (accessed 2026-12-05)
[^2]: IANA, MLS Cipher Suites registry (CSV). https://www.iana.org/assignments/mls/mls-ciphersuites.csv (accessed 2026-12-05)
[^3]: IETF, draft-ietf-mls-pq-ciphersuites-08, 18 November 2026. https://www.ietf.org/archive/id/draft-ietf-mls-pq-ciphersuites-08.txt (accessed 2026-12-05)
[^4]: IETF Datatracker, draft-ietf-mls-pq-ciphersuites. https://datatracker.ietf.org/doc/draft-ietf-mls-pq-ciphersuites/ (accessed 2026-12-05)
[^5]: IETF, draft-ietf-mls-combiner-02, 20 October 2025. https://www.ietf.org/archive/id/draft-ietf-mls-combiner-02.txt (accessed 2026-12-05)
[^6]: IETF Datatracker API, draft-ietf-mls-combiner state. https://datatracker.ietf.org/api/v1/doc/document/draft-ietf-mls-combiner/?format=json (accessed 2026-12-05)
