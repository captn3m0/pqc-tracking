---
title: Let's Encrypt
description: Let's Encrypt root and intermediate key algorithms and its plan to issue Merkle Tree Certificates.
vendor: Internet Security Research Group
website: https://letsencrypt.org/
reviewed: 2026-12-05
---

## Summary

- All Let's Encrypt keys are classical: ISRG Root X1 and Root YR use [RSA](/algorithms/rsa/) 4096, ISRG Root X2 and Root YE use ECDSA P-384, intermediates use ECDSA P-384 (YE1, YE2, YE3) or RSA 2048 (YR1, YR2, YR3).[^1]
- Planned: Merkle Tree Certificates using [ML-DSA](/algorithms/ml-dsa/); no ML-DSA X.509 certificate is announced as available (checked 2026-12-05), though Let's Encrypt is "tracking" ML-DSA in X.509 and TLS.[^2][^3]
- The ACME server's TLS groups are recorded by the proof below; the documentation does not state them (checked 2026-12-05).

{: .target }
> 2026-12-03: Let's Encrypt is "aiming to make MTCs generally available in early February 2027", with no committed timeline.[^2]

## Mitigation

From the 2026-06-03 post: "If you operate servers, please ensure they support hybrid post-quantum key exchange (X25519MLKEM768)."[^3] See [X25519MLKEM768](/algorithms/x25519mlkem768/).

For ACME client authors, from the 2026-12-03 post: "add support for profiles, ensure ML-DSA is a supported algorithm, and add support for acquiring landmark relative certificates."[^2]

## Proofs

```proof
letsencrypt-acme-https
```

## References

[^1]: Let's Encrypt, "Chains of Trust", last updated 2026-11-11. https://letsencrypt.org/certificates/ (accessed 2026-12-05)
[^2]: Let's Encrypt, "Cryptographic Algorithm Plans and Recommendations", 2026-12-03. https://letsencrypt.org/2026/12/03/crypto-algorithms.html (accessed 2026-12-05)
[^3]: Let's Encrypt, "A Post-Quantum Future for Let's Encrypt", 2026-06-03. https://letsencrypt.org/2026/06/03/pq-certs.html (accessed 2026-12-05)
