---
title: AWS KMS, ACM and Private CA
description: ML-DSA and ML-KEM keys in KMS, ML-DSA certificate authorities in Private CA, and what ACM and Secrets Manager document.
vendor: Amazon Web Services
website: https://docs.aws.amazon.com/kms/latest/developerguide/mldsa.html
reviewed: 2026-12-05
---

This page covers keys and certificates that AWS creates or holds for customers. TLS on the service endpoints themselves is on [AWS service API endpoints](/aws/tls-endpoints/).

## Summary

- Signature: KMS creates [ML-DSA](/algorithms/ml-dsa/) keys (`ML_DSA_44`, `ML_DSA_65`, `ML_DSA_87`), available since 2025-06-13, chosen by the customer at key creation.[^1][^2]
- Key establishment: KMS creates [ML-KEM](/algorithms/ml-kem/) keys (`ML_KEM_512`, `ML_KEM_768`, `ML_KEM_1024`), announced 2026-10-26, pure, not hybrid.[^3][^4]
- Authentication: Private CA creates ML-DSA certificate authorities and issues ML-DSA certificates, announced 2025-11-10.[^5][^6]
- ACM: the pages read do not document ML-DSA for ACM-issued certificates (checked 2026-12-05).[^7]
- Secrets Manager: its endpoints accept hybrid key agreement; secrets at rest use symmetric keys from KMS.[^8]
- Classical key specs remain available; no documented setting removes them (checked 2026-12-05).

## Cryptographic operations

### KMS ML-DSA keys

KMS is the signer. A key with an ML-DSA key spec is an asymmetric signing key; "The private key that generates signatures never leaves AWS KMS unencrypted."[^2] The signing algorithm is `ML_DSA_SHAKE_256` for all three key specs, with raw signatures and an externally computed mu (`EXTERNAL_MU`).[^1][^2] Raw messages are limited to 4 KB; larger messages need the 64-byte mu computed outside KMS.[^9] KMS says keys and signature operations are in "FIPS 140-3 Security Level 3 validated hardware security modules".[^9]

### KMS ML-KEM keys

KMS holds the private key and offers `Encapsulate` and `Decapsulate`. The public key can be exported so a partner encapsulates locally with AWS-LC, OpenSSL or Bouncy Castle.[^3] The announcement says ML-KEM keys are available in all Regions where KMS is available except Middle East (UAE), Middle East (Bahrain) and China.[^3] This is key establishment by a pure post-quantum KEM; combining it with a classical exchange is up to the caller.

### Private CA

AWS Private CA is the issuer. It lists `ML_DSA_44`, `ML_DSA_65` and `ML_DSA_87` beside `RSA_2048`, `RSA_3072`, `RSA_4096`, `EC_prime256v1`, `EC_secp384r1` and `EC_secp521r1`.[^5] ML-DSA CAs can issue certificates, create CRLs and run OCSP responders.[^6] Availability: all commercial Regions, GovCloud (US) and China Regions.[^6] For ML-DSA "the hash function is defined as part of the algorithm itself".[^5]

The page also says "When AWS Certificate Manager issues certificates using a CA from AWS Private CA, it supports some but not all of these algorithms", without listing them.[^5]

### ACM

ACM is the issuer for public and private certificates. The ACM concepts page does not mention ML-DSA (checked 2026-12-05).[^7] No post-quantum algorithm is documented for ACM public certificates, and AWS has stated no plan for them (checked 2026-12-05).

### IAM Roles Anywhere and CloudHSM

IAM Roles Anywhere verifies certificates and accepts ML-DSA-signed CA certificates as trust anchors since 2026-03-09.[^10] CloudHSM supports ML-DSA key generation and signatures.[^11]

### Secrets Manager

Secrets Manager is the TLS server. It "supports using TLS 1.3 with hybrid post-quantum key exchange for clients that support this capability".[^8] Clients that enable and prefer it: Workload Credentials Provider 2.0.0 or later, the Lambda extension v19 or later, and the Secrets Manager CSI Driver 2.0.0 or later.[^8]

## Versions

| Change | Date | Source |
|---|---|---|
| KMS ML-DSA key specs | 2025-06-13 |[^1] |
| Private CA ML-DSA | 2025-11-10 |[^6] |
| IAM Roles Anywhere ML-DSA trust anchors | 2026-03-09 |[^10] |
| KMS ML-KEM key specs | 2026-10-26 |[^3] |

## Configuration

### Enabling PQC

Choose an ML-DSA or ML-KEM key spec in `CreateKey` or an ML-DSA algorithm for a Private CA. Nothing is on by default.[^1][^3][^5]

### Disabling classical algorithms

AWS documents no account-level setting that removes RSA or elliptic-curve key specs from KMS or Private CA (checked 2026-12-05). A key's spec cannot be changed after creation.[^12]

## Vendor commitments

AWS says it will integrate ML-DSA into services that issue or use certificates "beginning with AWS Key Management Service (KMS) and Private CA".[^13] No date is given.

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
