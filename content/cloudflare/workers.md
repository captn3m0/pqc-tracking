---
title: Cloudflare Workers
description: Inbound connections, outbound fetch() and the Web Crypto API in the Workers runtime.
vendor: Cloudflare
website: https://developers.cloudflare.com/workers/
reviewed: 2026-12-05
---

Workers is Cloudflare's serverless runtime. A Worker receives requests through Cloudflare's edge, can make outbound requests, and can run cryptographic operations itself through the Web Crypto API.

## Summary

- Inbound: requests reach a Worker over Cloudflare's [visitor connections](/cloudflare/visitor-connections/), so key agreement is hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) by default when the client supports it.[^1]
- Outbound `fetch()` to third-party servers follows the zone's origin connection settings: hybrid key agreement is preferred when the destination supports it.[^1][^2]
- A zone setting can restrict outbound `fetch()` to hybrid key agreement only. Destinations that cannot comply fail with error 525.[^2]
- Web Crypto: [ML-KEM](/algorithms/ml-kem/) (768 and 1024) and [ML-DSA](/algorithms/ml-dsa/) (44, 65, 87) are available behind the `webcrypto_modern_algorithms` compatibility flag, since 2026-10-01.[^3][^4]
- Nothing is published about key agreement for outbound TCP sockets (`connect()` and `startTls()`), checked 2026-12-05.[^5]

## Cryptographic operations

### Requests to a Worker

Cloudflare's edge terminates [TLS 1.3](/protocols/tls-1.3/) for Workers custom domains and `*.workers.dev` hostnames. These are listed among the products covered by the visitor-to-edge deployment: key agreement with X25519MLKEM768, signatures planned through Merkle Tree Certificates.[^1] The Worker does not take part in the handshake. See [Visitor connections](/cloudflare/visitor-connections/).

### Outbound fetch()

When a Worker calls a third-party server with `fetch()`, Cloudflare is the TLS client. Cloudflare's documentation says this "is governed by the Cloudflare to origin section" of its status page, which lists key agreement with X25519MLKEM768.[^1] The automatic key exchange setting "applies to all outbound connections for the zone, including `fetch()` requests from Workers".[^2] See [Origin connections](/cloudflare/origin-connections/).

### Connections to Cloudflare storage and services

Calls from a Worker to D1, KV, Durable Objects, R2, Workers AI and Hyperdrive travel over Cloudflare's internal network. Cloudflare describes key agreement there as mostly migrated to X25519MLKEM768, with "a long tail of services" remaining, and signatures as "Not yet".[^1]

### Outbound TCP sockets

Workers can open TCP sockets with `connect()` and upgrade them with `startTls()`. The documentation for these APIs does not say which key agreement groups are offered (checked 2026-12-05).[^5]

### Web Crypto API

Code in a Worker can generate keys, sign, verify and encapsulate through `crypto.subtle`. Without the flag below, the public-key algorithms are classical, including RSASSA-PKCS1-v1_5, ECDSA (P-256, P-384, P-521), Ed25519 and X25519.[^4]

With the `webcrypto_modern_algorithms` flag:[^4]

| Algorithm | Operations |
|---|---|
| ML-DSA-44, ML-DSA-65, ML-DSA-87 | sign, verify, generate, import, export |
| ML-KEM-768, ML-KEM-1024 | encapsulate, decapsulate, generate, import, export |
| ML-KEM-512 | not supported |

These are pure algorithms, not hybrids. Combining them with a classical algorithm is left to the application. The API follows a draft specification, and Cloudflare notes "The API may change as the draft evolves."[^6]

ML-KEM-512 is absent "because the BoringSSL version used by Workers does not expose it". SHA-3, ChaCha20-Poly1305 and HPKE from the same proposal are not implemented.[^3]

## Versions

| Change | Date | Source |
|---|---|---|
| ML-KEM and ML-DSA in Web Crypto behind `webcrypto_modern_algorithms` | 2026-10-01 |[^3] |
| Outbound `fetch()` follows automatic key exchange | 2026-09-08 |[^2][^7] |

Workers is a hosted runtime. Changes apply to all accounts; the Web Crypto change needs the flag.

## Configuration

### Enabling PQC

**Web Crypto.** Add the flag to `wrangler.jsonc`:[^3]

```
{
  "compatibility_flags": ["webcrypto_modern_algorithms"]
}
```

Then, for example:

```
const keys = await crypto.subtle.generateKey("ML-DSA-44", true, ["sign", "verify"]);
```

Use `SubtleCrypto.supports()` to test for an algorithm before relying on it.[^3]

**Outbound fetch().** Nothing to enable. The destination must support X25519MLKEM768 over TLS 1.3.

### Disabling classical algorithms

**Outbound fetch(): possible, by the zone administrator.** Setting the zone's compliance requirement to **Post-quantum hybrid** (API value `["pqh"]`) restricts outbound TLS 1.3 connections to hybrid key agreement. "This restriction applies to all TLS 1.3 connections made in the context of the zone, including outbound `fetch()` calls from Workers running under that zone." Destinations that do not support it "will return `525`".[^2]

Cloudflare's advice: "If any service your origin or Workers connect to does not support the required key exchange algorithm, do not set a compliance requirement."[^2]

**Requests to a Worker: not possible.** See [Visitor connections](/cloudflare/visitor-connections/).

**Web Crypto.** The application chooses its algorithms. Nothing in the runtime prevents use of classical ones.

## Vendor commitments

Cloudflare's company-wide target, made 2026-12-03, is for all products to be "fully post-quantum" in 2027.[^8] There is no commitment specific to Workers. See [Cloudflare](/cloudflare/).

## References

[^1]: Cloudflare Docs, "PQC in Cloudflare products". https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/ (accessed 2026-12-05).
[^2]: Cloudflare Docs, "Automatic key exchange to origins". https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/ (accessed 2026-12-05).
[^3]: Cloudflare Blog, ML-KEM and ML-DSA in Workers Web Crypto, 2026-10-01. https://blog.cloudflare.com/workers-ml-kem-ml-dsa-support/ (accessed 2026-12-05). "This support is available behind the webcrypto_modern_algorithms compatibility flag while the specification is still moving."
[^4]: Cloudflare Docs, "Web Crypto", Supported algorithms. https://developers.cloudflare.com/workers/runtime-apis/web-crypto/ (accessed 2026-12-05).
[^5]: Cloudflare Docs, "TCP sockets". https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/ (accessed 2026-12-05).
[^6]: Cloudflare Docs, "Compatibility flags", Web Crypto modern algorithms. https://developers.cloudflare.com/workers/configuration/compatibility-flags/#web-crypto-modern-algorithms (accessed 2026-12-05).
[^7]: Cloudflare Blog, Automatic Key Exchange announcement, 2026-09-08. https://blog.cloudflare.com/automatic-key-exchange-for-origins/ (accessed 2026-12-05).
[^8]: Cloudflare Blog, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027", 2026-12-03. https://blog.cloudflare.com/project-quantum-leap/ (accessed 2026-12-05).
