---
title: Cloudflare visitor connections
description: TLS and QUIC from browsers and other clients to Cloudflare, and the certificates Cloudflare serves.
vendor: Cloudflare
website: https://developers.cloudflare.com/ssl/post-quantum-cryptography/
---

Visitor connections are the TLS and HTTP/3 connections that browsers and other clients make to a site served through [Cloudflare](https://developers.cloudflare.com/ssl/post-quantum-cryptography/).

Hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default on every plan for TLS 1.3 and HTTP/3 when the client offers it.[^1][^2] Certificates are ECDSA or RSA from public certificate authorities, so authentication is classical.[^3] Cloudflare plans [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/), with first issuance targeted for early 2027.[^4][^5] Classical key agreement cannot be disabled for visitors, and no such setting is documented (checked 2026-12-05).

{: .target }
> "We plan to issue our first MTCs in early 2027"; 2027 Q1 for being "ready to issue post-quantum MTC certificates" (2026-12-03).[^4]

{: .guidance }
> Keep TLS 1.3 on under **SSL/TLS > Edge Certificates**; there is "no separate post-quantum setting".[^6]

## Cryptographic operations

### Key agreement with visitors

- Cloudflare is the [TLS 1.3](/protocols/tls-1.3/) server, including QUIC. The connection is post-quantum only if the client supports it; groups are offered only over TLS 1.3 (including HTTP/3).[^1] Others use classical groups such as [X25519](/algorithms/x25519/).

| Group | TLS identifier | Cloudflare's label |
|---|---|---|
| X25519MLKEM768 | `0x11ec` | Recommended |
| X25519Kyber768Draft00 | `0x6399` | Obsolete |

- Same deployment: Workers custom domains and `*.workers.dev`, Pages, R2 public buckets, Stream, Images, API Shield, the Cloudflare API and dashboard, and the browser-to-edge leg of Access self-hosted applications.[^2]

### Certificates served to visitors

- [Web PKI](/protocols/web-pki/) certificates from Let's Encrypt, Google Trust Services and SSL.com (Sectigo only for backups). Universal: ECDSA, plus RSA on paid plans; Advanced, Total TLS, SSL for SaaS: ECDSA and RSA.[^3] Curve and key size not stated (checked 2026-12-05). See [ECDSA P-256](/algorithms/ecdsa-p256/) and [RSA](/algorithms/rsa/).
- No post-quantum certificate is served in production; signatures are "Planned via Merkle Tree Certificates".[^2]
- 2026 Chrome experiment: a "bootstrap CA" issued MTCs backed by a traditional chain for some free-plan domains, served to 50% of Chrome Beta 146; wound down from August 2026. The certificates carried classical signatures.[^5]

## Versions

| Change | Date | Source |
|---|---|---|
| Hybrid key agreement for all sites and APIs over TLS 1.3 | 2022-10 |[^1] |
| "over 50% (and rising!) of human traffic is protected against store-now/decrypt-later" | 2025-10-28 |[^20] |
| Key exchange group in analytics and logs (`ClientTLSKeyExchangeGroup`) | 2026-09-29 |[^6] |
| Merkle Tree Certificate experiment with Chrome Beta 146 wound down | 2026-08 |[^5] |

## Configuration

- Enabling: nothing beyond TLS 1.3. If no X25519MLKEM768 traffic shows, check TLS 1.3 under **SSL/TLS > Edge Certificates**.[^6]
- Visibility: `ClientTLSKeyExchangeGroup` in the HTTP requests Logpush dataset, or the TLS Key Exchange card under **Observability > Analytics > HTTP Traffic**.[^2][^6]
- Disabling classical: no setting rejects visitors without a hybrid group (checked 2026-12-05); turning TLS 1.3 off removes post-quantum key agreement.[^1] Cloudflare: removal "is not feasible because not every client (browser) will support post-quantum certificates".[^7]

## Vendor commitments

- 2026-12-03: first MTCs in early 2027, free.[^4]
- 2026-09-29: public certificate authority; "applied for inclusion in the Chrome, Apple, Microsoft, and Mozilla root programs"; "We are not issuing certificates yet"; first certificates (MTCs) in 2027 Q1.[^8] See [Chrome Root Program](https://blog.google/security/keeping-https-connections-safe-in-chrome/).
- Superseded, 2026-04-07: visitor MTC authentication by mid-2027.[^7]

## Proofs

```proof
cloudflare-https
cloudflare-pq-test
```

## References

[^1]: Cloudflare Docs, "Post-quantum cryptography (PQC)". https://developers.cloudflare.com/ssl/post-quantum-cryptography/ (accessed 2026-12-05).
[^2]: Cloudflare Docs, "PQC in Cloudflare products". https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/ (accessed 2026-12-05).
[^3]: Cloudflare Docs, "Certificate authorities". https://developers.cloudflare.com/ssl/reference/certificate-authorities/ (accessed 2026-12-05).
[^4]: Cloudflare Blog, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027", 2026-12-03. https://blog.cloudflare.com/project-quantum-leap/ (accessed 2026-12-05).
[^5]: Cloudflare Blog, post on a post-quantum certificate authority with Merkle Tree Certificates, 2026-09-29. https://blog.cloudflare.com/pq-ca-with-mtcs/ (accessed 2026-12-05). "because we tested MTCs with classical signatures, we expect an even greater improvement with post-quantum signatures."
[^6]: Cloudflare Blog, post-quantum visibility announcement, 2026-09-29. https://blog.cloudflare.com/post-quantum-visibility/ (accessed 2026-12-05).
[^7]: Cloudflare Blog, "Cloudflare targets 2029 for full post-quantum security", 2026-04-07. https://blog.cloudflare.com/post-quantum-roadmap/ (accessed 2026-12-05).
[^8]: Cloudflare Blog, certificate authority announcement, 2026-09-29. https://blog.cloudflare.com/cloudflare-certificate-authority/ (accessed 2026-12-05).
[^20]: Cloudflare Blog, Bas Westerbaan, "State of the post-quantum Internet in 2025", 2025-10-28. https://blog.cloudflare.com/pq-2025/ (accessed 2026-12-05)
