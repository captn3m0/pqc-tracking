---
title: AWS load balancers and CloudFront
description: Security policies with hybrid and pure ML-KEM key agreement on ALB, NLB and CloudFront, and whether a policy can require it.
vendor: Amazon Web Services
website: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
---

[AWS Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html) terminates TLS for customer applications on Application and Network Load Balancers, and CloudFront is AWS's content delivery network.

ALB and NLB security policies with `PQ` in the name offer hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) since 2025-11-21, and the [customer must update each listener](https://aws.amazon.com/about-aws/whats-new/2025/11/network-load-balancers-post-quantum-key-exchange-tls/). Three `CNSA2` policies, on ALB only, use [pure `MLKEM1024` with classical `secp384r1` still listed](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html). CloudFront offers X25519MLKEM768 and SecP256r1MLKEM768 by default on all existing viewer policies since 2025-09-05, but its connection to the origin is ["coming soon"](https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-cloudfront-TLS-policy-post-quantum-support/). Every post-quantum policy also lists a classical group, and [none accepts only post-quantum groups](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html).

{: .guidance }
> Select a `PQ` policy on the ALB or NLB listener; CLI, CloudFormation and CDK default to `ELBSecurityPolicy-2016-08`, which has no [hybrid group](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html).

## Cryptographic operations

AWS is the [TLS 1.3](/protocols/tls-1.3/) server; hybrid groups are TLS 1.3 only and a TLS 1.2 client ["uses a classical key exchange group"](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html).

- ALB policies list the three hybrid groups plus classical `x25519`, `secp256r1`, `secp384r1`, `secp521r1` (FIPS variants omit `x25519`).

| Family | Policy names |
|---|---|
| TLS | `ELBSecurityPolicy-TLS13-1-3-PQ-2025-09`, `-1-2-PQ-`, `-1-2-Res-PQ-`, `-1-2-Ext1-PQ-`, `-1-2-Ext2-PQ-`, `-1-0-PQ-` (all `2025-09`) |
| FIPS | the same set with `FIPS-PQ-2025-09`, plus `ELBSecurityPolicy-TLS13-1-2-Ext0-FIPS-PQ-2025-09` |
| CNSA 2.0 | `ELBSecurityPolicy-TLS13-1-3-CNSA2-INTEROP1-FIPS-PQ-2026-07`, `ELBSecurityPolicy-TLS13-1-2-CNSA2-INTEROP2-FIPS-PQ-2026-07` |

- CNSA 2.0 policies "use pure ML-KEM-1024", groups `MLKEM1024`, `secp384r1`; TLS 1.2 clients and clients without ML-KEM-1024 use `secp384r1`. See [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).
- ALB to targets: a PQ listener gives `ELBSecurityPolicy-TLS13-1-0-PQ-2025-09`; FIPS PQ gives `ELBSecurityPolicy-TLS13-1-0-FIPS-PQ-2025-09`; a CNSA 2.0 interop listener gives backend-only `ELBSecurityPolicy-TLS13-1-2-CNSA2-INTEROP3-FIPS-PQ-2026-07`, adding `MLKEM1024`. The load balancer "cannot guarantee or enforce CNSA 2.0 compliance on egress connections".
- NLB TLS listeners use the same `PQ` and `FIPS-PQ` names; the NLB page has no [per-policy group table and no `CNSA2` policy](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html).
- CloudFront viewers: classical `prime256v1`, `X25519`, `secp384r1` and hybrid `X25519MLKEM768`, `SecP256r1MLKEM768`, TLS 1.3 only; [`SecP384r1MLKEM1024` not listed](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html). [New `TLSv1.3_2025` policy is TLS 1.3 only](https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-cloudfront-TLS-policy-post-quantum-support/).

## Versions

| Change | Date | Source |
|---|---|---|
| CloudFront hybrid on all viewer policies; `TLSv1.3_2025` | 2025-09-05 | [announcement](https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-cloudfront-TLS-policy-post-quantum-support/) |
| ALB and NLB PQ policies | 2025-11-21 | [announcement](https://aws.amazon.com/about-aws/whats-new/2025/11/network-load-balancers-post-quantum-key-exchange-tls/) |
| ALB CNSA 2.0 policies | named `2026-07`; announcement not read | [docs](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html) |

## Configuration

- ALB and NLB: select a PQ policy in console, CLI, [API or SDK](https://aws.amazon.com/about-aws/whats-new/2025/11/network-load-balancers-post-quantum-key-exchange-tls/); [console default is `ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09`](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html). [Name the policy explicitly in infrastructure code](https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/). [CloudFront needs nothing](https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-cloudfront-TLS-policy-post-quantum-support/).
- Connection logs record the key exchange ([ALB `keyExchange`, NLB access logs](https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/)).
- Disabling classical: hybrid policies keep classical groups so non-ML-KEM clients connect; [CloudFront has no setting requiring post-quantum groups](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html). IAM condition keys can allowlist PQ-ready SSL policies and denylist legacy ones.
- API Gateway REST APIs and Cognito custom domains have opt-in TLS policies preferring hybrid key exchange.
