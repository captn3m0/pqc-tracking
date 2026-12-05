---
title: AWS KMS, ACM and Private CA
description: ML-DSA and ML-KEM keys in KMS, ML-DSA certificate authorities in Private CA, and what ACM and Secrets Manager document.
vendor: Amazon Web Services
website: https://docs.aws.amazon.com/kms/latest/developerguide/mldsa.html
---

[AWS KMS](https://docs.aws.amazon.com/kms/latest/developerguide/mldsa.html) creates and holds cryptographic keys for AWS customers, ACM issues and manages their TLS certificates, and Private CA runs private certificate authorities.

KMS creates [ML-DSA](/algorithms/ml-dsa/) signing keys (`ML_DSA_44`, `ML_DSA_65`, `ML_DSA_87`) since 2025-06-13, and [ML-KEM](/algorithms/ml-kem/) keys (`ML_KEM_512`, `ML_KEM_768`, `ML_KEM_1024`), announced 2026-10-26. The ML-KEM keys are pure, not hybrid, and the algorithm is chosen when the key is created.[^1][^2][^3][^4] Private CA creates ML-DSA certificate authorities and issues ML-DSA certificates, announced 2025-11-10.[^5][^6] No ML-DSA is documented for ACM-issued certificates.[^7] Classical key specs remain available, and no documented setting removes them (checked 2026-12-05).

{: .guidance }
> Choose an ML-DSA or ML-KEM key spec in `CreateKey`, or an ML-DSA algorithm for a Private CA; nothing is on by default.[^1][^3][^5]

## Cryptographic operations

- KMS ML-DSA: signing algorithm `ML_DSA_SHAKE_256` for all specs, raw signatures with external mu (`EXTERNAL_MU`).[^1][^2] Raw messages are limited to 4 KB, larger ones need the 64-byte mu computed outside KMS; FIPS 140-3 Security Level 3 hardware.[^9]
- KMS ML-KEM: `Encapsulate` and `Decapsulate`; public key exportable for local encapsulation with AWS-LC, OpenSSL or Bouncy Castle; not in Middle East (UAE), Middle East (Bahrain) and China. Combining with a classical exchange is up to the caller.[^3]
- Private CA lists `ML_DSA_44/65/87` beside `RSA_2048/3072/4096` and `EC_prime256v1/secp384r1/secp521r1`; ML-DSA CAs issue certificates, CRLs and OCSP in all commercial Regions, GovCloud (US) and China Regions.[^5][^6]
- ACM with a Private CA supports "some but not all" of these algorithms, unlisted;[^5] the ACM concepts page does not mention ML-DSA and no plan is stated for public certificates (checked 2026-12-05).[^7]
- IAM Roles Anywhere accepts ML-DSA-signed CA certificates as trust anchors since 2026-03-09.[^10] CloudHSM supports ML-DSA key generation and signatures.[^11]
- Secrets Manager endpoints support "TLS 1.3 with hybrid post-quantum key exchange"; clients: Workload Credentials Provider 2.0.0+, Lambda extension v19+, CSI Driver 2.0.0+. Secrets at rest use symmetric KMS keys.[^8]

## Versions

| Change | Date | Source |
|---|---|---|
| KMS ML-DSA key specs | 2025-06-13 |[^1] |
| Private CA ML-DSA | 2025-11-10 |[^6] |
| IAM Roles Anywhere ML-DSA trust anchors | 2026-03-09 |[^10] |
| KMS ML-KEM key specs | 2026-10-26 |[^3] |

## Disabling classical algorithms

- No account-level setting removes RSA or elliptic-curve key specs from KMS or Private CA; a key's spec cannot be changed after creation (checked 2026-12-05).[^12]

## Vendor commitments

- ML-DSA will reach services that issue or use certificates "beginning with AWS Key Management Service (KMS) and Private CA"; no date.[^13]

## References

[^1]: AWS What's New, "AWS KMS adds support for post-quantum ML-DSA digital signatures", 2025-06-13. https://aws.amazon.com/about-aws/whats-new/2025/06/aws-kms-post-quantum-ml-dsa-digital-signatures/ (accessed 2026-12-05)
[^2]: AWS Docs, "Key spec reference". https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html (accessed 2026-12-05)
[^3]: AWS What's New, "AWS Key Management Service now supports ML-KEM for post-quantum key encapsulation", 2026-10-26. https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum (accessed 2026-12-05)
[^4]: Same as [^2], ML-KEM key specs section.
[^5]: AWS Docs, "What is AWS Private CA?", supported algorithms. https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html (accessed 2026-12-05)
[^6]: AWS What's New, "AWS Private CA now supports post-quantum digital certificates", 2025-11-10. https://aws.amazon.com/about-aws/whats-new/2025/11/aws-private-ca-post-quantum-digital-certificates/ (accessed 2026-12-05)
[^7]: AWS Docs, "AWS Certificate Manager concepts". https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html (accessed 2026-12-05)
[^8]: AWS Security Blog, "Protecting your secrets from tomorrow's quantum risks", updated 2026-06-12. https://aws.amazon.com/blogs/security/protecting-your-secrets-from-tomorrows-quantum-risks/ (accessed 2026-12-05)
[^9]: AWS Docs, "Post-quantum keys in AWS KMS". https://docs.aws.amazon.com/kms/latest/developerguide/mldsa.html (accessed 2026-12-05)
[^10]: AWS What's New, "IAM Roles Anywhere now supports post-quantum digital certificates", 2026-03-09. https://aws.amazon.com/about-aws/whats-new/2026/03/iam-roles-anywhere-post-quantum-digital-certificates/ (accessed 2026-12-05)
[^11]: AWS, "Migrating to quantum-resistant cryptography". https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/ (accessed 2026-12-05)
[^12]: Same as:[^2] "You choose the key spec when you create the KMS key, and you cannot change it."
[^13]: AWS, "Post-Quantum Cryptography". https://aws.amazon.com/security/post-quantum-cryptography/ (accessed 2026-12-05)
