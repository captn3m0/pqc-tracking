---
title: Node.js
description: JavaScript runtime that bundles its own copy of OpenSSL.
vendor: OpenJS Foundation
website: https://nodejs.org/
purl: pkg:generic/nodejs
reviewed: 2026-12-05
---

Official Node.js builds bundle [OpenSSL](/software/openssl/) inside the `node` binary. The Node.js version therefore fixes the OpenSSL version, whatever the operating system provides. Distribution packages can be built against the system OpenSSL instead and may differ.

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): inherited from the bundled OpenSSL. Node.js leaves the group list to OpenSSL by default, so releases that bundle OpenSSL 3.5 offer the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) by **default**. That is 24.5.0 and later in the 24 line, and 22.20.0 and later in the 22 line.
- Classical groups **can be disabled** by the program's author with the `ecdhCurve` option.
- Keys and signatures in `node:crypto`: [ML-DSA](/algorithms/ml-dsa/) from 24.6.0, [ML-KEM](/algorithms/ml-kem/) from 24.7.0, [SLH-DSA](/algorithms/slh-dsa/) from 24.8.0.
- The Node.js project has published no commitment about post-quantum support that this page could find (checked 2026-12-05).

## Cryptographic operations

### TLS connections

Node.js acts as TLS client (`https.request`, `fetch`, `tls.connect`) and server (`https.createServer`, `tls.createServer`). The key agreement groups come from the `ecdhCurve` option: "A string describing a named curve, TLS group, or colon-separated list of named curves or TLS groups to use for key agreement, for example P-521:P-384:P-256, X25519, or X25519MLKEM768." It can be "set to auto to select the group automatically". The default, `tls.DEFAULT_ECDH_CURVE`, is `'auto'`.[^1]

With `auto`, OpenSSL's default list applies. From OpenSSL 3.5.0 that list starts with X25519MLKEM768.

### Keys, signatures and key encapsulation

The `node:crypto` documentation records when each key type was added: "v24.6.0 Add support for ML-DSA keys", "v24.7.0 Add support for ML-KEM keys", "v24.8.0 Add support for SLH-DSA keys". `crypto.encapsulate()` and `crypto.decapsulate()` were added in 24.7.0.[^2]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Bundled OpenSSL moves from 3.0 to 3.5 (24 line) | 24.5.0 | 2025-07-31 | `pkg:generic/nodejs@24.5.0` |[^3] |
| ML-DSA keys, signing and verification in `node:crypto` | 24.6.0 | 2025-08-14 | `pkg:generic/nodejs@24.6.0` |[^2][^3] |
| ML-KEM keys; `crypto.encapsulate()` and `crypto.decapsulate()` | 24.7.0 | 2025-08-27 | `pkg:generic/nodejs@24.7.0` |[^2][^3] |
| SLH-DSA keys, signing and verification | 24.8.0 | 2025-09-10 | `pkg:generic/nodejs@24.8.0` |[^2][^3] |
| Bundled OpenSSL moves from 3.0 to 3.5 (22 line) | 22.20.0 | 2025-09-24 | `pkg:generic/nodejs@22.20.0` |[^3] |

The bundled OpenSSL version of every release is listed in the release index.[^3] To check a running installation:

```
node -p process.versions.openssl
```

## Configuration

### Enabling PQC

None needed on a release that bundles OpenSSL 3.5 or later, provided the program does not set `ecdhCurve`. A program that sets it must include the hybrid group:

```js
tls.connect({ host: 'example.com', port: 443, ecdhCurve: 'X25519MLKEM768:X25519' });
```

### Disabling classical algorithms

Set `ecdhCurve` to hybrid groups only:

```js
https.createServer({ key, cert, ecdhCurve: 'X25519MLKEM768' }, handler);
```

Peers that do not support the group fail the handshake. The option is set in code, per context.[^1]

## Proofs

```proof
node-lts-slim
```

## References

[^1]: Node.js documentation, TLS, `tls.createSecureContext()` option `ecdhCurve` and `tls.DEFAULT_ECDH_CURVE`. https://nodejs.org/api/tls.html (accessed 2026-12-05)
[^2]: Node.js documentation, Crypto, asymmetric key types and `crypto.encapsulate()`. https://nodejs.org/api/crypto.html (accessed 2026-12-05)
[^3]: Node.js release index, with the bundled OpenSSL version of each release. https://nodejs.org/dist/index.json (accessed 2026-12-05)
