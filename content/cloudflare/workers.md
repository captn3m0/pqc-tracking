---
title: Cloudflare Workers
description: Inbound connections, outbound fetch() and the Web Crypto API in the Workers runtime.
vendor: Cloudflare
website: https://developers.cloudflare.com/workers/
---

[Cloudflare Workers](https://developers.cloudflare.com/workers/) runs customers' JavaScript and WebAssembly code on Cloudflare's network, answering requests and calling other servers with `fetch()`.

Requests reach a Worker over Cloudflare's [visitor connections](/cloudflare/visitor-connections/), so inbound key agreement is hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) by default when the client supports it.[^1] Outbound `fetch()` to third-party servers follows the zone's origin connection settings, so hybrid key agreement is preferred when the destination supports it. A zone setting can restrict it to hybrid only, and destinations that cannot comply fail with error 525.[^1][^2] Web Crypto offers [ML-KEM](/algorithms/ml-kem/) (768 and 1024) and [ML-DSA](/algorithms/ml-dsa/) (44, 65, 87) behind the `webcrypto_modern_algorithms` compatibility flag, since 2026-10-01.[^3][^4] Nothing is published about key agreement for outbound TCP sockets (`connect()` and `startTls()`), as checked on 2026-12-05.[^5]

{: .guidance }
> Add `"compatibility_flags": ["webcrypto_modern_algorithms"]` to `wrangler.jsonc` to use ML-KEM and ML-DSA in `crypto.subtle`.[^3]

## Cryptographic operations

- **Requests to a Worker:** the edge terminates [TLS 1.3](/protocols/tls-1.3/) for custom domains and `*.workers.dev`; signatures planned via Merkle Tree Certificates.[^1] See [Visitor connections](/cloudflare/visitor-connections/).
- **Outbound fetch():** Cloudflare is the TLS client, governed by the "Cloudflare to origin" status (X25519MLKEM768); the setting "applies to all outbound connections for the zone, including `fetch()` requests from Workers".[^1][^2] See [Origin connections](/cloudflare/origin-connections/).
- **D1, KV, Durable Objects, R2, Workers AI, Hyperdrive:** mostly migrated to X25519MLKEM768, "a long tail of services" remaining; signatures "Not yet".[^1]
- **TCP sockets:** groups offered not documented (checked 2026-12-05).[^5]
- **Web Crypto without the flag:** classical only (RSASSA-PKCS1-v1_5, ECDSA P-256/P-384/P-521, Ed25519, X25519).[^4]

| With `webcrypto_modern_algorithms`[^4] | Operations |
|---|---|
| ML-DSA-44, ML-DSA-65, ML-DSA-87 | {green}sign, verify, generate, import, export |
| ML-KEM-768, ML-KEM-1024 | {green}encapsulate, decapsulate, generate, import, export |
| ML-KEM-512 | not supported (BoringSSL version does not expose it)[^3] |

- Pure algorithms, not hybrids. The API follows a draft and "may change as the draft evolves".[^6] SHA-3, ChaCha20-Poly1305 and HPKE from the same proposal are not implemented.[^3]

## Versions

| Change | Date | Source |
|---|---|---|
| ML-KEM and ML-DSA in Web Crypto behind `webcrypto_modern_algorithms` | 2026-10-01 |[^3] |
| Outbound `fetch()` follows automatic key exchange | 2026-09-08 |[^2][^7] |

## Configuration

- Web Crypto: set the flag in `wrangler.jsonc` (`{"compatibility_flags": ["webcrypto_modern_algorithms"]}`), then e.g. `crypto.subtle.generateKey("ML-DSA-44", true, ["sign", "verify"])`; test with `SubtleCrypto.supports()`.[^3]
- Outbound `fetch()`: nothing to enable. To disable classical, the zone administrator sets the compliance requirement **Post-quantum hybrid** (`["pqh"]`); it covers `fetch()` from Workers and failing destinations "will return `525`".[^2] Cloudflare advises against it if any service your Workers connect to lacks support.[^2]
- Requests to a Worker: classical cannot be disabled. Web Crypto: the application chooses.

## Vendor commitments

- 2026-12-03: all products "fully post-quantum" in 2027; nothing specific to Workers.[^8] See [Cloudflare](/cloudflare/).

## References

[^1]: Cloudflare Docs, "PQC in Cloudflare products". https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/ (accessed 2026-12-05).
[^2]: Cloudflare Docs, "Automatic key exchange to origins". https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/ (accessed 2026-12-05).
[^3]: Cloudflare Blog, ML-KEM and ML-DSA in Workers Web Crypto, 2026-10-01. https://blog.cloudflare.com/workers-ml-kem-ml-dsa-support/ (accessed 2026-12-05). "This support is available behind the webcrypto_modern_algorithms compatibility flag while the specification is still moving."
[^4]: Cloudflare Docs, "Web Crypto", Supported algorithms. https://developers.cloudflare.com/workers/runtime-apis/web-crypto/ (accessed 2026-12-05).
[^5]: Cloudflare Docs, "TCP sockets". https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/ (accessed 2026-12-05).
[^6]: Cloudflare Docs, "Compatibility flags", Web Crypto modern algorithms. https://developers.cloudflare.com/workers/configuration/compatibility-flags/#web-crypto-modern-algorithms (accessed 2026-12-05).
[^7]: Cloudflare Blog, Automatic Key Exchange announcement, 2026-09-08. https://blog.cloudflare.com/automatic-key-exchange-for-origins/ (accessed 2026-12-05).
[^8]: Cloudflare Blog, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027", 2026-12-03. https://blog.cloudflare.com/project-quantum-leap/ (accessed 2026-12-05).
