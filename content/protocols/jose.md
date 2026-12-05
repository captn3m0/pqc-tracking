---
title: JOSE and JWT
description: Where post-quantum signatures fit into JSON Web Tokens and related formats.
---

JOSE is the family of formats behind JSON Web Tokens (JWTs), and COSE is its binary counterpart. A token names its signature algorithm in the `alg` header; the algorithm names are kept in [IANA registries](https://www.iana.org/assignments/jose/jose.xhtml).

[The common values](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms) are classical: `RS256` ([RSA](/algorithms/rsa/)) and `ES256` ([ECDSA P-256](/algorithms/ecdsa-p256/)). [ML-DSA](/algorithms/ml-dsa/) is standardised for JOSE and COSE in [RFC 9964](https://www.rfc-editor.org/rfc/rfc9964.html) (May 2026, Standards Track). No ML-KEM entry was found in the JOSE algorithm registry for encrypted tokens. Tokens carrying an HMAC (`HS256`) use symmetric cryptography and are outside this site's scope.

## Where public-key cryptography is used

Signed tokens are verified against the issuer's public key, usually fetched as a key set (JWKS) over HTTPS, so trust rests on [TLS](/protocols/tls-1.3/) and the [Web PKI](/protocols/web-pki/). [Encrypted tokens (JWE)](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms) can use public-key algorithms such as `RSA-OAEP` to protect a content key.

## Post-quantum options

| `alg` | COSE value | Status in the IANA registries |
|---|---|---|
| `ML-DSA-44` | -48 | {green}[RFC 9964](https://www.rfc-editor.org/rfc/rfc9964.html); JOSE "Optional" |
| `ML-DSA-65` | -49 | {green}RFC 9964; JOSE "Optional" |
| `ML-DSA-87` | -50 | {green}RFC 9964; JOSE "Optional" |

Sources: [JSON Web Signature and Encryption Algorithms](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms), [RFC 9964](https://www.rfc-editor.org/rfc/rfc9964.html), [IANA COSE Algorithms](https://www.iana.org/assignments/cose/cose.xhtml#algorithms).

- RFC 9964 defines a new key type for these keys, "Algorithm Key Pair (AKP)"; a verifier needs library support for both the algorithm and the key type.
- Registry status for the classical algorithms, as of 2026-12-05: `RS256` "Recommended", `ES256` "Recommended+", `Ed25519` "Optional"; the older `EdDSA` is "Deprecated" in favour of fully specified names.
- No hybrid or composite signature algorithm was found in the JOSE registry.

## Downgrade and enforcement

- The verifier decides which algorithms it accepts. [RFC 8725](https://www.rfc-editor.org/rfc/rfc8725.html) requires that libraries "enable the caller to specify a supported set of algorithms and MUST NOT use any other algorithms when performing cryptographic operations".
- Moving a token system to a post-quantum signature needs three things to line up: the issuer signs with the new algorithm, publishes the new key, and every verifier's library and allow-list accept it. An issuer cannot change alone.
