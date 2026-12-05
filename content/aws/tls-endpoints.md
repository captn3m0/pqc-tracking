---
title: AWS service API endpoints
description: Hybrid ML-KEM key agreement on AWS service endpoints, which SDKs and the CLI offer it, and FIPS endpoints.
vendor: Amazon Web Services
website: https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/
reviewed: 2026-12-05
---

This page covers the HTTPS endpoints that AWS operates for its APIs, such as `s3.us-east-2.amazonaws.com` and `kms.us-east-2.amazonaws.com`. AWS is the [TLS 1.3](/protocols/tls-1.3/) server and the customer's SDK or CLI is the client. Load balancers and CloudFront are on [their own page](/aws/load-balancing-and-cloudfront/). The server-side library is [s2n-tls](/software/s2n-tls/).

## Summary

- Key agreement: hybrid ML-KEM groups are default on the server side. The S3 documentation lists [X25519MLKEM768](/algorithms/x25519mlkem768/) and [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) as hybrid values. Only TLS 1.3 clients get them.[^1][^2]
- Clients need updating: AWS says "Customers are responsible for updating clients that invoke AWS APIs to a version and configuration that supports ML-KEM".[^3]
- FIPS endpoints are covered for KMS, ACM, Secrets Manager, S3, IAM, STS and others.[^1][^3]
- No setting is documented that makes a service endpoint refuse classical key agreement (checked 2026-12-05). AWS documents detection through CloudTrail instead.[^1][^2]
- Authentication is classical: the pages read do not describe post-quantum certificates on service endpoints (checked 2026-12-05).

## Cryptographic operations

### Key agreement on service endpoints

AWS states that endpoints "transparently enforce use of PQ key exchange for any client that advertises support for ML-KEM".[^3] AWS "generally" uses hybrid key exchange and says it "will evolve toward pure PQ key exchange in the future".[^3]

The S3 documentation lists what CloudTrail records in `tlsDetails.keyExchange`: `X25519MLKEM768` and `SecP256r1MLKEM768` are hybrid, and `x25519`, `secp256r1` and `secp384r1` are classical elliptic curve.[^2] The KMS documentation gives `X25519MLKEM768` as an example value.[^1]

The readiness page marks these services as covered: KMS, ACM, Secrets Manager, Private CA, STS, IAM, IAM Identity Center, IAM Roles Anywhere, CloudHSM (control plane) and S3 in FIPS and non-FIPS endpoints in commercial and US GovCloud regions.[^3] S3 coverage includes regional S3, S3 Tables, S3 Express One Zone, S3 Vectors and AWS PrivateLink for S3 interface endpoints.[^3] Multi-Region Access Points are excluded.[^2]

Many other services are listed as "On the control plane, hybrid PQ key exchange launched in endpoints in commercial and US GovCloud regions with FIPS as applicable", with CloudTrail showing the key exchange "coming soon".[^3] Direct Connect is listed for API endpoints only.[^3]

A KMS endpoint note: larger handshake messages may be blocked by "legacy intermediate hosts, proxies, or firewalls with deep packet inspection".[^1]

### Verifying

CloudTrail records `keyExchange` for KMS and S3 calls. For KMS, AWS gives a CloudWatch metric filter that finds calls where the field is missing or does not contain `MLKEM`.[^1] S3 server access logs record TLS version and cipher suite but not the key exchange.[^2]

### Symmetric operations

KMS says its hybrid cipher suites are used only in transit, and that it encrypts under KMS keys with AES-256-GCM, which is symmetric and not covered here.[^1]

## SDKs and CLI

Which clients offer ML-KEM is set by the TLS library each SDK uses.[^4]

| Client | Behaviour | Source |
|---|---|---|
| AWS SDK for Go | Default with [Go](/software/go/) 1.24 or later |[^4] |
| AWS SDK for Node.js | Default on [Node.js](/software/nodejs/) 22.20 and 24.9.0 or later, which bundle OpenSSL 3.5 |[^4] |
| AWS SDK for Java | CRT HTTP client default from 2.35.11; default clients on [OpenJDK](/software/openjdk/) 27 or later |[^4] |
| AWS SDK for Rust | Default for service crates released after 2025-08-29 |[^4] |
| AWS SDK for Kotlin | Default on Linux from 1.5.78 |[^4] |
| AWS SDK for C++ | Opt-in: CRT HTTP client from 1.11.673; default client uses system libcurl |[^4] |
| AWS CLI v2 | Default on Linux from 2.34.54, which bundles OpenSSL 3.5.6; macOS needs Homebrew OpenSSL 3.5 or later |[^4] |
| Boto3 | Needs OpenSSL 3.5 or later; python.org installers bundle it from [Python](/software/python/) 3.14.6; on Linux the system crypto policy must include post-quantum groups |[^4] |
| PHP, Ruby | Rely on system OpenSSL 3.5 or later ([OpenSSL](/software/openssl/)) |[^4] |
| .NET | Linux relies on system OpenSSL; AWS states Windows and macOS need .NET 10 and Windows 11 |[^4] |
| SDK for Swift, SDK for SAP, Tools for Windows PowerShell | "There are currently no plans to support" |[^4] |

For Amazon Linux 2023.12 or later, AWS gives `sudo update-crypto-policies --set DEFAULT:PQ`.[^4] On Windows, Microsoft's Schannel lists its ML-KEM groups as not enabled by default, which the AWS statement for .NET on Windows does not mention; see [Windows](/microsoft/windows/).

## Versions

| Change | Date | Applies to | Source |
|---|---|---|---|
| Hybrid ML-KEM on KMS, ACM, Secrets Manager (non-FIPS) | 2025-04-07 | aws partition, all Regions |[^5] |
| Hybrid ML-KEM on S3 regional, Tables, Express One Zone | 2025-11-19 | all Regions |[^6] |
| Secrets Manager caching clients prefer hybrid by default | 2026-04 | current client versions |[^3] |

## Configuration

### Enabling PQC

Nothing to set on the endpoint. Update the client as above and use TLS 1.3.[^3][^4]

### Disabling classical algorithms

AWS documents no endpoint-side or account-side setting to refuse classical key agreement on service API endpoints (checked 2026-12-05). The customer can alert on classical connections with the CloudTrail filter above.[^1] The readiness page says IAM condition keys can enforce TLS use on S3 buckets, which does not select the key exchange.[^3]

## Vendor commitments

See the [AWS overview](/aws/). The 2025-04-07 post states AWS "plans to deploy support for ML-KEM to all AWS services with HTTPS endpoints".[^5]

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
