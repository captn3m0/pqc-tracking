---
title: Node.js
description: JavaScript runtime that bundles its own copy of OpenSSL.
vendor: OpenJS Foundation
website: https://nodejs.org/
purl: pkg:generic/nodejs
---

[Node.js](https://nodejs.org/) is a JavaScript runtime. Official builds bundle their own copy of [OpenSSL](/software/openssl/).

[Releases with OpenSSL 3.5](https://nodejs.org/dist/index.json) (24.5.0 and later, and 22.20.0 and later) offer the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) in [TLS 1.3](/protocols/tls-1.3/) by default. A program's author can drop classical groups with the [`ecdhCurve` option](https://nodejs.org/api/tls.html). [`node:crypto`](https://nodejs.org/api/crypto.html) has [ML-DSA](/algorithms/ml-dsa/) keys from 24.6.0, [ML-KEM](/algorithms/ml-kem/) from 24.7.0 and [SLH-DSA](/algorithms/slh-dsa/) from 24.8.0. No Node.js commitment about post-quantum support was found.

{: .guidance }
> To require the hybrid group, set `ecdhCurve: 'X25519MLKEM768'`; peers without it fail the handshake.

## Cryptographic operations

- **TLS client and server** (`https`, `fetch`, `tls`): groups come from `ecdhCurve`, default `tls.DEFAULT_ECDH_CURVE` = `'auto'`, which uses OpenSSL's list; from OpenSSL 3.5.0 it [starts with X25519MLKEM768](https://nodejs.org/api/tls.html).
- **[`node:crypto`](https://nodejs.org/api/crypto.html)**: "v24.6.0 Add support for ML-DSA keys", "v24.7.0 Add support for ML-KEM keys", "v24.8.0 Add support for SLH-DSA keys"; `crypto.encapsulate()` and `crypto.decapsulate()` since 24.7.0.
- Distribution packages built against the system OpenSSL may differ from the bundled version.

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Bundled OpenSSL 3.0 to 3.5 (24 line) | 24.5.0 | 2025-07-31 | `pkg:generic/nodejs@24.5.0` | [release notes](https://nodejs.org/dist/index.json) |
| ML-DSA keys, signing and verification | 24.6.0 | 2025-08-14 | `pkg:generic/nodejs@24.6.0` | [docs](https://nodejs.org/api/crypto.html) |
| ML-KEM keys; `crypto.encapsulate()`, `crypto.decapsulate()` | 24.7.0 | 2025-08-27 | `pkg:generic/nodejs@24.7.0` | [docs](https://nodejs.org/api/crypto.html) |
| SLH-DSA keys, signing and verification | 24.8.0 | 2025-09-10 | `pkg:generic/nodejs@24.8.0` | [docs](https://nodejs.org/api/crypto.html) |
| Bundled OpenSSL 3.0 to 3.5 (22 line) | 22.20.0 | 2025-09-24 | `pkg:generic/nodejs@22.20.0` | [release notes](https://nodejs.org/dist/index.json) |

Check a running installation with `node -p process.versions.openssl`.

## Configuration

### Enabling PQC

Nothing needed on OpenSSL 3.5 or later unless the program sets `ecdhCurve`, in which case include the hybrid group:

```js
tls.connect({ host: 'example.com', port: 443, ecdhCurve: 'X25519MLKEM768:X25519' });
```

### Disabling classical algorithms

Set in code, per context.

```js
https.createServer({ key, cert, ecdhCurve: 'X25519MLKEM768' }, handler);
```

## Proofs

```proof
node-lts-slim
```
