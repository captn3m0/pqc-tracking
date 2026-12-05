---
title: Amazon Web Services
description: Hybrid ML-KEM key agreement on service endpoints, ML-DSA keys and certificate authorities, and opt-in TLS policies on customer-managed resources.
vendor: Amazon Web Services
website: https://aws.amazon.com/security/post-quantum-cryptography/
---

[Amazon Web Services](https://aws.amazon.com/security/post-quantum-cryptography/) is Amazon's cloud platform, with service API endpoints, key management, certificate authorities, load balancers and other managed services.

Hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default on the server side of AWS service API endpoints for any client that offers it, so clients must be updated.[^1][^2] [ML-DSA](/algorithms/ml-dsa/) keys in KMS and CloudHSM, ML-DSA certificate authorities in Private CA and ML-DSA trust anchors in IAM Roles Anywhere are available with customer configuration.[^2][^3] Customer-managed resources such as load balancers, Transfer Family, API Gateway and databases are opt-in through a TLS or SSH policy.[^2] No documented setting turns off classical key agreement on service API endpoints (checked 2026-12-05); see [TLS endpoints](/aws/tls-endpoints/). On 2026-12-02 AWS said it has "migrated a significant majority of our API endpoints" and is "accelerating our plans to complete this migration", with no completion date.[^7][^1][^3]

## Published plan

- Published 2024-12-05, updated 2026-12-02; workstreams: inventory and standards, hybrid key agreement on public endpoints, post-quantum signing for long-lived roots of trust, and post-quantum session-authentication signatures.[^1]
- The fourth is "less urgent in relative priority" because "authentication cannot be retroactively compromised by a future quantum computer".[^4]
- "ML-KEM deployment is underway across all customer-facing service endpoints, and related client-side SDKs and builder tools."[^4]
- 2026-12-02: a recent Anthropic lattice paper "does not change our PQC migration strategy".[^1]
- 2026-12-02: Amazon joined other technology companies in supporting the NSA guidance; AWS tells customers already migrating to "continue to do so" and says "We will update our customer guidance as more current information becomes available."[^7]
- AWS's migration guide states the customer side of each case: update clients for service endpoints, choose a post-quantum TLS policy on customer-owned resources, and "use IAM resource control policies to enforce your desired TLS policies".[^4]
- The same guide summarises regulators' deadlines: "as early as 2027" for confidentiality and "as early as 2029" for authentication.[^3]
- Endpoint TLS library: [s2n-tls](/software/s2n-tls/).

## Service map

| Service | Operation | Algorithm | State | Details |
|---|---|---|---|---|
| Service API endpoints (S3, KMS, ACM, Secrets Manager, IAM, STS, many control planes) | Server accepts key agreement | Hybrid ML-KEM groups | default on server, client must offer | [TLS endpoints](/aws/tls-endpoints/) |
| KMS keys | Signing, key encapsulation | ML-DSA-44/65/87, ML-KEM-512/768/1024 | available | [KMS and ACM](/aws/kms-and-acm/) |
| Private CA | Certificate issuance | ML-DSA-44/65/87 | available | [KMS and ACM](/aws/kms-and-acm/) |
| ALB, NLB | Server accepts key agreement | Hybrid ML-KEM groups | available, policy chosen by customer | [Load balancing](/aws/load-balancing-and-cloudfront/) |
| CloudFront | Viewer connections | X25519MLKEM768, SecP256r1MLKEM768 | default | [Load balancing](/aws/load-balancing-and-cloudfront/) |
| Transfer Family (SFTP) | Server accepts key exchange | Hybrid ML-KEM SSH methods | available | [Transfer Family and VPN](/aws/transfer-family-and-vpn/) |
| Site-to-Site VPN | IKEv2 additional key exchange | ML-KEM-512/768/1024 | available | [Transfer Family and VPN](/aws/transfer-family-and-vpn/) |
| CodeCommit Git over SSH | Server accepts key exchange | {plain}none documented | {grey}see page | [CodeCommit SSH](/aws/codecommit/) |
| Classic Load Balancer | Server accepts key agreement | {plain}none | {red}AWS lists "No PQC plan" |[^2] |

- Other opt-in rows:[^2] Aurora MySQL 8.4.8+, Aurora PostgreSQL 18+ with SSL groups updated, RDS for MySQL 8.4.11+, RDS for MariaDB 12.3.3+, DocumentDB 8.0.3+, Cognito custom domains (TLS policies preferring hybrid).
- CloudHSM: ML-DSA key generation and signatures.[^3] IAM Roles Anywhere: ML-DSA trust anchors, 2026-03-09.[^5]

## Vendor commitments

- 2025-04-07: "AWS plans to deploy support for ML-KEM to all AWS services with HTTPS endpoints"; no date.[^6]
- 2025-04-07: CRYSTALS-Kyber "will be removed across all AWS service endpoints in 2026 in favor of ML-KEM"; removal status not stated (checked 2026-12-05).[^6]
- Migrating "ahead of timelines specified by regulations like CNSA 2.0"; see [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).[^3]

## References

[^1]: AWS Security Blog, "AWS post-quantum cryptography migration plan", 2024-12-05, updated 2026-12-02. https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/ (accessed 2026-12-05)
[^2]: AWS, "Post-Quantum Confidentiality Readiness on AWS". https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/ (accessed 2026-12-05)
[^3]: AWS, "Migrating to quantum-resistant cryptography". https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/ (accessed 2026-12-05)
[^4]: AWS, "Post-Quantum Cryptography". https://aws.amazon.com/security/post-quantum-cryptography/ (accessed 2026-12-05)
[^5]: AWS What's New, "IAM Roles Anywhere now supports post-quantum digital certificates", 2026-03-09. https://aws.amazon.com/about-aws/whats-new/2026/03/iam-roles-anywhere-post-quantum-digital-certificates/ (accessed 2026-12-05)
[^6]: AWS Security Blog, "ML-KEM post-quantum TLS now supported in AWS KMS, ACM, and Secrets Manager", 2025-04-07. https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/ (accessed 2026-12-05)
[^7]: AWS Security Blog, "Accelerating the adoption of post-quantum cryptography", 2026-12-02. https://aws.amazon.com/blogs/security/accelerating-the-adoption-of-post-quantum-cryptography/ (accessed 2026-12-05)
