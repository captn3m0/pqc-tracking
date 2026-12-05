---
title: Cloudflare
description: Hybrid key agreement on most connections, ML-DSA authentication towards origins, and a public target of 2027 for the rest.
vendor: Cloudflare
website: https://www.cloudflare.com/
reviewed: 2026-12-05
---

Cloudflare operates a reverse proxy and CDN, a Zero Trust and WAN service (Cloudflare One), a developer platform (Workers), authoritative DNS and the 1.1.1.1 public resolver. This page covers company-wide commitments and the smaller uses that do not have a page of their own. Each main product has its own page, listed at the end.

## Summary

- Key agreement is hybrid ([X25519MLKEM768](/algorithms/x25519mlkem768/)) by default on visitor connections, connections to origins, Cloudflare Tunnel, the Cloudflare One Client and Email Security, when the other side supports it.[^1]
- Authentication is post-quantum in one place only: [ML-DSA](/algorithms/ml-dsa/) certificates on connections between Cloudflare and origin servers. Everywhere else the documentation lists signatures as "Not yet" or planned.[^1]
- On 2026-12-03 Cloudflare moved its target for being "fully post-quantum" from 2029 to 2027.[^2][^3]
- Classical key agreement can be disabled by the customer on connections to origins and on the Cloudflare One Client. No setting is documented that makes visitors use post-quantum key agreement. See the product pages.
- Cloudflare says its post-quantum features are available on every plan at no additional cost.[^3]

## Cryptographic operations

The main operations are on the product pages. The ones below are too small for a page.

### Cloudflare API and dashboard

Cloudflare lists "The Cloudflare API and dashboard" among the hostnames covered by its visitor-to-edge deployment: key agreement with X25519MLKEM768, signatures planned.[^1] See [Visitor connections](/cloudflare/visitor-connections/).

### Stream signed URLs

Stream signed URL tokens are JSON Web Tokens ([JOSE](/protocols/jose/)) that the customer signs with a key created through the Stream API. The documented example uses `alg: "RS256"` and `RSASSA-PKCS1-v1_5`.[^4] This is classical ([RSA](/algorithms/rsa/)). No post-quantum algorithm is documented for these tokens (checked 2026-12-05).

Access application tokens are also RS256; see [Cloudflare One](/cloudflare/zero-trust/).

### Privacy Pass

Cloudflare issues and redeems Privacy Pass tokens, which rest on blind signatures. Cloudflare wrote on 2026-11-06: "Privacy Pass still relies on classical cryptography, like RSA and elliptic curves."[^5] The same post describes research into a replacement and gives no deployment date.

### Geo Key Manager

A post-quantum Geo Key Manager for the Data Localization Suite entered closed beta on 2026-10-23. It wraps customer keys using HPKE with a hybrid of ML-KEM-768 and X25519.[^6] See [ML-KEM](/algorithms/ml-kem/) and [X25519](/algorithms/x25519/).

### Internal network

Cloudflare describes key agreement between its own data centres and services as in progress: "Most internal connections have been migrated to X25519MLKEM768. A long tail of services is still in the process of being upgraded." Signatures on internal connections are listed as "Not yet".[^1]

### Time services

Cloudflare runs public NTP, NTS and Roughtime services. The Roughtime documentation does not state a signature algorithm or any post-quantum plan (checked 2026-12-05).[^7]

### Software releases

`cloudflared` releases on GitHub publish SHA-256 checksums in the release notes; the release assets for 2026.12.0 contain no signature or attestation files (checked 2026-12-05).[^8] Nothing is published about the algorithms used to sign Cloudflare's packages or installers.

### CIRCL

CIRCL is Cloudflare's open source Go cryptography library. Its README lists ML-KEM (512, 768, 1024), X-Wing, ML-DSA (44, 65, 87) and SLH-DSA, and says the library "is offered as-is, and without a guarantee".[^9]

## Versions

| Change | Version or date | Source |
|---|---|---|
| Hybrid key agreement for all sites and APIs served over TLS 1.3 | 2022-10 |[^10] |
| Hybrid key agreement advertised to origins | 2023-09 |[^11] |
| ML-DSA certificates for connections to origins | 2026-07-29 |[^12] |
| Automatic key exchange to origins on for all zones | 2026-09-08 |[^11] |
| Target for all products moved from 2029 to 2027 | 2026-12-03 |[^3] |

## Vendor commitments

### Current, made 2026-12-03

> "Earlier this year we announced we planned to be fully post-quantum by 2029. We are accelerating that plan to complete the work next year, 2027."[^3]

The post gives this timeline:

| Done by end of | Milestone |
|---|---|
| 2026 | "All key system components (like our internal certificate authority) support post-quantum cryptography" |
| 2027 Q1 | "Cloudflare is ready to issue post-quantum MTC certificates, to support the WebPKI and our future Certificate Authority." |
| 2027 Q2 | "Internal and customer-facing interfaces all support post-quantum JWT tokens and post-quantum encrypted and authenticated TLS and SSH." |
| 2027 | "All Cloudflare products and their internal infrastructure are fully post-quantum. Cloudflare will mandate that critical vendors use post-quantum cryptography to protect our data." |

The post cites Cloudflare's own risk analysis and the [joint statement from US agencies](/guidance/us-joint-statement-2026-12/) as the reasons for the change.

### Superseded, made 2026-04-07

Cloudflare's earlier roadmap targeted 2029, with these intermediate milestones: ML-DSA authentication to origins in mid-2026; visitor authentication using [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/) in mid-2027; Cloudflare One authentication in early 2028.[^2] The first of these was met on 2026-07-29.[^12] The rest are superseded by the 2027 target.

As of 2026-12-05 Cloudflare's documentation still states the 2029 target.[^1] The blog post of 2026-12-03 is the newer source, and this page relies on it.

### On disabling classical algorithms

The April 2026 roadmap says: "Systems must disable support for quantum-vulnerable cryptography to be secure against downgrade attacks. In larger, especially federated systems such as the web, this is not feasible because not every client (browser) will support post-quantum certificates". It names "PQ HSTS" and certificate transparency as possible downgrade protections for HTTPS.[^2] It does not commit to a post-quantum-only mode for Cloudflare's own products.

## Product pages

- [Visitor connections](/cloudflare/visitor-connections/): TLS and QUIC from browsers and clients to Cloudflare, and the certificates served.
- [Origin connections](/cloudflare/origin-connections/): TLS from Cloudflare to customer origin servers.
- [Workers](/cloudflare/workers/): outbound connections and the Web Crypto API.
- [Tunnel](/cloudflare/tunnel/): `cloudflared`.
- [Cloudflare One](/cloudflare/zero-trust/): the device client, Gateway, Access and SSH.
- [Cloudflare WAN and IPsec](/cloudflare/magic-wan/).
- [DNS](/cloudflare/dns/): DNSSEC signing, the 1.1.1.1 resolver and Registrar.
- [Email Security](/cloudflare/email-security/).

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
