---
title: Cloudflare origin connections
description: TLS from Cloudflare to customer origin servers, including ML-DSA certificates and a setting that allows only hybrid key agreement.
vendor: Cloudflare
website: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/
reviewed: 2026-12-05
---

This page covers the connection from Cloudflare to a customer's origin server. Cloudflare is the TLS client. Origins reached through Cloudflare Tunnel are on the [Tunnel](/cloudflare/tunnel/) page.

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default on all plans when the origin supports it over TLS 1.3.[^1]
- Authentication: [ML-DSA](/algorithms/ml-dsa/) certificates are available in both directions, through Authenticated Origin Pulls and Custom Origin Trust Store. Both need configuration.[^2]
- Classical key agreement can be disabled by the customer: the "Post-quantum hybrid" compliance requirement allows only hybrid groups, and origins that cannot comply fail with error 525.[^1]
- Classical authentication can be disabled by the customer, by trusting only ML-DSA certificate authorities on each side. There is no single switch.[^2]
- Origin CA certificates and the shared Global Authenticated Origin Pulls certificate remain classical or unstated.[^2][^3]

## Cryptographic operations

### Key agreement with origins

Cloudflare is the client in [TLS 1.3](/protocols/tls-1.3/). A feature called automatic key exchange scans each zone's origins about once a month to learn which groups they support, and then sends that key share first. "When an origin supports both classical and post-quantum key agreements, Cloudflare prefers a post-quantum key agreement."[^1]

Cloudflare continues to advertise the other allowed groups, so an origin that wants a different one can ask for it with a HelloRetryRequest.[^1] The scan tests X25519, P-256, P-384, P-521 and X25519MLKEM768.[^4]

Automatic key exchange applies when the zone uses Full, Full (strict) or Strict (SSL-Only Origin Pull) mode, the origin negotiates TLS 1.3, and the zone does not connect through Cloudflare Tunnel.[^1]

### Cloudflare verifying the origin's certificate

Under Full (strict) mode Cloudflare checks the origin certificate against a default trust store of public certificate authorities and Cloudflare's Origin CA. Custom Origin Trust Store (COTS) lets a customer replace that store with certificate authorities of their own, and accepts ML-DSA authorities. COTS requires Advanced Certificate Manager.[^5]

The supported parameter sets are ML-DSA-44, ML-DSA-65 and ML-DSA-87; Cloudflare recommends ML-DSA-44 "for most applications".[^5]

### Cloudflare authenticating to the origin

Authenticated Origin Pulls (AOP) has Cloudflare present a client certificate to the origin. "Zone-level and per-hostname AOP support ML-DSA (FIPS 204) post-quantum client certificates."[^6] AOP is available on all plans.[^5]

The Global AOP scope "uses a Cloudflare-provided certificate and is not configurable".[^2] Cloudflare has said ML-DSA for the global level will come later, without a date.[^5] The algorithm of the current global certificate is not stated in the documentation (checked 2026-12-05).

AOP is not compatible with origins connected through Cloudflare Tunnel.[^6]

### Origin CA certificates

Cloudflare issues Origin CA certificates for customers to install on origins. The key type "can be RSA or ECC", and Cloudflare publishes an ECC root and an RSA root.[^3] No ML-DSA Origin CA is documented (checked 2026-12-05). This is classical.

## Versions

| Change | Date | Source |
|---|---|---|
| Hybrid key agreement advertised to origins | 2023-09 |[^4] |
| ML-DSA in Custom Origin Trust Store and in zone-level and per-hostname AOP | 2026-07-29 |[^5] |
| Automatic key exchange announced, on for all zones | 2026-09-08 |[^1][^4] |

The documentation dates ML-DSA support as "Since mid-2026".[^2]

## Configuration

### Enabling PQC

**Key agreement.** Nothing to enable on the Cloudflare side: "Automatic key exchange is on for all existing zones and on by default for new zones."[^1] The origin must support X25519MLKEM768 over TLS 1.3. To test the origin:

```
bssl client -connect <YOUR_ORIGIN>:443 -curves X25519MLKEM768
```

The setting is in the dashboard under **SSL/TLS > Overview > Origin connection & post-quantum encryption**.[^1]

**Authentication.** Generate an ML-DSA certificate authority and leaf certificate with OpenSSL 3.5.0 or later. Private keys must be in the seed-only encoding:[^2]

```
openssl genpkey -algorithm mldsa44 \
  -provparam ml-dsa.output_formats=seed-only -out ca.key
```

Then upload the certificate authority to Custom Origin Trust Store, or upload the client certificate to zone-level or per-hostname AOP. The origin must negotiate TLS 1.3.[^2]

Uploading a COTS certificate authority "replaces the default publicly trusted CAs for the zone".[^2]

### Disabling classical algorithms

**Key agreement: possible, by the customer, per zone.** Set the compliance requirement to **Post-quantum hybrid** (API value `["pqh"]`), which "Allows only hybrid post-quantum key agreements."[^1]

| Selection | API value |
|---|---|
| No selection | `[]` |
| Post-quantum hybrid | `["pqh"]` |
| FIPS | `["fips"]` |
| Post-quantum hybrid and FIPS | `["pqh", "fips"]` |

What happens to peers that cannot comply: "Destination servers that do not support the required key exchange algorithm will fail the TLS handshake and return a 525 error." The requirement applies only to TLS 1.3 connections, and also to `fetch()` calls from [Workers](/cloudflare/workers/) running under the zone.[^1]

**Authentication: possible, by the customer, with no single switch.** Cloudflare's guidance:[^2]

- COTS: "Upload only ML-DSA certificate authorities." If a classical authority remains in the store, Cloudflare still accepts an origin certificate that chains to it.
- AOP: "Configure your origin server to require the ML-DSA client certificate and to reject classical client certificates."

The older Origin Post-Quantum Encryption API is deprecated.[^1]

## Vendor commitments

- **Merkle Tree Certificates for origins, made 2026-07-29.** "For customers who stick with the WebPKI, don't worry: we'll add MTC support on the Cloudflare-to-origin connection in the future." No date.[^5] See [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/).
- **Global AOP, made 2026-07-29.** ML-DSA for the global configuration level "will be prioritized at a later date".[^5]
- **Met.** The April 2026 roadmap targeted mid-2026 for ML-DSA authentication to origins.[^7] It shipped on 2026-07-29.[^5]

## References

[^1]: Cloudflare Docs, "Automatic key exchange to origins". https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/ (accessed 2026-12-05).
[^2]: Cloudflare Docs, "Post-quantum between Cloudflare and origin servers". https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/ (accessed 2026-12-05).
[^3]: Cloudflare Docs, "Cloudflare origin CA". https://developers.cloudflare.com/ssl/origin-configuration/origin-ca/ (accessed 2026-12-05).
[^4]: Cloudflare Blog, Automatic Key Exchange announcement, 2026-09-08. https://blog.cloudflare.com/automatic-key-exchange-for-origins/ (accessed 2026-12-05).
[^5]: Cloudflare Blog, post-quantum authentication to origins, 2026-07-29. https://blog.cloudflare.com/post-quantum-authentication-to-origins/ (accessed 2026-12-05).
[^6]: Cloudflare Docs, "Authenticated Origin Pulls (mTLS)". https://developers.cloudflare.com/ssl/origin-configuration/authenticated-origin-pull/ (accessed 2026-12-05).
[^7]: Cloudflare Blog, "Cloudflare targets 2029 for full post-quantum security", 2026-04-07. https://blog.cloudflare.com/post-quantum-roadmap/ (accessed 2026-12-05).
