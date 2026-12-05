---
title: Let's Encrypt
description: Root and intermediate key algorithms, the plan to issue Merkle Tree Certificates, certificate lifetime changes and ACME client implications.
vendor: Internet Security Research Group
website: https://letsencrypt.org/
reviewed: 2026-12-05
---

Let's Encrypt is a free certificate authority run by ISRG. It issues certificates to subscribers through the ACME protocol. It is a signer and issuer: it does not terminate TLS for subscribers' sites.

## Summary

- All Let's Encrypt keys are classical: ISRG Root X1 and Root YR use RSA 4096, ISRG Root X2 and Root YE use ECDSA P-384, intermediates use ECDSA P-384 (YE1, YE2, YE3) or RSA 2048 (YR1, YR2, YR3).[^1]
- Post-quantum plan: Merkle Tree Certificates using [ML-DSA](/algorithms/ml-dsa/). On 2026-12-03 Let's Encrypt said it is "aiming to make MTCs generally available in early February 2027".[^2]
- No ML-DSA X.509 certificate is announced as available (checked 2026-12-05). The June 2026 post said Let's Encrypt is also "tracking" ML-DSA in X.509 and TLS.[^3]
- Certificate lifetime: default 90 days, 64 days from 2027-02-10, 45 days in 2028.[^4][^5]
- ACME clients: Let's Encrypt recommends that "all ACME clients implement support for MTCs".[^2]
- Let's Encrypt's root and intermediate keys are not ECDSA P-256, so Chrome's 2027-03-15 change on P-256 CA keys does not name them.[^1][^6]

## Cryptographic operations

### Issuing certificates

Let's Encrypt signs subscriber certificates with an intermediate CA key. This is a signature that is stored in the certificate. The "Chains of Trust" page (last updated 2026-11-11) lists:

| CA | Key | Note |
|---|---|---|
| ISRG Root X1 | [RSA](/algorithms/rsa/) 4096 | root |
| ISRG Root X2 | ECDSA P-384 | root |
| ISRG Root YE | ECDSA P-384 | "submitted for inclusion in Root Program Trust Stores, but are not yet widely trusted" |
| ISRG Root YR | RSA 4096 | same status as YE |
| YE1, YE2 (active), YE3 (backup) | ECDSA P-384 | valid until 2028-09-02 |
| YR1, YR2 (active), YR3 (backup) | RSA 2048 | valid until 2028-09-02 |
| E5 to E9 (retired) | ECDSA P-384 | valid until 2027-03-12 |

All entries are classical.[^1] The default chain for ECDSA subscriber certificates is `EE ← YE1 ← Root YE ← ISRG Root X2 ← ISRG Root X1`.[^1]

Subscriber key sizes, from the 2026-12-03 post: ECDSA roots and intermediates "use 384 bit keys". For end-entity certificates "Let's Encrypt currently supports two different ECDSA key sizes: 256 bits and 384 bits", chosen by the key type the ACME client requests, and it recommends clients "default to requesting 384 bit certificates" for ECDSA. For RSA, roots use 4096 bits and intermediates 2048 bits, which "may" change to 3072 or 4096; end-entity sizes 2048, 3072 and 4096 are supported and clients are advised to default to 3072.[^2]

### Post-quantum issuance (planned)

From 2026-06-03: "We are planning to support Merkle Tree Certificates as the path forward for the post-quantum Web PKI. We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment."[^3] From 2026-12-03: "Our engineers have been busy implementing support for post-quantum algorithms in TLS certificates. These will use the ML-DSA algorithm." "Given recent information, we will be accelerating this work. We do not have a specific timeline to announce, but we are aiming to make MTCs generally available in early February 2027. Timing depends on both our own progress and coordination with other PKI ecosystem stakeholders including root programs and browsers."[^2] See [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/) and [Chrome Root Program](/guidance/chrome-root-program/). Funding: the Sovereign Tech Agency contracted "more than €1M" for a Merkle Tree Certificate Authority at Let's Encrypt "through the end of 2027".[^7]

### ACME server

Let's Encrypt's ACME endpoint is the HTTPS service clients connect to; its TLS groups are recorded by the proof below. The documentation does not state them (checked 2026-12-05).

## Versions

