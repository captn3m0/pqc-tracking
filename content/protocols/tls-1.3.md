---
title: TLS 1.3
description: Where post-quantum algorithms fit into TLS 1.3 key agreement and authentication.
reviewed: 2026-12-05
---

## Summary

- TLS 1.3 is specified in RFC 9846 (July 2026), which obsoletes RFC 8446.[^1]
- Key agreement and authentication are negotiated separately, so a connection can use a post-quantum hybrid for one and a classical algorithm for the other.
- **Key agreement**: three hybrid groups are standardised in RFC 10024. [X25519MLKEM768](/algorithms/x25519mlkem768/) is the one marked Recommended.[^2][^3]
- **Authentication**: [ML-DSA](/algorithms/ml-dsa/) signature schemes have code points, defined by an Internet-Draft.[^4][^5]
- **Certificates** on the public web are a separate question. See [Web PKI](/protocols/web-pki/).
- The post-quantum groups are defined for TLS 1.3 only. RFC 10024 says its security analysis "relies crucially on the TLS 1.3 message transcript".[^2]

## Where public-key cryptography is used

### Key agreement

The client lists the groups it supports in the `supported_groups` extension and sends public values for some of them in `key_share`. The server picks one group both sides support. The result protects the confidentiality of the session.[^1]

This is the part exposed to recording traffic now and decrypting it later.

### Peer authentication

The server proves it holds the private key for its certificate by signing the handshake in the `CertificateVerify` message. The client lists the signature schemes it accepts in `signature_algorithms`. Client certificates work the same way in the other direction.[^1]

### Certificate chain

Each certificate in the chain is signed by its issuer's key. A separate extension, `signature_algorithms_cert`, lets a peer state which algorithms it accepts for signatures inside certificates.[^1] The algorithm of the server's own key and the algorithm of the CA's key need not match.

### Stored signatures

None in the protocol itself. Certificates are signed objects with a lifetime; see [Web PKI](/protocols/web-pki/).

## Post-quantum options

### Key agreement

| Group | Code point | Kind | Status |
|---|---|---|---|
| [X25519MLKEM768](/algorithms/x25519mlkem768/) | 4588 | hybrid | RFC 10024, Standards Track; registry Recommended `Y` |
| [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) | 4587 | hybrid | RFC 10024; Recommended `N` |
| [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) | 4589 | hybrid | RFC 10024; Recommended `N` |
| `MLKEM512`, `MLKEM768`, `MLKEM1024` | 512, 513, 514 | pure | draft-ietf-tls-mlkem-10, intended status Informational; Recommended `N` |

Sources:[^2][^3][^6]. The general hybrid construction is in RFC 9954 (July 2026, Informational).[^7]

The registry also lists other hybrids registered against individual drafts, and two pre-standard Kyber groups marked obsolete.[^3]

### Peer authentication

| Scheme | Code point | Status |
|---|---|---|
| `mldsa44`, `mldsa65`, `mldsa87` | `0x0904`, `0x0905`, `0x0906` | draft-ietf-tls-mldsa-06 (2026-09-11), intended status Informational; Recommended `N` |
| `slhdsa_*` (twelve schemes) | `0x0911` to `0x091C` | individual draft `draft-reddy-tls-slhdsa-01`; Recommended `N` |

Sources:[^4][^5]. No hybrid or composite signature scheme is in the TLS SignatureScheme registry (checked 2026-12-05).[^4]

### Certificate chain

- RFC 9881 defines ML-DSA in X.509 certificates.[^8]
- For the public web, browser vendors plan to use [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/), which are still an Internet-Draft.

## Downgrade and enforcement

TLS 1.3 protects the negotiation itself. RFC 9846 says: "For all handshake modes, the Finished MAC (and, where present, the signature) prevents downgrade attacks."[^1] An attacker cannot make two peers that both support a hybrid group fall back to a classical one without breaking the handshake.

That protection covers what both sides offered. It does not stop a connection from using a classical group when one side offers nothing else. The protocol has no message that says "post-quantum required". An endpoint enforces it by configuration: offering or accepting only the groups it wants, and failing the connection otherwise.

For authentication the limit is wider than one connection. The Chromium roadmap puts it this way: without removing classical options, "an attacker can always target the client's weakest supported authentication option".[^9] A site using a post-quantum certificate is still exposed while clients trust any classical CA.

A profile that enforces a single choice exists for US national security systems. The [CNSA 2.0](/guidance/cnsa-2.0/) TLS profile draft permits only `MLKEM1024` and `mldsa87`.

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
