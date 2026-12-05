---
title: Amazon Web Services
description: Hybrid ML-KEM key agreement on service endpoints, ML-DSA keys and certificate authorities, and opt-in TLS policies on customer-managed resources.
vendor: Amazon Web Services
website: https://aws.amazon.com/security/post-quantum-cryptography/
---

[Amazon Web Services](https://aws.amazon.com/security/post-quantum-cryptography/) is Amazon's cloud platform, with service API endpoints, key management, certificate authorities, load balancers and other managed services.

Hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default on the server side of AWS service API endpoints for any client that offers it, [so clients must be updated](https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/). [ML-DSA](/algorithms/ml-dsa/) keys in KMS and CloudHSM, ML-DSA certificate authorities in Private CA and ML-DSA trust anchors in IAM [Roles Anywhere are available with customer configuration](https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/). Customer-managed resources such as load balancers, Transfer Family, API Gateway and databases are opt-in through a TLS or SSH policy. No documented setting turns off classical key agreement on service API endpoints; see [TLS endpoints](/aws/tls-endpoints/). On 2026-12-02 AWS said it has "migrated a significant majority of our API endpoints" and is "accelerating our plans to complete this migration", with no [completion date](https://aws.amazon.com/blogs/security/accelerating-the-adoption-of-post-quantum-cryptography/).

## Published plan

- Published 2024-12-05, updated 2026-12-02; workstreams: inventory and standards, hybrid key agreement on public endpoints, post-quantum signing for long-lived roots of trust, and [post-quantum session-authentication signatures](https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/).
- The fourth is "less urgent in relative priority" because ["authentication cannot be retroactively compromised by a future quantum computer"](https://aws.amazon.com/security/post-quantum-cryptography/).
- "ML-KEM deployment is underway across all customer-facing service endpoints, and related client-side SDKs and builder tools."
- 2026-12-02: a recent Anthropic lattice paper "does not change our PQC migration strategy".
- 2026-12-02: Amazon joined other technology companies in supporting the NSA guidance; AWS tells customers already migrating to "continue to do so" and says ["We will update our customer guidance as more current information becomes available."](https://aws.amazon.com/blogs/security/accelerating-the-adoption-of-post-quantum-cryptography/)
- AWS's migration guide states the customer side of each case: update clients for service endpoints, choose a post-quantum TLS policy on customer-owned resources, and "use IAM resource control policies to enforce your desired TLS policies".
- The same guide summarises regulators' deadlines: "as early as 2027" for confidentiality and ["as early as 2029" for authentication](https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/).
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
| Classic Load Balancer | Server accepts key agreement | {plain}none | {red}AWS lists "No PQC plan" | [docs](https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/) |

- [Other opt-in rows](https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/): Aurora MySQL 8.4.8+, Aurora PostgreSQL 18+ with SSL groups updated, RDS for MySQL 8.4.11+, RDS for MariaDB 12.3.3+, DocumentDB 8.0.3+, Cognito custom domains (TLS policies preferring hybrid).
- CloudHSM: [ML-DSA key generation and signatures](https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/). IAM Roles Anywhere: ML-DSA trust anchors, [2026-03-09](https://aws.amazon.com/about-aws/whats-new/2026/03/iam-roles-anywhere-post-quantum-digital-certificates/).

## Vendor commitments

- 2025-04-07: "AWS plans to deploy support for ML-KEM to all AWS services with HTTPS endpoints"; no [date](https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/).
- 2025-04-07: CRYSTALS-Kyber "will be removed across all AWS service endpoints in 2026 in favor of ML-KEM"; removal status not stated.
- Migrating ["ahead of timelines specified by regulations like CNSA 2.0"](https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/); see [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).
