---
title: WebAuthn and FIDO
description: Which signature algorithms a relying party can request in WebAuthn, and where post-quantum COSE algorithms stand in the W3C and FIDO specifications.
reviewed: 2026-12-05
---

## Summary

- WebAuthn registers a credential key pair on an authenticator and later checks signatures made with it. It has signatures only; there is no key agreement.
- A relying party chooses algorithms with COSE algorithm identifiers in `pubKeyCredParams`. The specification says relying parties "SHOULD include at least" `-8` (EdDSA), `-7` (ES256) and `-257` (RS256), and that "Additional signature algorithms can be included as needed."[^1]
- [ML-DSA](/algorithms/ml-dsa/) has COSE identifiers in the IANA registry: ML-DSA-44 is `-48`, ML-DSA-65 is `-49` and ML-DSA-87 is `-50`, registered by RFC 9964 (May 2026, Standards Track).[^2][^3]
- The W3C WebAuthn Level 3 Recommendation (2026-08-25) and the FIDO CTAP 2.3 specification do not mention ML-DSA, Dilithium or "quantum" (checked 2026-12-05).[^1][^4]
- The W3C WebAuthn repository has open post-quantum issues and pull requests (checked 2026-12-05).[^5]
- No first-party statement of authenticator support for ML-DSA credentials was found (checked 2026-12-05).

## Where public-key cryptography is used

### Key agreement

None in WebAuthn itself. The page that calls WebAuthn is normally loaded over [TLS 1.3](/protocols/tls-1.3/), which is a separate exchange.

### Peer authentication

At registration the authenticator creates a key pair and returns the public key. At each sign-in it signs a challenge together with authenticator data, and the relying party "looks up the registered credential public key in its database, and verifies the assertion signature".[^1] The algorithm of that signature is the one selected through `pubKeyCredParams`.

### Certificate chain

Attestation is optional. An authenticator can include an attestation signature, which relying parties verify with "the attestation public key conveyed in the attestation certificate".[^1] This is a second place where a signature algorithm matters, separate from the credential algorithm. Attestation formats are not covered further on this page.

### Stored signatures

None. Assertions are checked when they are made.

## Post-quantum options

### Signatures a relying party can request

| COSE identifier | Name | Kind | Registered by |
|---|---|---|---|
| `-7` | ES256 | classical, ECDSA P-256 | named in the WebAuthn recommendation |
| `-8` | EdDSA | classical | named in the WebAuthn recommendation |
| `-257` | RS256 | classical, RSA | named in the WebAuthn recommendation |
| `-48` | ML-DSA-44 | pure post-quantum signature | RFC 9964 |
| `-49` | ML-DSA-65 | pure post-quantum signature | RFC 9964 |
| `-50` | ML-DSA-87 | pure post-quantum signature | RFC 9964 |

Sources:[^1][^2][^3].

The IANA registry (last updated 2026-11-13) lists the three ML-DSA entries as "Recommended: Yes", controller IETF, reference RFC 9964.[^2] RFC 9964 also registers the COSE key type `AKP` (value 7), "Algorithm Key Pair", for these keys.[^2][^3] RFC 9964 gives public key sizes of 1312, 1952 and 2592 octets and signature sizes of 2420, 3309 and 4627 octets for ML-DSA-44, -65 and -87.[^3]

The same registry has `HSS-LMS` (`-46`, RFC 8778), a stateful hash-based signature.[^2] No COSE entries for SLH-DSA, ML-KEM, FN-DSA or composite signatures were found (checked 2026-12-05).[^2]

### State of the W3C and FIDO specifications

- WebAuthn Level 3 is a W3C Recommendation dated 2026-08-25. The text has no occurrence of "quantum", "ML-DSA", "Dilithium", `-48` or `AKP`.[^1] Its own examples request `-8`, `-7` and `-257`.[^1]
- The specification marks the fully-specified identifiers from RFC 9864 (`-9`, `-51`, `-52`, `-19`) as "NOT RECOMMENDED in pubKeyCredParams".[^1]
- CTAP 2.3 (FIDO Alliance, 2026-02-26) has no occurrence of "quantum", "ML-DSA", "Dilithium" or `AKP` (checked 2026-12-05).[^4] CTAP 2.2 (2025-07-14) has none either.[^6]
- Open work in the `w3c/webauthn` repository, as of 2026-12-05:[^5]
  - issue 2417, "[PQ] Post Quantum Crypto and WebAuthn Transition for RP", open;
  - issue 2448, "[PQ] Default Algorithems for Authenticators perhaps need updating.", open;
  - issue 2393, "[PQ] Add ML-DSA test vectors", open;
  - issue 2456 and pull request 2497, on a Merkle tree certificate attestation format, open.

## Downgrade and enforcement

The relying party lists the algorithms it accepts in `pubKeyCredParams`, ordered "from most preferred to least preferred", and "If none of the listed types can be created, the create() operation fails."[^1] A relying party that lists only `-48` accepts only ML-DSA-44 credentials at registration, and an authenticator that cannot make one fails the request. A pull request titled "Support Algorithm Migration", 2437, is open (checked 2026-12-05).[^5]

## Implementations

Authenticator and browser support for ML-DSA credentials was not found in first-party documents (checked 2026-12-05). This page makes no claim about it.

## References

[^1]: W3C, [Web Authentication: An API for accessing Public Key Credentials Level 3](https://www.w3.org/TR/webauthn-3/), Recommendation, 2026-08-25, sections "Credential Parameters" (`pubKeyCredParams`) and the registration and authentication ceremonies. (accessed 2026-12-05)
[^2]: IANA, [COSE Algorithms registry and COSE Key Types](https://www.iana.org/assignments/cose/cose.xhtml), last updated 2026-11-13. (accessed 2026-12-05)
[^3]: [RFC 9964](https://www.rfc-editor.org/rfc/rfc9964.html), ML-DSA for JSON Object Signing and Encryption (JOSE) and CBOR Object Signing and Encryption (COSE), May 2026, sections 3 and 8. (accessed 2026-12-05)
[^4]: FIDO Alliance, [Client to Authenticator Protocol (CTAP) v2.3](https://fidoalliance.org/specs/fido-v2.3-ps-20260226/fido-client-to-authenticator-protocol-v2.3-ps-20260226.html), 2026-02-26. (accessed 2026-12-05)
[^5]: W3C Web Authentication Working Group, issue and pull request tracker, search for "ML-DSA" and "post-quantum". https://github.com/w3c/webauthn/issues (accessed 2026-12-05)
[^6]: FIDO Alliance, [Client to Authenticator Protocol (CTAP) v2.2](https://fidoalliance.org/specs/fido-v2.2-ps-20250714/fido-client-to-authenticator-protocol-v2.2-ps-20250714.html), 2025-07-14. (accessed 2026-12-05)
