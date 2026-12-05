---
title: Cloudflare Workers
description: Inbound connections, outbound fetch() and the Web Crypto API in the Workers runtime.
vendor: Cloudflare
website: https://developers.cloudflare.com/workers/
---

[Cloudflare Workers](https://developers.cloudflare.com/workers/) runs customers' JavaScript and WebAssembly code on Cloudflare's network, answering requests and calling other servers with `fetch()`.

Requests reach a Worker over Cloudflare's [visitor connections](/cloudflare/visitor-connections/), so inbound key agreement is hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) by [default when the client supports it](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/). Outbound `fetch()` to third-party servers follows the zone's origin connection settings, so hybrid key agreement is preferred when the destination supports it. A zone setting can restrict it to hybrid only, and destinations that [cannot comply fail with error 525](https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/). Web Crypto offers [ML-KEM](/algorithms/ml-kem/) (768 and 1024) and [ML-DSA](/algorithms/ml-dsa/) (44, 65, 87) behind the `webcrypto_modern_algorithms` compatibility flag, since [2026-10-01](https://blog.cloudflare.com/workers-ml-kem-ml-dsa-support/). Nothing is published about key agreement for [outbound TCP sockets](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/) (`connect()` and `startTls()`).

{: .guidance }
> Add `"compatibility_flags": ["webcrypto_modern_algorithms"]` to `wrangler.jsonc` to use ML-KEM and ML-DSA in `crypto.subtle`.

## Cryptographic operations

- **Requests to a Worker:** the edge terminates [TLS 1.3](/protocols/tls-1.3/) for custom domains and `*.workers.dev`; [signatures planned via Merkle Tree Certificates](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/). See [Visitor connections](/cloudflare/visitor-connections/).
- **Outbound fetch():** Cloudflare is the TLS client, governed by the "Cloudflare to origin" status (X25519MLKEM768); the setting ["applies to all outbound connections for the zone, including `fetch()` requests from Workers"](https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/). See [Origin connections](/cloudflare/origin-connections/).
- **D1, KV, Durable Objects, R2, Workers AI, Hyperdrive:** mostly migrated to X25519MLKEM768, "a long tail of services" remaining; signatures "Not yet".
- [**TCP sockets:** groups offered not documented](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/).
- **Web Crypto without the flag:** classical only ([RSASSA-PKCS1-v1_5, ECDSA P-256/P-384/P-521, Ed25519, X25519](https://developers.cloudflare.com/workers/runtime-apis/web-crypto/)).

| [With `webcrypto_modern_algorithms`](https://developers.cloudflare.com/workers/runtime-apis/web-crypto/) | Operations |
|---|---|
| ML-DSA-44, ML-DSA-65, ML-DSA-87 | {green}sign, verify, generate, import, export |
| ML-KEM-768, ML-KEM-1024 | {green}encapsulate, decapsulate, generate, import, export |
| ML-KEM-512 | not supported ([BoringSSL version does not expose it](https://blog.cloudflare.com/workers-ml-kem-ml-dsa-support/)) |

- Pure algorithms, not hybrids. The API follows a draft and ["may change as the draft evolves"](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#web-crypto-modern-algorithms). SHA-3, ChaCha20-Poly1305 and HPKE from the [same proposal are not implemented](https://blog.cloudflare.com/workers-ml-kem-ml-dsa-support/).

## Versions

| Change | Date | Source |
|---|---|---|
| ML-KEM and ML-DSA in Web Crypto behind `webcrypto_modern_algorithms` | 2026-10-01 | [announcement](https://blog.cloudflare.com/workers-ml-kem-ml-dsa-support/) |
| Outbound `fetch()` follows automatic key exchange | 2026-09-08 | [docs](https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/) |

## Configuration

- Web Crypto: set the flag in `wrangler.jsonc` (`{"compatibility_flags": ["webcrypto_modern_algorithms"]}`), then e.g. `crypto.subtle.generateKey("ML-DSA-44", true, ["sign", "verify"])`; test with [`SubtleCrypto.supports()`](https://blog.cloudflare.com/workers-ml-kem-ml-dsa-support/).
- Outbound `fetch()`: nothing to enable. To disable classical, the zone administrator sets the compliance requirement **Post-quantum hybrid** (`["pqh"]`); it covers `fetch()` from Workers and failing destinations ["will return `525`"](https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/). Cloudflare advises against it if any service your Workers connect to lacks support.
- Requests to a Worker: classical cannot be disabled. Web Crypto: the application chooses.

## Vendor commitments

- 2026-12-03: all products "fully post-quantum" in 2027; [nothing specific to Workers](https://blog.cloudflare.com/project-quantum-leap/). See [Cloudflare](/cloudflare/).
