---
title: AWS KMS, ACM and Private CA
description: ML-DSA and ML-KEM keys in KMS, ML-DSA certificate authorities in Private CA, and what ACM and Secrets Manager document.
vendor: Amazon Web Services
website: https://docs.aws.amazon.com/kms/latest/developerguide/mldsa.html
---

[AWS KMS](https://docs.aws.amazon.com/kms/latest/developerguide/mldsa.html) creates and holds cryptographic keys for AWS customers, ACM issues and manages their TLS certificates, and Private CA runs private certificate authorities.

KMS creates [ML-DSA](/algorithms/ml-dsa/) signing keys (`ML_DSA_44`, `ML_DSA_65`, `ML_DSA_87`) since 2025-06-13, and [ML-KEM](/algorithms/ml-kem/) keys (`ML_KEM_512`, `ML_KEM_768`, `ML_KEM_1024`), announced 2026-10-26. The ML-KEM keys are pure, not hybrid, and the algorithm is [chosen when the key is created](https://aws.amazon.com/about-aws/whats-new/2025/06/aws-kms-post-quantum-ml-dsa-digital-signatures/). Private CA creates ML-DSA certificate authorities and issues ML-DSA certificates, [announced 2025-11-10](https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html). No [ML-DSA is documented for ACM-issued certificates](https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html). Classical key specs remain available, and no documented setting removes them.

{: .guidance }
> Choose an ML-DSA or ML-KEM key spec in `CreateKey`, or an ML-DSA algorithm for a Private CA; [nothing is on by default](https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum).

## Cryptographic operations

- KMS ML-DSA: signing algorithm `ML_DSA_SHAKE_256` for all specs, raw signatures with external mu ([`EXTERNAL_MU`](https://aws.amazon.com/about-aws/whats-new/2025/06/aws-kms-post-quantum-ml-dsa-digital-signatures/)). Raw messages are limited to 4 KB, larger ones need the 64-byte mu computed outside KMS; [FIPS 140-3 Security Level 3 hardware](https://docs.aws.amazon.com/kms/latest/developerguide/mldsa.html).
- KMS ML-KEM: `Encapsulate` and `Decapsulate`; public key exportable for local encapsulation with AWS-LC, OpenSSL or Bouncy Castle; not in Middle East (UAE), Middle East (Bahrain) and China. Combining with a [classical exchange is up to the caller](https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum).
- Private CA lists `ML_DSA_44/65/87` beside `RSA_2048/3072/4096` and `EC_prime256v1/secp384r1/secp521r1`; ML-DSA CAs issue certificates, CRLs and OCSP in all commercial Regions, GovCloud [(US) and China Regions](https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html).
- ACM with a Private CA supports "some but not all" of these algorithms, unlisted; the ACM concepts page does not mention ML-DSA and no [plan is stated for public certificates](https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html).
- IAM Roles Anywhere accepts ML-DSA-signed [CA certificates as trust anchors since 2026-03-09](https://aws.amazon.com/about-aws/whats-new/2026/03/iam-roles-anywhere-post-quantum-digital-certificates/). [CloudHSM supports ML-DSA key generation and signatures](https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/).
- Secrets Manager endpoints support "TLS 1.3 with hybrid post-quantum key exchange"; clients: Workload Credentials Provider 2.0.0+, Lambda extension v19+, CSI Driver 2.0.0+. [Secrets at rest use symmetric KMS keys](https://aws.amazon.com/blogs/security/protecting-your-secrets-from-tomorrows-quantum-risks/).

## Versions

| Change | Date | Source |
|---|---|---|
| KMS ML-DSA key specs | 2025-06-13 | [announcement](https://aws.amazon.com/about-aws/whats-new/2025/06/aws-kms-post-quantum-ml-dsa-digital-signatures/) |
| Private CA ML-DSA | 2025-11-10 | [announcement](https://aws.amazon.com/about-aws/whats-new/2025/11/aws-private-ca-post-quantum-digital-certificates/) |
| IAM Roles Anywhere ML-DSA trust anchors | 2026-03-09 | [announcement](https://aws.amazon.com/about-aws/whats-new/2026/03/iam-roles-anywhere-post-quantum-digital-certificates/) |
| KMS ML-KEM key specs | 2026-10-26 | [announcement](https://aws.amazon.com/about-aws/whats-new/2026/10/kms-ml-kem-post-quantum) |

## Disabling classical algorithms

- No account-level setting removes RSA or elliptic-curve key specs from KMS or Private CA; a [key's spec cannot be changed after creation](https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html).

## Vendor commitments

- ML-DSA will reach services that issue or use certificates "beginning with AWS Key Management Service (KMS) and Private CA"; no [date](https://aws.amazon.com/security/post-quantum-cryptography/).
