---
title: Cloudflare
description: Hybrid key agreement on most connections, ML-DSA authentication towards origins, and a public target of 2027 for the rest.
vendor: Cloudflare
website: https://www.cloudflare.com/
---

[Cloudflare](https://www.cloudflare.com/) runs a network that sits in front of websites and origin servers, with tunnels, a zero trust client, DNS, email security and a Workers platform.

Hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) key agreement is the default on visitor connections, connections to origins, Cloudflare Tunnel, the Cloudflare One Client and Email Security, when the other side supports it.[^1] Authentication is post-quantum in one place only: [ML-DSA](/algorithms/ml-dsa/) certificates between Cloudflare and origin servers, while elsewhere the documentation lists signatures as "Not yet" or planned.[^1] Customers can disable classical key agreement on connections to origins and on the Cloudflare One Client, but no setting makes visitors use post-quantum key agreement. These features are on every plan at no additional cost, and on 2026-12-03 Cloudflare moved its target for being "fully post-quantum" from 2029 to 2027.[^2][^3]

{: .target }
> 2027: "All Cloudflare products and their internal infrastructure are fully post-quantum."[^3]

## Cryptographic operations

- **API and dashboard:** X25519MLKEM768, signatures planned; see [Visitor connections](/cloudflare/visitor-connections/).[^1]
- **Stream signed URLs:** customer-signed JWTs ([JOSE](/protocols/jose/)), documented with `RS256` ([RSA](/algorithms/rsa/)); no post-quantum algorithm documented (checked 2026-12-05).[^4] Access tokens are also RS256; see [Cloudflare One](/cloudflare/zero-trust/).
- **Privacy Pass:** "still relies on classical cryptography, like RSA and elliptic curves"; replacement is research, no date (2026-11-06).[^5]
- **Geo Key Manager:** post-quantum version in closed beta since 2026-10-23, wrapping keys with HPKE using hybrid ML-KEM-768 and X25519.[^6] See [ML-KEM](/algorithms/ml-kem/) and [X25519](/algorithms/x25519/).
- **Internal network:** "Most internal connections have been migrated to X25519MLKEM768"; signatures "Not yet".[^1]
- **Roughtime:** no signature algorithm or post-quantum plan stated (checked 2026-12-05).[^7]
- **Software releases:** `cloudflared` 2026.12.0 publishes SHA-256 checksums and no signature or attestation files (checked 2026-12-05);[^8] package signing algorithms are not published.
- **CIRCL (Go library):** ML-KEM (512, 768, 1024), X-Wing, ML-DSA (44, 65, 87) and SLH-DSA, "offered as-is, and without a guarantee".[^9]

## Versions

| Change | Version or date | Source |
|---|---|---|
| Hybrid key agreement for all sites and APIs served over TLS 1.3 | 2022-10 |[^10] |
| Hybrid key agreement advertised to origins | 2023-09 |[^11] |
| ML-DSA certificates for connections to origins | 2026-07-29 |[^12] |
| Automatic key exchange to origins on for all zones | 2026-09-08 |[^11] |
| Target for all products moved from 2029 to 2027 | 2026-12-03 |[^3] |

## Vendor commitments

Current, 2026-12-03:[^3]

| Done by end of | Milestone |
|---|---|
| 2026 | {orange}"All key system components (like our internal certificate authority) support post-quantum cryptography" |
| 2027 Q1 | {orange}"ready to issue post-quantum MTC certificates" |
| 2027 Q2 | {orange}"Internal and customer-facing interfaces all support post-quantum JWT tokens and post-quantum encrypted and authenticated TLS and SSH." |
| 2027 | {orange}"All Cloudflare products and their internal infrastructure are fully post-quantum"; critical vendors mandated to use post-quantum cryptography |

- Reasons cited: Cloudflare's risk analysis and the [joint statement from US agencies](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities).[^3]
- Superseded (2026-04-07, 2029 target): ML-DSA to origins mid-2026 (met 2026-07-29[^12]); [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/) for visitors mid-2027; Cloudflare One authentication early 2028.[^2] The documentation still states 2029 as of 2026-12-05;[^1] this page uses the newer post.
- On disabling classical: the April 2026 roadmap says doing so "is not feasible because not every client (browser) will support post-quantum certificates", names "PQ HSTS" and certificate transparency as possible downgrade protections, and commits to no post-quantum-only mode.[^2]

## Product pages

- [Visitor connections](/cloudflare/visitor-connections/), [Origin connections](/cloudflare/origin-connections/), [Workers](/cloudflare/workers/), [Tunnel](/cloudflare/tunnel/) (`cloudflared`), [Cloudflare One](/cloudflare/zero-trust/), [Cloudflare WAN and IPsec](/cloudflare/magic-wan/), [DNS](/cloudflare/dns/), [Email Security](/cloudflare/email-security/).

## Proofs

```proof
cloudflare-api-https
```

## References

[^1]: Cloudflare Docs, "PQC in Cloudflare products". https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/ (page dated 2026-12-02, accessed 2026-12-05). Opens with: "Cloudflare is targeting 2029 to be fully post-quantum secure across its entire product suite."
[^2]: Cloudflare Blog, "Cloudflare targets 2029 for full post-quantum security", 2026-04-07. https://blog.cloudflare.com/post-quantum-roadmap/ (accessed 2026-12-05). The intermediate milestones are in the roadmap image's text description.
[^3]: Cloudflare Blog, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027", 2026-12-03. https://blog.cloudflare.com/project-quantum-leap/ (accessed 2026-12-05). "our implementation of post-quantum cryptography has always been provided at no additional cost."
[^4]: Cloudflare Docs, "Secure your Stream". https://developers.cloudflare.com/stream/viewing-videos/securing-your-stream/ (accessed 2026-12-05).
[^5]: Cloudflare Blog, post on post-quantum Privacy Pass and MOLE, 2026-11-06. https://blog.cloudflare.com/vole-mole/ (accessed 2026-12-05).
[^6]: Cloudflare Blog, post-quantum Geo Key Manager announcement, 2026-10-23. https://blog.cloudflare.com/post-quantum-geo-key-manager/ (accessed 2026-12-05). "While general availability (GA) is planned for Q1 2027".
[^7]: Cloudflare Docs, "Roughtime". https://developers.cloudflare.com/time-services/roughtime/ (accessed 2026-12-05).
[^8]: cloudflared release 2026.12.0, 2026-12-03. https://github.com/cloudflare/cloudflared/releases/tag/2026.12.0 (accessed 2026-12-05).
[^9]: CIRCL README at commit 31be93d. https://github.com/cloudflare/circl/blob/31be93db4772d9482a06c44eb2ed134fdacd2a2b/README.md (accessed 2026-12-05).
[^10]: Cloudflare Docs, "Post-quantum cryptography (PQC)". https://developers.cloudflare.com/ssl/post-quantum-cryptography/ (accessed 2026-12-05). "As of October 2022, all websites and APIs served through Cloudflare over TLS 1.3 support post-quantum hybrid key agreement."
[^11]: Cloudflare Blog, Automatic Key Exchange announcement, 2026-09-08. https://blog.cloudflare.com/automatic-key-exchange-for-origins/ (accessed 2026-12-05). "Since September 2023, we have advertised support of post-quantum key agreement to origins".
[^12]: Cloudflare Blog, post-quantum authentication to origins, 2026-07-29. https://blog.cloudflare.com/post-quantum-authentication-to-origins/ (accessed 2026-12-05).
