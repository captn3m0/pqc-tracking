---
title: HPKE
description: Where post-quantum and hybrid key encapsulation fit into Hybrid Public Key Encryption.
alternate_urls: /rfc9180
---

[Hybrid Public Key Encryption](https://www.rfc-editor.org/rfc/rfc9180.html) (HPKE, RFC 9180) encrypts a message to a recipient's public key. The public-key part is a key encapsulation method (KEM), and the ones in RFC 9180 are classical: `DHKEM(X25519, HKDF-SHA256)` ([X25519](/x25519/)) and the P-256, P-384 and P-521 variants. Other protocols build on it: [Encrypted Client Hello](https://www.rfc-editor.org/rfc/rfc9849.html) for [TLS](/tls-1.3/), [MLS](/mls/), and HPKE encryption for [JOSE](/jose/) and COSE.

The HPKE KEM registry already lists [ML-KEM](/ml-kem/) (`ML-KEM-512`, `ML-KEM-768`, `ML-KEM-1024`) and the hybrid X-Wing, but their specification, [draft-ietf-hpke-pq](https://datatracker.ietf.org/doc/draft-ietf-hpke-pq/), is a working group draft. A revised HPKE specification that obsoletes RFC 9180 is in the RFC Editor queue. A draft for [MLS](/mls/) cipher suites uses these KEMs.

## Standardisation

| Document | Status | What it adds |
|---|---|---|
| [RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html) | {green}RFC, 2022-02, Informational | HPKE with classical DHKEM only |
| [draft-ietf-hpke-hpke](https://datatracker.ietf.org/doc/draft-ietf-hpke-hpke/) | {orange}draft 06, 2026-10-28; RFC Editor queue | Revision that obsoletes RFC 9180 and adds one-stage KDFs |
| [draft-ietf-hpke-pq](https://datatracker.ietf.org/doc/draft-ietf-hpke-pq/) | {orange}draft 05, 2026-07-06; working group draft | `ML-KEM-512`, `ML-KEM-768`, `ML-KEM-1024`; hybrids `MLKEM768-P256`, `MLKEM1024-P384` and `MLKEM768-X25519` |
| [draft-connolly-cfrg-xwing-kem](https://datatracker.ietf.org/doc/draft-connolly-cfrg-xwing-kem/) | {orange}draft 11, 2026-09-23; independent submission | X-Wing, a hybrid of X25519 and `ML-KEM-768`, registered as `0x647A` |
| [draft-reddy-hpke-hqc](https://datatracker.ietf.org/doc/draft-reddy-hpke-hqc/) | {orange}draft 01, 2026-10-14; individual draft | HQC KEMs, alone and hybrid |
| [draft-ietf-mls-pq-ciphersuites](https://datatracker.ietf.org/doc/draft-ietf-mls-pq-ciphersuites/) | {orange}draft 08, 2026-11-18; with the IESG, telechat 2026-12-17 | MLS cipher suites using the HPKE ML-KEM and hybrid KEMs |

The [IANA registry](https://www.iana.org/assignments/hpke/hpke.xhtml) gives `ML-KEM-512`, `ML-KEM-768` and `ML-KEM-1024` the values `0x0040` to `0x0042`, and `MLKEM768-P256` and `MLKEM1024-P384` `0x0050` and `0x0051`. draft-ietf-hpke-pq asks to rename the `0x647A` entry from X-Wing to `MLKEM768-X25519`. They are the same algorithm: [draft-irtf-cfrg-concrete-hybrid-kems](https://datatracker.ietf.org/doc/draft-irtf-cfrg-concrete-hybrid-kems/) says its construction "is identical to the X-Wing construction".
