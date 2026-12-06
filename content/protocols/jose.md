---
title: JOSE and JWT
icon: jsonwebtokens
description: Where post-quantum signatures fit into JSON Web Tokens and related formats.
alternate_urls: /jwt, /jws, /jwe
---

JOSE is the family of formats behind JSON Web Tokens (JWTs), and COSE is its binary counterpart. A token names its signature algorithm in the `alg` header; the algorithm names are kept in [IANA registries](https://www.iana.org/assignments/jose/jose.xhtml).

Of the post-quantum pieces, only [ML-DSA](/ml-dsa/) signatures are an RFC. [SLH-DSA](/slh-dsa/) signatures are with the IESG, and encryption, hybrid signatures and FN-DSA are working-group drafts. The registered classical algorithms remain the common ones, and size is the practical obstacle: post-quantum signatures are many times larger than `ES256`.

## Where public-key cryptography is used

Signed tokens are verified against the issuer's public key, usually a JWKS fetched over HTTPS, so trust also rests on [TLS](/tls-1.3/) and the [Web PKI](/web-pki/). Encrypted tokens (JWE) can use public-key algorithms such as `RSA-OAEP` to protect a content key.

## Standardisation

| What | Document | State |
|---|---|---|
| ML-DSA signatures | [RFC 9964](https://www.rfc-editor.org/rfc/rfc9964.html), from `draft-ietf-cose-dilithium` | {green}RFC, 2026-05 |
| SLH-DSA signatures | [draft-ietf-cose-sphincs-plus](https://datatracker.ietf.org/doc/draft-ietf-cose-sphincs-plus/) | {orange}draft 11, 2026-11-19; with the IESG, telechat 2026-12-17 |
| ML-KEM for JOSE (HPKE) | [draft-ietf-jose-hpke-pq-pqt](https://datatracker.ietf.org/doc/draft-ietf-jose-hpke-pq-pqt/) | {orange}draft 02, 2026-10-25; working group last call |
| ML-KEM for COSE | [draft-ietf-cose-pqc-kem](https://datatracker.ietf.org/doc/draft-ietf-cose-pqc-kem/) | {orange}draft 01, 2026-11-23; replaced the JOSE draft `draft-ietf-jose-pqc-kem` |
| HPKE for JOSE | [draft-ietf-jose-hpke-encrypt](https://datatracker.ietf.org/doc/draft-ietf-jose-hpke-encrypt/) | {orange}draft 22, 2026-07-06; RFC Editor queue |
| HPKE for COSE | [draft-ietf-cose-hpke](https://datatracker.ietf.org/doc/draft-ietf-cose-hpke/) | {orange}draft 27, 2026-09-12; with the IESG |
| Hybrid composite signatures | [draft-ietf-jose-pq-composite-sigs](https://datatracker.ietf.org/doc/draft-ietf-jose-pq-composite-sigs/) | {orange}draft 07, 2026-11-23; working group draft |
| FN-DSA signatures | [draft-ietf-cose-falcon](https://datatracker.ietf.org/doc/draft-ietf-cose-falcon/) | {orange}draft 05, 2026-11-02; working group draft |

## Token size

A JWT puts its signature in base64url, which turns every 3 bytes into 4 characters: ML-DSA-44's 2420 bytes become ceil(2420 x 4 / 3) = 3227 characters. [RFC 6265](https://www.rfc-editor.org/rfc/rfc6265.html#section-6.1) says browsers should allow "at least 4096 bytes per cookie", counting name, value and attributes together, and the token also carries a header and payload, so the signature must leave room. Sizes are from [FIPS 204](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf) and [FIPS 205](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf).

| Algorithm | Signature bytes | In a JWT (characters) | Fits in a 4096-byte cookie |
|---|---|---|---|
| `ES256` | 64 | 86 | {green}yes |
| `EdDSA` (Ed25519) | 64 | 86 | {green}yes |
| `RS256`, 2048-bit key | 256 | 342 | {green}yes |
| FN-DSA-512 (draft) | about 666 | 888 | {green}yes |
| ML-DSA-44 | 2420 | 3227 | {orange}only with a small payload; 869 bytes left |
| ML-DSA-65 | 3309 | 4412 | {red}no |
| ML-DSA-87 | 4627 | 6170 | {red}no |
| SLH-DSA-SHA2-128s | 7856 | 10475 | {red}no |
| SLH-DSA-SHA2-128f | 17088 | 22784 | {red}no |

Header limits are tighter than they look: nginx caps one request header field, and so the whole `Cookie` header, at [8k by default](https://nginx.org/en/docs/http/ngx_http_core_module.html#large_client_header_buffers). Public keys also grow: a JWKS entry holds 1312 bytes for ML-DSA-44, 1952 for -65 and 2592 for -87, and every verifier fetches it.

## Downgrade and enforcement

- The verifier chooses the algorithms it accepts: [RFC 8725](https://www.rfc-editor.org/rfc/rfc8725.html) says libraries must let the caller specify the supported set.
- Moving to a post-quantum signature needs the issuer to sign with it, publish the key, and every verifier to accept it.
