---
title: Cloudflare visitor connections
description: TLS and QUIC from browsers and other clients to Cloudflare, and the certificates Cloudflare serves.
vendor: Cloudflare
website: https://developers.cloudflare.com/ssl/post-quantum-cryptography/
reviewed: 2026-12-05
---

This page covers the connection from a visitor (a browser, an API client, a mobile app) to Cloudflare for any hostname proxied through Cloudflare. Cloudflare is the TLS server.

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default on every plan, for TLS 1.3 and HTTP/3, when the client offers it.[^1][^2]
- Authentication: classical. Certificates are ECDSA or RSA from public certificate authorities.[^3]
- Planned: [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/), with first issuance targeted for early 2027.[^4][^5]
- Classical key agreement cannot be disabled for visitors. No such setting is documented (checked 2026-12-05).

## Cryptographic operations

### Key agreement with visitors

Cloudflare is the server in [TLS 1.3](/protocols/tls-1.3/), including QUIC. The documentation says: "As of October 2022, all websites and APIs served through Cloudflare over TLS 1.3 support post-quantum hybrid key agreement. However, the connection is only post-quantum secured if the client also supports PQC."[^1]

Two hybrid groups are deployed:[^1]

| Group | TLS identifier | Cloudflare's label |
|---|---|---|
| X25519MLKEM768 | `0x11ec` | Recommended |
| X25519Kyber768Draft00 | `0x6399` | Obsolete |

Post-quantum key agreement is offered only over TLS 1.3: "Cloudflare post-quantum key agreements are only supported in protocols based on TLS 1.3 (including HTTP/3)."[^1] Clients that do not offer a hybrid group connect with classical key agreement such as [X25519](/algorithms/x25519/).

Cloudflare lists these as covered by the same deployment: Workers custom domains and `*.workers.dev`, Pages, R2 public buckets, Stream, Images, API Shield, the Cloudflare API and dashboard, and the browser-to-edge leg of Access self-hosted applications.[^2]

### Certificates served to visitors

Cloudflare authenticates to visitors with certificates from the public [Web PKI](/protocols/web-pki/). The certificate authorities are Let's Encrypt, Google Trust Services and SSL.com, with Sectigo used only for backup certificates. Universal certificates are ECDSA, and also RSA on paid plans; Advanced, Total TLS and SSL for SaaS certificates are ECDSA and RSA.[^3] The documentation does not state the curve or RSA key size (checked 2026-12-05). See [ECDSA P-256](/algorithms/ecdsa-p256/) and [RSA](/algorithms/rsa/).

No post-quantum certificate is served in production. The product status table lists signatures as "Planned via Merkle Tree Certificates".[^2]

In 2026 Cloudflare ran an experiment with Chrome: "We operated a 'bootstrap CA' (a fake CA that stubbed the issuance pipeline) that issued MTCs backed by a traditional certificate chain for a selection of Cloudflare domains on Cloudflare's 'free' plan and served them to 50% of Chrome Beta 146." Cloudflare began winding the experiment down in August 2026.[^5] The certificates in the experiment carried classical signatures.[^5]

## Versions

| Change | Date | Source |
|---|---|---|
| Hybrid key agreement for all sites and APIs over TLS 1.3 | 2022-10 |[^1] |
| Key exchange group visible in analytics and logs (`ClientTLSKeyExchangeGroup`) | 2026-09-29 |[^6] |
| Merkle Tree Certificate experiment with Chrome Beta 146 wound down | 2026-08 |[^5] |

This is a hosted service. The changes apply to all proxied hostnames on all plans.

## Configuration

### Enabling PQC

There is nothing to enable beyond TLS 1.3. Cloudflare writes: "There is no separate post-quantum setting". If a zone shows no X25519MLKEM768 traffic, check that TLS 1.3 is on under **SSL/TLS > Edge Certificates**.[^6]

To see which group each visitor connection used, enable the `ClientTLSKeyExchangeGroup` field in the HTTP requests Logpush dataset, or open the TLS Key Exchange card under **Observability > Analytics > HTTP Traffic**.[^2][^6]

### Disabling classical algorithms

Not possible for visitor connections. No setting is documented that rejects visitors who do not offer a hybrid group (checked 2026-12-05). Turning TLS 1.3 off removes post-quantum key agreement, because it is offered only over TLS 1.3.[^1]

Cloudflare's stated position is that removing classical support on the public web "is not feasible because not every client (browser) will support post-quantum certificates, and servers need to keep supporting these legacy clients".[^7]

## Vendor commitments

- **Merkle Tree Certificates, made 2026-12-03.** "We plan to issue our first MTCs in early 2027, which, as all post-quantum upgrades, will be free. Traffic for hostnames proxied through Cloudflare will be protected with post-quantum certificates." The same post sets 2027 Q1 for being "ready to issue post-quantum MTC certificates".[^4]
- **Public certificate authority, made 2026-09-29.** Cloudflare announced its intent to become a public certificate authority, has "applied for inclusion in the Chrome, Apple, Microsoft, and Mozilla root programs", and states "We are not issuing certificates yet". It plans "the first certificates issued in the first quarter of 2027" as Merkle Tree Certificates.[^8] See [Chrome Root Program](/guidance/chrome-root-program/).
- **Superseded, made 2026-04-07.** The earlier roadmap gave mid-2027 for visitor authentication using Merkle Tree Certificates.[^7]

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
