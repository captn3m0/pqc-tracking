---
title: JOSE and JWT
description: Where post-quantum signatures fit into JSON Web Tokens and related formats.
reviewed: 2026-12-05
---

## Summary

- JOSE is the family of formats behind JSON Web Tokens (JWTs): signed tokens for sign-in, API access and workload identity. COSE is its binary counterpart.
- A token names its signature algorithm in the `alg` header. The common values are classical: `RS256` ([RSA](/algorithms/rsa/)) and `ES256` ([ECDSA P-256](/algorithms/ecdsa-p256/)).[^1]
- [ML-DSA](/algorithms/ml-dsa/) is standardised for JOSE and COSE in RFC 9964 (May 2026, Standards Track).[^2]
- No ML-KEM entry was found in the JOSE algorithm registry for encrypted tokens (checked 2026-12-05).[^1]
- Tokens that carry an HMAC (`HS256`) use symmetric cryptography and are outside this site's scope.

## Where public-key cryptography is used

### Key agreement

Not for signed tokens. Encrypted tokens (JWE) can use public-key algorithms such as `RSA-OAEP` to protect a content key.[^1]

### Peer authentication

A JWT is often used to authenticate: a client presents a token signed by an issuer, or signs one itself with a private key registered with the service. The signature is checked against the issuer's or client's public key.

### Certificate chain

Usually none. Verifiers fetch the issuer's public keys from a published key set (JWKS) over HTTPS, so trust in the keys rests on [TLS](/protocols/tls-1.3/) and the [Web PKI](/protocols/web-pki/).

### Stored signatures

A token is a signed object with an expiry time. Most are short-lived. Signed documents and attestations that use the same formats can be long-lived.

## Post-quantum options

| `alg` | COSE value | Status in the IANA registries |
|---|---|---|
| `ML-DSA-44` | -48 | RFC 9964; JOSE "Optional" |
| `ML-DSA-65` | -49 | RFC 9964; JOSE "Optional" |
| `ML-DSA-87` | -50 | RFC 9964; JOSE "Optional" |

Sources:[^1][^2][^3]. RFC 9964 defines a new key type for these keys, "Algorithm Key Pair (AKP)".[^2] A verifier needs library support for both the algorithm and the key type.

For comparison, the registry's status for the classical signature algorithms, as of 2026-12-05: `RS256` "Recommended", `ES256` "Recommended+", `Ed25519` "Optional". The older `EdDSA` identifier is "Deprecated" in favour of fully specified names.[^1]

No hybrid or composite signature algorithm was found in the JOSE registry (checked 2026-12-05).[^1]

## Downgrade and enforcement

The verifier decides which algorithms it accepts. RFC 8725, the JWT best current practice, requires that libraries "enable the caller to specify a supported set of algorithms and MUST NOT use any other algorithms when performing cryptographic operations".[^4]

In practice, moving a token system to a post-quantum signature needs three things to line up: the issuer signs with the new algorithm, it publishes the new key, and every verifier's library and allow-list accept it. An issuer cannot change alone, and a product page should say which side each statement is about.

## References

[^1]: IANA, [JSON Web Signature and Encryption Algorithms](https://www.iana.org/assignments/jose/jose.xhtml#web-signature-encryption-algorithms). Accessed 2026-12-05.
[^2]: [RFC 9964](https://www.rfc-editor.org/rfc/rfc9964.html), ML-DSA for JOSE and COSE, May 2026, section 3. Accessed 2026-12-05.
[^3]: IANA, [COSE Algorithms](https://www.iana.org/assignments/cose/cose.xhtml#algorithms). Accessed 2026-12-05.
[^4]: [RFC 8725](https://www.rfc-editor.org/rfc/rfc8725.html), JSON Web Token Best Current Practices, section 3.1. Accessed 2026-12-05.