| Change | Date | Source |
|---|---|---|
| `tlsserver` ACME profile issues 45-day certificates (opt in) | 2026-05-13 |[^5] |
| Default `classic` profile moves to 64-day certificates, authorization reuse 10 days | 2027-02-10 |[^4][^5] |
| Last 90-day certificate expected to expire | 2027-05-11 |[^4] |
| `classic` profile moves to 45-day certificates, authorization reuse 7 hours | 2028-02-16 |[^5] |
| MTCs generally available | "early February 2027" (aim, no commitment) |[^2] |
| Retired intermediates E5 to E9 expire | 2027-03-12 |[^1] |

The profiles page (updated 2026-10-04) lists `classic` at 90 days, `tlsserver` at 45 days and `shortlived` at 160 hours.[^8] The 2026-10-07 post gives 64 days from 2027-02-10, and adds that this change "will not affect ACME endpoints or our issuance chains".[^4]

## Configuration

### Enabling PQC

Nothing is available to enable yet: MTCs have no production date. Let's Encrypt's advice to ACME client authors: "add support for profiles, ensure ML-DSA is a supported algorithm, and add support for acquiring landmark relative certificates."[^2] For operators it also advises: "please ensure they support hybrid post-quantum key exchange (X25519MLKEM768)" on servers.[^3] See [X25519MLKEM768](/algorithms/x25519mlkem768/).

### Disabling classical algorithms

Not applicable on the issuance side today: every Let's Encrypt chain is classical. Subscribers choose their own key type; Let's Encrypt recommends P-384 over P-256 for ECDSA and 3072 over 2048 bits for RSA.[^2]

### Rotation

For shorter lifetimes Let's Encrypt recommends ACME Renewal Information (ARI) and renewing "at approximately ⅔ of the lifetime" (2026-10-07), and says "renewing at a hardcoded interval of 60 days will no longer be sufficient" for 45-day certificates (2025-12-02).[^4][^5]

## Vendor commitments

- **2026-06-03, target 2027.** MTC staging "late 2026", production-ready "2027".[^3]
- **2026-12-03, target early 2027-02.** MTCs generally available, an aim with no committed timeline. It supersedes the production-ready 2027 wording of 2026-06-03 with a nearer aim.[^2]
- **2026-06-03.** "When post-quantum certificates become available from Let's Encrypt, they will arrive the way our service always has: free, automated, and available to anyone with an ACME client."[^3]

## Open work

Let's Encrypt says some of the changes "will require client-side support", and names the IETF PLANTS and ACME working groups as where the standards are developed.[^3]

## Proofs

```proof
letsencrypt-acme-https
```

## References

[^1]: Let's Encrypt, "Chains of Trust", last updated 2026-11-11. https://letsencrypt.org/certificates/ (accessed 2026-12-05)
[^2]: Let's Encrypt, "Cryptographic Algorithm Plans and Recommendations", 2026-12-03. https://letsencrypt.org/2026/12/03/crypto-algorithms.html (accessed 2026-12-05)
[^3]: Let's Encrypt, "A Post-Quantum Future for Let's Encrypt", 2026-06-03. https://letsencrypt.org/2026/06/03/pq-certs.html (accessed 2026-12-05)
[^4]: Let's Encrypt, "64-Day Certificate Lifetimes Coming Feb 2027", 2026-10-07. https://letsencrypt.org/2026/10/07/64-day-certs.html (accessed 2026-12-05)
[^5]: Let's Encrypt, "Decreasing Certificate Lifetimes to 45 Days", 2025-12-02. https://letsencrypt.org/2025/12/02/from-90-to-45.html (accessed 2026-12-05)
[^6]: Google Chrome Security Team, "Keeping HTTPS Connections Safe in Chrome", 2026-12-03. https://blog.google/security/keeping-https-connections-safe-in-chrome/ (accessed 2026-12-05)
[^7]: Let's Encrypt, "EUR 1M from Sovereign Tech Agency to Fuel Post-Quantum Readiness at Let's Encrypt", 2026-11-05. https://letsencrypt.org/2026/11/05/sta-pq-funding.html (accessed 2026-12-05)
[^8]: Let's Encrypt, "Profiles", last updated 2026-10-04. https://letsencrypt.org/docs/profiles/ (accessed 2026-12-05)
