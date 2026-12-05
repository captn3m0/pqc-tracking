---
title: AWS service API endpoints
description: Hybrid ML-KEM key agreement on AWS service endpoints, which SDKs and the CLI offer it, and FIPS endpoints.
vendor: Amazon Web Services
website: https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/
---

AWS service API endpoints are the HTTPS addresses that SDKs, the CLI and other clients call to use [AWS services](https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/) such as S3, KMS and IAM.

Hybrid ML-KEM groups are the default on the server side. The S3 documentation lists [X25519MLKEM768](/algorithms/x25519mlkem768/) and [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/), and only [TLS 1.3](/protocols/tls-1.3/) clients get them.[^1][^2] AWS says "Customers are responsible for updating clients that invoke AWS APIs to a version and configuration that supports ML-KEM".[^3] FIPS endpoints are covered for KMS, ACM, Secrets Manager, S3, IAM, STS and others.[^1][^3] No post-quantum certificates on service endpoints are described, and no documented setting makes an endpoint refuse classical key agreement; AWS documents detection through CloudTrail instead (checked 2026-12-05).[^1][^2]

{: .guidance }
> Nothing to set on the endpoint; update the client as listed under SDKs and CLI and use TLS 1.3.[^3][^4]

## Cryptographic operations

Scope: endpoints such as `s3.us-east-2.amazonaws.com`; server library [s2n-tls](/software/s2n-tls/); load balancers and CloudFront are on [their own page](/aws/load-balancing-and-cloudfront/).

- Endpoints "transparently enforce use of PQ key exchange for any client that advertises support for ML-KEM"; "generally" hybrid, with pure PQ in future.[^3]
- CloudTrail `tlsDetails.keyExchange`: `X25519MLKEM768`, `SecP256r1MLKEM768` hybrid; `x25519`, `secp256r1`, `secp384r1` classical.[^2] KMS gives `X25519MLKEM768` as an example.[^1]
- Covered, FIPS and non-FIPS, commercial and US GovCloud: KMS, ACM, Secrets Manager, Private CA, STS, IAM, IAM Identity Center, IAM Roles Anywhere, CloudHSM (control plane), S3 (regional, Tables, Express One Zone, Vectors, PrivateLink interface endpoints).[^3] Multi-Region Access Points are excluded.[^2]
- Many other services: hybrid launched on control-plane endpoints, CloudTrail display "coming soon"; Direct Connect API endpoints only.[^3]
- KMS: larger handshakes may be blocked by "legacy intermediate hosts, proxies, or firewalls with deep packet inspection".[^1]
- Verifying: a KMS CloudWatch metric filter finds calls where `keyExchange` is missing or lacks `MLKEM`;[^1] S3 access logs record TLS version and cipher suite, not key exchange.[^2]
- Symmetric: KMS uses hybrid suites only in transit and encrypts with AES-256-GCM.[^1]

## SDKs and CLI

| Client | Behaviour | Source |
|---|---|---|
| AWS SDK for Go | Default with [Go](/software/go/) 1.24 or later |[^4] |
| AWS SDK for Node.js | Default on [Node.js](/software/nodejs/) 22.20 and 24.9.0 or later, which bundle OpenSSL 3.5 |[^4] |
| AWS SDK for Java | CRT HTTP client default from 2.35.11; default clients on [OpenJDK](/software/openjdk/) 27 or later |[^4] |
| AWS SDK for Rust | Default for service crates released after 2025-08-29 |[^4] |
| AWS SDK for Kotlin | Default on Linux from 1.5.78 |[^4] |
| AWS SDK for C++ | {green}Opt-in: CRT HTTP client from 1.11.673; default client uses system libcurl |[^4] |
| AWS CLI v2 | Default on Linux from 2.34.54, which bundles OpenSSL 3.5.6; macOS needs Homebrew OpenSSL 3.5 or later |[^4] |
| Boto3 | Needs OpenSSL 3.5 or later; python.org installers bundle it from [Python](/software/python/) 3.14.6; on Linux the system crypto policy must include post-quantum groups |[^4] |
| PHP, Ruby | Rely on system OpenSSL 3.5 or later ([OpenSSL](/software/openssl/)) |[^4] |
| .NET | Linux relies on system OpenSSL; AWS states Windows and macOS need .NET 10 and Windows 11 |[^4] |
| SDK for Swift, SDK for SAP, Tools for Windows PowerShell | {red}"There are currently no plans to support" |[^4] |

- Amazon Linux 2023.12+: `sudo update-crypto-policies --set DEFAULT:PQ`.[^4]
- Schannel lists its ML-KEM groups as not enabled by default, which the AWS .NET statement does not mention; see [Windows](/microsoft/windows/).

## Versions

| Change | Date | Applies to | Source |
|---|---|---|---|
| Opt-in hybrid TLS to KMS and ACM with pre-standard Round 3 Kyber, BIKE or SIKE | 2022-03-16 | all public Regions |[^20] |
| Hybrid ML-KEM on KMS, ACM, Secrets Manager (non-FIPS) | 2025-04-07 | aws partition, all Regions |[^5] |
| Hybrid ML-KEM on S3 regional, Tables, Express One Zone | 2025-11-19 | all Regions |[^6] |
| Secrets Manager caching clients prefer hybrid by default | 2026-04 | current client versions |[^3] |

## Disabling classical algorithms

- No endpoint-side or account-side setting refuses classical key agreement (checked 2026-12-05); alert with the CloudTrail filter above.[^1] IAM condition keys can enforce TLS on S3 buckets but do not select the key exchange.[^3]

## Vendor commitments

- 2025-04-07: AWS "plans to deploy support for ML-KEM to all AWS services with HTTPS endpoints"; see the [AWS overview](/aws/).[^5]

## Proofs

```proof
aws-https
s3-https
```

## References

[^1]: AWS Docs, "Using hybrid post-quantum TLS with AWS KMS". https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html (accessed 2026-12-05)
[^2]: AWS Docs, "Using hybrid post-quantum TLS with Amazon S3". https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryptionInTransit.PQ-TLS.html (accessed 2026-12-05)
[^3]: AWS, "Post-Quantum Confidentiality Readiness on AWS". https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/ (accessed 2026-12-05)
[^4]: AWS SDKs and Tools Reference Guide, "Enabling hybrid post-quantum TLS". https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html (accessed 2026-12-05)
[^5]: AWS Security Blog, "ML-KEM post-quantum TLS now supported in AWS KMS, ACM, and Secrets Manager", 2025-04-07. https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager/ (accessed 2026-12-05)
[^6]: AWS What's New, "Amazon S3 now supports post-quantum TLS key exchange on S3 endpoints", 2025-11-19. https://aws.amazon.com/about-aws/whats-new/2025/11/s3-post-quantum-tls-key-exchange-endpoints/ (accessed 2026-12-05)
[^20]: AWS What's New, "AWS KMS and ACM now support the latest hybrid post-quantum TLS ciphers", 2022-03-16, updated 2022-07-21. https://aws.amazon.com/about-aws/whats-new/2022/03/aws-kms-acm-support-latest-hybrid-post-quantum-tls-ciphers/ (accessed 2026-12-05)
