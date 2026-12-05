---
title: TLS 1.3
description: Where post-quantum algorithms fit into TLS 1.3 key agreement and authentication.
---

Transport Layer Security (TLS) 1.3 is the protocol that encrypts most web traffic. It is specified in [RFC 9846](https://www.rfc-editor.org/rfc/rfc9846.html) (July 2026), which obsoletes RFC 8446.[^1]

Key agreement and authentication are negotiated separately, so a connection can use a post-quantum hybrid for one and a classical algorithm for the other. Three hybrid key agreement groups are standardised in RFC 10024, and [X25519MLKEM768](/algorithms/x25519mlkem768/) is the one marked Recommended.[^2][^3] [ML-DSA](/algorithms/ml-dsa/) signature schemes have code points, defined by an Internet-Draft.[^4][^5] The groups are defined for TLS 1.3 only, because RFC 10024 says its security analysis "relies crucially on the TLS 1.3 message transcript".[^2] For public web certificates, see [Web PKI](/protocols/web-pki/).

## Where public-key cryptography is used

The client lists groups in `supported_groups` and sends public values for some in `key_share`, and the server picks one both support; this is the part exposed to recording traffic now and decrypting it later. The server signs the handshake in `CertificateVerify` (client schemes are listed in `signature_algorithms`), and `signature_algorithms_cert` states which algorithms a peer accepts inside certificates.[^1]

## Post-quantum options

### Key agreement

| Group | Code point | Kind | Status |
|---|---|---|---|
| [X25519MLKEM768](/algorithms/x25519mlkem768/) | 4588 | hybrid | {green}RFC 10024, Standards Track; registry Recommended `Y` |
| [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) | 4587 | hybrid | {green}RFC 10024; Recommended `N` |
| [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) | 4589 | hybrid | {green}RFC 10024; Recommended `N` |
| `MLKEM512`, `MLKEM768`, `MLKEM1024` | 512, 513, 514 | pure | draft-ietf-tls-mlkem-10, intended status Informational; Recommended `N` |

Sources:[^2][^3][^6]. The general hybrid construction is RFC 9954 (July 2026, Informational).[^7] The registry also lists other hybrids registered against individual drafts, and two pre-standard Kyber groups marked obsolete.[^3]

### Peer authentication

| Scheme | Code point | Status |
|---|---|---|
| `mldsa44`, `mldsa65`, `mldsa87` | `0x0904`, `0x0905`, `0x0906` | draft-ietf-tls-mldsa-06 (2026-09-11), intended status Informational; Recommended `N` |
| `slhdsa_*` (twelve schemes) | `0x0911` to `0x091C` | individual draft `draft-reddy-tls-slhdsa-01`; Recommended `N` |

Sources:[^4][^5]. No hybrid or composite signature scheme is in the TLS SignatureScheme registry (checked 2026-12-05).[^4]

### Certificate chain

- RFC 9881 defines ML-DSA in X.509 certificates.[^8]
- For the public web, browser vendors plan to use [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/), still an Internet-Draft.

## Downgrade and enforcement

- TLS 1.3 protects the negotiation: "For all handshake modes, the Finished MAC (and, where present, the signature) prevents downgrade attacks."[^1] Two peers that both support a hybrid group cannot be made to fall back to a classical one without breaking the handshake.
- That covers what both sides offered. The protocol has no message that says "post-quantum required"; an endpoint enforces it by offering or accepting only the groups it wants and failing otherwise.
- For authentication, without removing classical options "an attacker can always target the client's weakest supported authentication option"; a site with a post-quantum certificate stays exposed while clients trust any classical CA.[^9]
- The [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) TLS profile draft permits only `MLKEM1024` and `mldsa87`.

## References

[^1]: [RFC 9846](https://www.rfc-editor.org/rfc/rfc9846.html), The Transport Layer Security (TLS) Protocol Version 1.3, July 2026, sections 4.3 and Appendix F.1. Accessed 2026-12-05.
[^2]: [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html), Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3, August 2026. Accessed 2026-12-05.
[^3]: IANA, [TLS Supported Groups registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-parameters-8). Accessed 2026-12-05.
[^4]: IANA, [TLS SignatureScheme registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-signaturescheme). Accessed 2026-12-05.
[^5]: [draft-ietf-tls-mldsa-06](https://datatracker.ietf.org/doc/draft-ietf-tls-mldsa/06/), Use of ML-DSA in TLS 1.3, 2026-09-11. Accessed 2026-12-05.
[^6]: [draft-ietf-tls-mlkem-10](https://datatracker.ietf.org/doc/draft-ietf-tls-mlkem/10/), ML-KEM Post-Quantum Key Agreement for TLS 1.3, 2026-09-02. Accessed 2026-12-05.
[^7]: [RFC 9954](https://www.rfc-editor.org/rfc/rfc9954.html), Hybrid Key Exchange in TLS 1.3, July 2026. Accessed 2026-12-05.
[^8]: [RFC 9881](https://www.rfc-editor.org/rfc/rfc9881.html), Algorithm Identifiers for ML-DSA in the Internet X.509 PKI, October 2025. Accessed 2026-12-05.
[^9]: Chromium, [Post-Quantum HTTPS Authentication Roadmap](https://www.chromium.org/Home/chromium-security/post-quantum-auth-roadmap/), 2026-02-27. Accessed 2026-12-05.
