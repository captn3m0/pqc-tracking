---
title: Cloudflare
description: Hybrid key agreement on most connections, ML-DSA authentication towards origins, and a public target of 2027 for the rest.
vendor: Cloudflare
website: https://www.cloudflare.com/
---

[Cloudflare](https://www.cloudflare.com/) runs a network that sits in front of websites and origin servers, with tunnels, a zero trust client, DNS, email security and a Workers platform.

Hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) key agreement is the default on visitor connections, connections to origins, Cloudflare Tunnel, the Cloudflare One Client and Email Security, [when the other side supports it](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/). Authentication is post-quantum in one place only: [ML-DSA](/algorithms/ml-dsa/) certificates between Cloudflare and origin servers, while elsewhere the documentation lists signatures as "Not yet" or planned. Customers can disable classical key agreement on connections to origins and on the Cloudflare One Client, but no setting makes visitors use post-quantum key agreement. These features are on every plan at no additional cost, and on 2026-12-03 Cloudflare moved its target for [being "fully post-quantum" from 2029 to 2027](https://blog.cloudflare.com/post-quantum-roadmap/).

{: .target }
> 2027: ["All Cloudflare products and their internal infrastructure are fully post-quantum."](https://blog.cloudflare.com/project-quantum-leap/)

## Cryptographic operations

- **API and dashboard:** X25519MLKEM768, [signatures planned](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/); see [Visitor connections](/cloudflare/visitor-connections/).
- **Stream signed URLs:** customer-signed JWTs ([JOSE](/protocols/jose/)), documented with `RS256` ([RSA](/algorithms/rsa/)); no [post-quantum algorithm documented](https://developers.cloudflare.com/stream/viewing-videos/securing-your-stream/). Access tokens are also RS256; see [Cloudflare One](/cloudflare/zero-trust/).
- **Privacy Pass:** "still relies on classical cryptography, like RSA and elliptic curves"; replacement is research, no date ([2026-11-06](https://blog.cloudflare.com/vole-mole/)).
- **Geo Key Manager:** post-quantum version in closed beta since 2026-10-23, wrapping keys with [HPKE using hybrid ML-KEM-768 and X25519](https://blog.cloudflare.com/post-quantum-geo-key-manager/). See [ML-KEM](/algorithms/ml-kem/) and [X25519](/algorithms/x25519/).
- **Internal network:** "Most internal connections have been migrated to X25519MLKEM768"; signatures ["Not yet"](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/).
- **Roughtime:** no [signature algorithm or post-quantum plan stated](https://developers.cloudflare.com/time-services/roughtime/).
- **Software releases:** `cloudflared` 2026.12.0 publishes SHA-256 [checksums and no signature or attestation files](https://github.com/cloudflare/cloudflared/releases/tag/2026.12.0); package signing algorithms are not published.
- **CIRCL (Go library):** ML-KEM (512, 768, 1024), X-Wing, ML-DSA (44, 65, 87) and SLH-DSA, ["offered as-is, and without a guarantee"](https://github.com/cloudflare/circl/blob/31be93db4772d9482a06c44eb2ed134fdacd2a2b/README.md).

## Versions

| Change | Version or date | Source |
|---|---|---|
| Hybrid key agreement for all sites and APIs served over TLS 1.3 | 2022-10 | [docs](https://developers.cloudflare.com/ssl/post-quantum-cryptography/) |
| Hybrid key agreement advertised to origins | 2023-09 | [announcement](https://blog.cloudflare.com/automatic-key-exchange-for-origins/) |
| ML-DSA certificates for connections to origins | 2026-07-29 | [announcement](https://blog.cloudflare.com/post-quantum-authentication-to-origins/) |
| Automatic key exchange to origins on for all zones | 2026-09-08 | [announcement](https://blog.cloudflare.com/automatic-key-exchange-for-origins/) |
| Target for all products moved from 2029 to 2027 | 2026-12-03 | [announcement](https://blog.cloudflare.com/project-quantum-leap/) |

## Vendor commitments

Current, [2026-12-03](https://blog.cloudflare.com/project-quantum-leap/):

| Done by end of | Milestone |
|---|---|
| 2026 | {orange}"All key system components (like our internal certificate authority) support post-quantum cryptography" |
| 2027 Q1 | {orange}"ready to issue post-quantum MTC certificates" |
| 2027 Q2 | {orange}"Internal and customer-facing interfaces all support post-quantum JWT tokens and post-quantum encrypted and authenticated TLS and SSH." |
| 2027 | {orange}"All Cloudflare products and their internal infrastructure are fully post-quantum"; critical vendors mandated to use post-quantum cryptography |

- Reasons cited: Cloudflare's risk analysis and the [joint statement from US agencies](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities).
- Superseded (2026-04-07, 2029 target): ML-DSA to origins mid-2026 ([met 2026-07-29](https://blog.cloudflare.com/post-quantum-authentication-to-origins/)); [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/) for visitors mid-2027; [Cloudflare One authentication early 2028](https://blog.cloudflare.com/post-quantum-roadmap/). The [documentation still states 2029 as of 2026-12-05](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/); this page uses the newer post.
- On disabling classical: the April 2026 roadmap says doing so "is not feasible because not every client (browser) will support post-quantum certificates", names "PQ HSTS" and certificate transparency as possible downgrade protections, and commits to no post-quantum-only mode.

## Product pages

- [Visitor connections](/cloudflare/visitor-connections/), [Origin connections](/cloudflare/origin-connections/), [Workers](/cloudflare/workers/), [Tunnel](/cloudflare/tunnel/) (`cloudflared`), [Cloudflare One](/cloudflare/zero-trust/), [Cloudflare WAN and IPsec](/cloudflare/magic-wan/), [DNS](/cloudflare/dns/), [Email Security](/cloudflare/email-security/).

## Proofs

```proof
cloudflare-api-https
```
