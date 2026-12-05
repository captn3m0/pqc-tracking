---
title: GitHub webhooks
description: HTTPS deliveries from GitHub to a customer endpoint, with a signed payload.
vendor: GitHub
website: https://docs.github.com/en/webhooks
reviewed: 2026-12-05
---

A webhook is an HTTPS request that GitHub sends to a URL the customer controls. Two things protect it: the TLS connection, where GitHub is the client, and a signature over the payload.

## Summary

- The payload signature is HMAC-SHA256 with a shared secret. It is symmetric and is not affected by the move to post-quantum public-key algorithms.[^1]
- The TLS connection is where public-key cryptography applies. GitHub has not published what its webhook sender offers as a TLS client (checked 2026-12-05).
- The receiving server's own configuration decides what can be negotiated. Whether GitHub would use a hybrid key agreement that the receiver supports is not documented.
- No commitment has been published.

## Cryptographic operations

### Delivery connection

GitHub is the client, over TLS; see [TLS 1.3](/protocols/tls-1.3/). The customer's server is the peer and presents its own certificate.

GitHub does not document the TLS versions, key agreement groups or signature algorithms its webhook sender offers (checked 2026-12-05). State: nothing published. This could be recorded by a client proof that points a webhook at a capture endpoint; none exists yet.

### Payload signature

GitHub is the signer; the customer's server is the verifier. This is a message authentication code, not a public-key signature.

"GitHub uses an HMAC hex digest to compute the hash", sent in the `X-Hub-Signature-256` header, generated "using your webhook's secret token and the payload contents".[^1] "The X-Hub-Signature header uses the HMAC-SHA1 algorithm and is only included for legacy purposes."[^1] The header "will not be present if you have not configured a secret for your webhook".[^1]

State: not affected. HMAC uses a shared secret and no public-key algorithm.

## Configuration

### Enabling PQC

There is no setting on GitHub's side. The receiving server controls its own TLS configuration.

### Disabling classical algorithms

There is no GitHub setting. A receiver could refuse classical key agreement on its own server; whether GitHub's sender would then connect is not documented (checked 2026-12-05).

## Vendor commitments

None published (checked 2026-12-05).

## References

[^1]: GitHub Docs, "Validating webhook deliveries". https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries (accessed 2026-12-05)
