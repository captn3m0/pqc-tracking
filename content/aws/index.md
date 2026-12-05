---
title: Amazon Web Services
description: Hybrid ML-KEM key agreement on service endpoints, ML-DSA keys and certificate authorities, and opt-in TLS policies on customer-managed resources.
vendor: Amazon Web Services
website: https://aws.amazon.com/security/post-quantum-cryptography/
reviewed: 2026-12-05
---

AWS splits post-quantum work into what it does on its own endpoints and what customers must opt into on resources they configure. This page holds the company-wide plan and a map of services. Details are on the pages listed at the end. The TLS library AWS uses on its endpoints is covered on [s2n-tls](/software/s2n-tls/).

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is available on service API endpoints, default on the server side for any client that offers it. Clients must be updated.[^1][^2]
- Authentication: [ML-DSA](/algorithms/ml-dsa/) keys in KMS and CloudHSM, ML-DSA certificate authorities in Private CA, and ML-DSA trust anchors in IAM Roles Anywhere are available. All need customer configuration.[^2][^3]
- Customer-managed resources (load balancers, Transfer Family, API Gateway, databases) are opt-in through a TLS or SSH policy.[^2]
- Classical key agreement cannot be turned off on AWS service API endpoints by any setting the pages read document (checked 2026-12-05). See [TLS endpoints](/aws/tls-endpoints/).
- AWS has published no completion date for its migration in the pages read (checked 2026-12-05).[^1][^3]

## Published plan

The plan was published on 2024-12-05 and last updated on 2026-12-02. It names four workstreams: inventory and standards, hybrid key agreement on public endpoints, post-quantum signing in AWS cryptographic services for long-lived roots of trust, and post-quantum signatures for session authentication such as certificate validation.[^1] The workstream pages say the fourth is "less urgent in relative priority" because "authentication cannot be retroactively compromised by a future quantum computer".[^4]

AWS describes the state of the second workstream as: "ML-KEM deployment is underway across all customer-facing service endpoints, and related client-side SDKs and builder tools."[^4]

The 2026-12-02 note on the plan says: "We are aware of a recently published paper by Anthropic which proposes new quantum algorithms for several lattice problems, including module learning with errors (MLWE). The results do not give a practical method to break the NIST-standardized post-quantum cryptography (PQC) algorithms. This research does not change our PQC migration strategy."[^1]

## Service map

The status column is AWS's own wording from its readiness page and service documents.[^2]

| Service | Operation | Algorithm | State | Details |
|---|---|---|---|---|
| Service API endpoints (S3, KMS, ACM, Secrets Manager, IAM, STS, many control planes) | Server accepts key agreement | Hybrid ML-KEM groups | default on server, client must offer | [TLS endpoints](/aws/tls-endpoints/) |
| KMS keys | Signing, key encapsulation | ML-DSA-44/65/87, ML-KEM-512/768/1024 | available | [KMS and ACM](/aws/kms-and-acm/) |
| Private CA | Certificate issuance | ML-DSA-44/65/87 | available | [KMS and ACM](/aws/kms-and-acm/) |
| ALB, NLB | Server accepts key agreement | Hybrid ML-KEM groups | available, policy chosen by customer | [Load balancing](/aws/load-balancing-and-cloudfront/) |
| CloudFront | Viewer connections | X25519MLKEM768, SecP256r1MLKEM768 | default | [Load balancing](/aws/load-balancing-and-cloudfront/) |
| Transfer Family (SFTP) | Server accepts key exchange | Hybrid ML-KEM SSH methods | available | [Transfer Family and VPN](/aws/transfer-family-and-vpn/) |
| Site-to-Site VPN | IKEv2 additional key exchange | ML-KEM-512/768/1024 | available | [Transfer Family and VPN](/aws/transfer-family-and-vpn/) |
| Classic Load Balancer | Server accepts key agreement | none | AWS lists "No PQC plan" |[^2] |

Other rows on the readiness page, each opt-in: Aurora MySQL needs MySQL 8.4.8 or later, Aurora PostgreSQL needs PostgreSQL 18 or later with SSL groups updated, RDS for MySQL needs 8.4.11 or later, RDS for MariaDB needs 12.3.3 or later, DocumentDB needs 8.0.3 or later.[^2] Cognito custom domains can use TLS policies that prefer hybrid key exchange.[^2] CloudHSM supports ML-DSA key generation and signatures.[^3] IAM Roles Anywhere accepts ML-DSA trust anchors, announced 2026-03-09.[^5]

## Vendor commitments

- 2025-04-07, endpoints: "AWS plans to deploy support for ML-KEM to all AWS services with HTTPS endpoints." No date.[^6]
- 2025-04-07, pre-standard algorithm: "Support for CRYSTALS-Kyber will continue through 2025, but will be removed across all AWS service endpoints in 2026 in favor of ML-KEM." Whether the removal has happened is not stated in the pages read (checked 2026-12-05).[^6]
- AWS says it is migrating "ahead of timelines specified by regulations like CNSA 2.0".[^3] See [CNSA 2.0](/guidance/cnsa-2.0/).

## References

[^1]: AWS Security Blog, "AWS post-quantum cryptography migration plan", 2024-12-05, updated 2026-12-02. https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/ (accessed 2026-12-05)
[^2]: AWS, "Post-Quantum Confidentiality Readiness on AWS". https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/ (accessed 2026-12-05)
[^3]: AWS, "Migrating to quantum-resistant cryptography". https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/ (accessed 2026-12-05)
[^4]: AWS, "Post-Quantum Cryptography". https://aws.amazon.com/security/post-quantum-cryptography/ (accessed 2026-12-05)
[^5]: AWS What's New, "IAM Roles Anywhere now supports post-quantum digital certificates", 2026-03-09. https://aws.amazon.com/about-aws/whats-new/2026/03/iam-roles-anywhere-post-quantum-digital-certificates/ (accessed 2026-12-05)
[^6]: AWS Security Blog, "ML-KEM post-quantum TLS now supported in AWS KMS, ACM, and Secrets Manager", 2025-04-07. https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/ (accessed 2026-12-05)
