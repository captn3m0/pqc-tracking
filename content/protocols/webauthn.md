---
title: WebAuthn and FIDO
icon: webauthn
description: Which signature algorithms a relying party can request in WebAuthn, and where post-quantum COSE algorithms stand in the W3C and FIDO specifications.
alternate_urls: /fido, /fido2, /passkeys, /passkey
---

[WebAuthn](https://www.w3.org/TR/webauthn-3/) is the web standard for passkeys and security keys. It registers a credential key pair on an authenticator and later checks signatures made with it, so it has signatures only and no key agreement.

A relying party picks algorithms with COSE identifiers in `pubKeyCredParams`. The specification says relying parties "SHOULD include at least" `-8` (EdDSA), `-7` (ES256) and `-257` (RS256), and that "Additional signature algorithms can be included as needed." [ML-DSA](/ml-dsa/) has COSE identifiers `-48` (ML-DSA-44), `-49` (ML-DSA-65) and `-50` (ML-DSA-87), registered by [RFC 9964](https://www.rfc-editor.org/rfc/rfc9964.html) (May 2026, Standards Track). [The W3C WebAuthn Level 3 Recommendation](https://www.w3.org/TR/webauthn-3/) (2026-08-25) and the [FIDO CTAP 2.3 specification](https://fidoalliance.org/specs/fido-v2.3-ps-20260226/fido-client-to-authenticator-protocol-v2.3-ps-20260226.html) do not mention ML-DSA, Dilithium or "quantum". [The W3C WebAuthn repository](https://github.com/w3c/webauthn/issues) has open post-quantum issues and pull requests.

Passkeys in use today are mostly [ECDSA P-256](/ecdsa-p256/). Filippo Valsorda [argues](https://abyssdomain.expert/@filippo/117733696575823534) that they "are fine" for now: the public key is held only by the site, so "attackers can't get the public key without breaking TLS", and "You still get phishing resistance and protection against credential stuffing". The cost is on the site's side, which would "need to invalidate and rotate all passkey records if you learn your database got popped".

{: .blocked }
> A passkey can only use ML-DSA when both the site and the authenticator support it; no browser or platform vendor has stated support, and 1Password is the one authenticator that has.

## Where public-key cryptography is used

At registration the authenticator returns a public key; at each sign-in it signs a challenge, and [the relying party](https://www.w3.org/TR/webauthn-3/) "looks up the registered credential public key in its database, and verifies the assertion signature". Optional attestation adds a second signature, verified with "the attestation public key conveyed in the attestation certificate"; formats are not covered here.

## Post-quantum options

| COSE identifier | Name | Kind | Registered by |
|---|---|---|---|
| `-7` | ES256 | classical, ECDSA P-256 | named in the WebAuthn recommendation |
| `-8` | EdDSA | classical | named in the WebAuthn recommendation |
| `-257` | RS256 | classical, RSA | named in the WebAuthn recommendation |
| `-48` | ML-DSA-44 | pure post-quantum signature | [RFC 9964](https://www.rfc-editor.org/rfc/rfc9964.html) |
| `-49` | ML-DSA-65 | pure post-quantum signature | RFC 9964 |
| `-50` | ML-DSA-87 | pure post-quantum signature | RFC 9964 |

Sources: [Web Authentication: An API for accessing Public Key Credentials Level 3](https://www.w3.org/TR/webauthn-3/), [COSE Algorithms registry and COSE Key Types](https://www.iana.org/assignments/cose/cose.xhtml).

- The IANA registry (last updated 2026-11-13) lists the three ML-DSA entries as "Recommended: Yes", controller IETF, reference RFC 9964.
- RFC 9964 also registers the COSE key type `AKP` (value 7), "Algorithm Key Pair", and gives public key sizes of 1312, 1952 and 2592 octets and signature sizes of 2420, 3309 and 4627 octets for ML-DSA-44, -65 and -87.
- The registry has `HSS-LMS` (`-46`, RFC 8778), a stateful hash-based signature; no COSE entries for SLH-DSA, ML-KEM, FN-DSA or composite signatures were found.

### State of the W3C and FIDO specifications

- WebAuthn Level 3 (W3C Recommendation, 2026-08-25) has no occurrence of "quantum", "ML-DSA", "Dilithium", `-48` or `AKP`; its own examples request `-8`, `-7` and `-257`.
- It marks the fully-specified identifiers from RFC 9864 (`-9`, `-51`, `-52`, `-19`) as "NOT RECOMMENDED in pubKeyCredParams".
- [CTAP 2.3](https://fidoalliance.org/specs/fido-v2.3-ps-20260226/fido-client-to-authenticator-protocol-v2.3-ps-20260226.html) (FIDO Alliance, 2026-02-26) has no occurrence of "quantum", "ML-DSA", "Dilithium" or `AKP`; [CTAP 2.2](https://fidoalliance.org/specs/fido-v2.2-ps-20250714/fido-client-to-authenticator-protocol-v2.2-ps-20250714.html) (2025-07-14) has none either.
- Open work in [`w3c/webauthn`](https://github.com/w3c/webauthn/issues), as of 2026-12-05:
  - issue [2417](https://github.com/w3c/webauthn/issues/2417), "[PQ] Post Quantum Crypto and WebAuthn Transition for RP";
  - issue [2448](https://github.com/w3c/webauthn/issues/2448), "[PQ] Default Algorithems for Authenticators perhaps need updating.";
  - issue [2393](https://github.com/w3c/webauthn/issues/2393), "[PQ] Add ML-DSA test vectors";
  - issue [2456](https://github.com/w3c/webauthn/issues/2456) and pull request [2497](https://github.com/w3c/webauthn/pull/2497), on a Merkle tree certificate attestation format.
- Authenticators: 1Password [supports ML-DSA passkeys](https://1password.com/blog/post-quantum-passkeys) from version 8.12.44 (announced 2026-10-20), created only "for websites that support ML-DSA for passkeys". Yubico has a next-generation YubiKey in beta that it says supports passkeys based on ML-DSA; see [YubiKey](/yubico/yubikey/). Apple documents ML-DSA key types for the Secure Enclave but names no algorithm for passkeys; see [Secure Enclave](/apple/secure-enclave/).

## Downgrade and enforcement

- The relying party lists accepted algorithms in [`pubKeyCredParams`](https://www.w3.org/TR/webauthn-3/), ordered "from most preferred to least preferred", and "If none of the listed types can be created, the create() operation fails."
- A relying party listing only `-48` accepts only ML-DSA-44 credentials at registration; an authenticator that cannot make one fails the request.
- A pull request titled "Support Algorithm Migration", [2437](https://github.com/w3c/webauthn/pull/2437), is open.
