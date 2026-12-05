---
title: AWS load balancers and CloudFront
description: Security policies with hybrid and pure ML-KEM key agreement on ALB, NLB and CloudFront, and whether a policy can require it.
vendor: Amazon Web Services
website: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
reviewed: 2026-12-05
---

AWS terminates [TLS 1.3](/protocols/tls-1.3/) for customers on Application Load Balancers (ALB), Network Load Balancers (NLB) and CloudFront. AWS is the server. On load balancers the customer picks the policy; on CloudFront the viewer-side groups come with every policy.

## Summary

- ALB and NLB: policies with `PQ` in the name offer hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/). Available since 2025-11-21; the customer must update each listener.[^1][^2][^3]
- ALB only: three listener or backend policies named `CNSA2` use pure `MLKEM1024`, with classical `secp384r1` still listed.[^2]
- CloudFront: X25519MLKEM768 and SecP256r1MLKEM768 are default on all existing viewer policies since 2025-09-05.[^4][^5]
- Every post-quantum policy in these documents also lists at least one classical group; none accepts only post-quantum groups (checked 2026-12-05).[^2][^5]
- CloudFront to origin: "support is coming soon".[^6]

## Cryptographic operations

### ALB listeners

The ALB is the TLS server on HTTPS listeners. "Hybrid post-quantum key exchange is available on TLS 1.3 connections only. A client that connects to a PQ policy with TLS 1.2 uses a classical key exchange group."[^2]

Policy names with hybrid groups (all list the three hybrid groups plus classical `x25519`, `secp256r1`, `secp384r1`, `secp521r1`; the FIPS variants omit `x25519`):[^2]

| Family | Policy names |
|---|---|
| TLS | `ELBSecurityPolicy-TLS13-1-3-PQ-2025-09`, `-1-2-PQ-`, `-1-2-Res-PQ-`, `-1-2-Ext1-PQ-`, `-1-2-Ext2-PQ-`, `-1-0-PQ-` (all `2025-09`) |
| FIPS | the same set with `FIPS-PQ-2025-09`, plus `ELBSecurityPolicy-TLS13-1-2-Ext0-FIPS-PQ-2025-09` |
| CNSA 2.0 | `ELBSecurityPolicy-TLS13-1-3-CNSA2-INTEROP1-FIPS-PQ-2026-07`, `ELBSecurityPolicy-TLS13-1-2-CNSA2-INTEROP2-FIPS-PQ-2026-07` |

The CNSA 2.0 policies: "CNSA 2.0 policies use pure ML-KEM-1024. They do not support hybrid post-quantum key exchange groups." Groups in order: `MLKEM1024`, `secp384r1`. "A client that connects with TLS 1.2, or that does not support ML-KEM-1024, uses the classical secp384r1 group."[^2] See [CNSA 2.0](/guidance/cnsa-2.0/).

### Backend connections

ALB to targets follows the listener policy: a PQ listener policy gives `ELBSecurityPolicy-TLS13-1-0-PQ-2025-09`; a FIPS PQ policy gives `ELBSecurityPolicy-TLS13-1-0-FIPS-PQ-2025-09`; a CNSA 2.0 interop listener gives the backend-only `ELBSecurityPolicy-TLS13-1-2-CNSA2-INTEROP3-FIPS-PQ-2026-07`, which adds `MLKEM1024`. AWS says "The load balancer cannot guarantee or enforce CNSA 2.0 compliance on egress connections".[^2]

### NLB listeners

NLB TLS listeners use the same policy names as ALB for the `PQ` and `FIPS-PQ` families.[^3] The NLB page names the three hybrid algorithms but has no per-policy group table, and lists no `CNSA2` policy (checked 2026-12-05).[^3]

### CloudFront viewer connections

CloudFront is the server. "CloudFront supports both classical and quantum-safe key exchanges" is AWS's wording; the lists are classical `prime256v1`, `X25519`, `secp384r1` and hybrid `X25519MLKEM768`, `SecP256r1MLKEM768`, TLS 1.3 only.[^5] CloudFront does not list `SecP384r1MLKEM1024`. A new `TLSv1.3_2025` policy accepts TLS 1.3 only.[^4]

## Versions

| Change | Date | Source |
|---|---|---|
| CloudFront hybrid on all viewer policies; `TLSv1.3_2025` | 2025-09-05 |[^4] |
| ALB and NLB PQ policies | 2025-11-21 |[^1] |
| ALB CNSA 2.0 policies | named `2026-07`; announcement not read |[^2] |

## Configuration

### Enabling PQC

ALB and NLB: select a PQ policy on the listener in console, CLI, API or SDK.[^1] The console default for ALB and NLB is `ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09`; CLI, CloudFormation and CDK default to `ELBSecurityPolicy-2016-08`, which has no hybrid group.[^2][^3] AWS advises naming the policy explicitly in infrastructure code.[^7] CloudFront needs nothing.[^4]

Connection logs record the key exchange (ALB `keyExchange`, NLB access logs).[^8]

### Disabling classical algorithms

- Hybrid policies keep classical groups for compatibility, so a client without ML-KEM still connects.[^2]
- Only ALB CNSA 2.0 policies list a pure post-quantum group, and they also list `secp384r1`.[^2]
- IAM condition keys can allowlist PQ-ready SSL policies and denylist legacy ones, which controls which policy a resource may use.[^8]
- CloudFront offers no setting that requires post-quantum groups (checked 2026-12-05).[^5]

## Other services with selectable policies

API Gateway REST APIs and Cognito custom domains are listed with opt-in TLS policies that prefer hybrid key exchange.[^8]

## References

[^1]: AWS What's New, "AWS Application and Network Load Balancers Now Support Post-Quantum Key Exchange for TLS", 2025-11-21. https://aws.amazon.com/about-aws/whats-new/2025/11/network-load-balancers-post-quantum-key-exchange-tls/ (accessed 2026-12-05)
[^2]: AWS Docs, "Security policies for your Application Load Balancer". https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html (accessed 2026-12-05)
[^3]: AWS Docs, "Security policies for your Network Load Balancer". https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html (accessed 2026-12-05)
[^4]: AWS What's New, "Amazon CloudFront launches TLS security policy with post-quantum support", 2025-09-05. https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-cloudfront-TLS-policy-post-quantum-support/ (accessed 2026-12-05)
[^5]: AWS Docs, "Supported protocols and ciphers between viewers and CloudFront". https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html (accessed 2026-12-05)
[^6]: AWS, "Post-Quantum Confidentiality Readiness on AWS", CloudFront row. https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/ (accessed 2026-12-05)
[^7]: AWS, "Migrating to quantum-resistant cryptography". https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/ (accessed 2026-12-05)
[^8]: Same as [^6], ALB, NLB, API Gateway and Cognito rows.
