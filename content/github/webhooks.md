---
title: GitHub webhooks
description: HTTPS deliveries from GitHub to a customer endpoint, with a signed payload.
vendor: GitHub
website: https://docs.github.com/en/webhooks
---

[GitHub webhooks](https://docs.github.com/en/webhooks) send an HTTP request to a server of the user's choosing when something happens in a repository or organization.

The payload signature is HMAC-SHA256 with a shared secret, which is symmetric and not affected by the move to post-quantum public-key algorithms.[^1] A delivery captured on 2026-12-05 offered hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/), sent an X25519MLKEM768 key share, and listed [ML-DSA](/algorithms/ml-dsa/) signature schemes among those it accepts from the receiving server; see Proofs. GitHub has not documented this, and no commitment has been published. The receiving server's own configuration decides what is negotiated, and classical groups are still offered.

## Cryptographic operations

- **Delivery connection:** GitHub is the TLS client ([TLS 1.3](/protocols/tls-1.3/)); the customer's server presents its own certificate. TLS versions, groups and signature algorithms offered are not documented (checked 2026-12-05); the proof below records one delivery, which offered TLS 1.3 and TLS 1.2.
- **Payload signature:** GitHub signs, the customer verifies; a message authentication code, not a public-key signature. "GitHub uses an HMAC hex digest to compute the hash", sent in `X-Hub-Signature-256`, using "your webhook's secret token and the payload contents".[^1] "The X-Hub-Signature header uses the HMAC-SHA1 algorithm and is only included for legacy purposes." The header "will not be present if you have not configured a secret for your webhook".[^1] Not affected.

## Configuration

- **Enabling PQC:** no setting on GitHub's side; the receiver controls its own TLS configuration.
- **Disabling classical:** no GitHub setting. A receiver can accept only hybrid groups on its own server; the captured delivery offered them, but a completed handshake with such a receiver has not been observed (checked 2026-12-05).

## Proofs

```proof
github-webhooks
```

## References

[^1]: GitHub Docs, "Validating webhook deliveries". https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries (accessed 2026-12-05)
