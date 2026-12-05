---
title: Google Cloud
description: Hybrid TLS key agreement on load balancers, post-quantum keys in Cloud KMS, and the services Google documents as post-quantum.
vendor: Google
website: https://cloud.google.com/security/resources/post-quantum-cryptography
---

[Google Cloud](https://cloud.google.com/security/resources/post-quantum-cryptography) is Google's cloud platform, including load balancers that terminate TLS and Cloud KMS for key management.

Hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default on Application Load Balancers and external proxy Network Load Balancers since October 2026, between the client and the load balancer only. Customers can defer it until October 2027 with an SSL policy setting, and "After October 2027" it is ["Enabled always"](https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls). Cloud KMS offers [ML-DSA](/algorithms/ml-dsa/) and [SLH-DSA](/algorithms/slh-dsa/) signing keys, and ML-KEM-768, [ML-KEM-1024 and X-Wing key encapsulation keys](https://docs.cloud.google.com/kms/docs/algorithms). Google lists [google.com and `*.googleapis.com` as offering hybrid ML-KEM](https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap). No post-quantum certificate option is documented for load balancers, and Google targets Merkle Tree Certificates for Google Trust Services in 2028 and ML-DSA in Certificate Authority Service in 2027.

{: .target }
> 2029: Google Cloud's roadmap targets "full PQC readiness by 2029".

## Cryptographic operations

- Load balancer frontends: Google Cloud is the [TLS 1.3](/protocols/tls-1.3/) server, hybrid. ["The load balancer uses it when a connecting client advertises support for TLS 1.3 and the X25519MLKEM768 key exchange mechanism. Connections from clients that don't support TLS 1.3 or X25519MLKEM768 are unaffected."](https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls)
- Types listed: global external, classic, regional external, cross-region internal and regional internal Application Load Balancers; global external proxy and classic proxy Network Load Balancers.
- "Post-quantum key exchange is supported only for frontend TLS connections"; load balancer to backend is not covered.
- Frontend certificate signatures are classical; no post-quantum certificate option documented.
- API endpoints google.com and [`*.googleapis.com` offer ML-KEM in hybrid mode](https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap); the proof on the [Google](/google/) page records what google.com negotiates.

### Cloud KMS

All [protection level `software` in the tables read](https://docs.cloud.google.com/kms/docs/algorithms).

| Purpose | Algorithm | API name | Kind |
|---|---|---|---|
| Signing | ML-DSA-44, ML-DSA-65, ML-DSA-87 | `PQ_SIGN_ML_DSA_44`, `PQ_SIGN_ML_DSA_65`, `PQ_SIGN_ML_DSA_87`, plus `_EXTERNAL_MU` variants | pure |
| Signing | SLH-DSA-SHA2-128S | `PQ_SIGN_SLH_DSA_SHA2_128S`, `PQ_SIGN_HASH_SLH_DSA_SHA2_128S_SHA256` | pure and pre-hash |
| Key encapsulation | ML-KEM-768 | `ML_KEM_768` | pure |
| Key encapsulation | ML-KEM-1024 | `ML_KEM_1024` | pure |
| Key encapsulation | X-Wing, "ML-KEM-768 with X25519" | `KEM_XWING` | hybrid |

- ["for most general purpose applications, we strongly recommend using a hybrid approach."](https://cloud.google.com/blog/products/identity-security/announcing-quantum-safe-key-encapsulation-mechanisms-in-cloud-kms) KEMs announced in preview 2025-10-08.
- 2026-08-12 roadmap: ML-KEM, ML-DSA and SLH-DSA "generally available"; quantum-safe key import "in the process", Quantum-safe Key Import (BYOK) targeted for 2026; "Quantum-Safe Cloud HSM (FIPS 140-3 L3)" targeted for 2028.

### Other services

- 2026-12-04 post lists "Google Workspace, including Gmail SMTP" and "internally within our cloud network" as protected in transit, [without algorithms](https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now).
- Roadmap, planned 2026/2027: Cloud VPN, Cloud Interconnect, GCE OS Login, Cloud SDK, gcloud CLI, GKE service mesh, client libraries, Cloud Storage SDK, Storage Transfer Service, BigQuery CLI, Data Transfer Service.

## Versions

| Change | Date | Applies to | Source |
|---|---|---|---|
| Cloud KMS post-quantum KEMs in preview | 2025-10-08 | Cloud KMS | [announcement](https://cloud.google.com/blog/products/identity-security/announcing-quantum-safe-key-encapsulation-mechanisms-in-cloud-kms) |
| Quantum-confidential ALTS | 2025, "Completed" | internal | [announcement](https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap) |
| TLS post-quantum key exchange available, opt in (Phase 1) | 2026-06-02 | Application Load Balancers, external proxy Network Load Balancers | [release notes](https://docs.cloud.google.com/load-balancing/docs/release-notes) |
| Default on, deferral possible (Phase 2) | 2026-10 | same | [docs](https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls) |
| Enabled always, deferral ineffective (Phase 3) | after 2027-10 | same | [docs](https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls) |

- The 2026-08-12 roadmap says "initially available on an opt-in basis"; the documentation (2026-12-03) and release note (2026-11-16) say Phase 2 began October 2026. The [newer sources are the current state](https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls).

## Configuration

- Enabling: nothing to do; ["This is the default behavior if no SSL policy is attached."](https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls) Customers must update [clients to negotiate TLS 1.3 and X25519MLKEM768](https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap).
- Disabling classical: no setting refuses classical key agreement on load balancers. The only control goes the other way: SSL policy field `post-quantum-key-exchange` set to `DEFERRED` "lets you delay enabling post-quantum key exchange until October 2027"; after that ["deferral options will no longer be effective"](https://docs.cloud.google.com/load-balancing/docs/release-notes).
- The 2026-12-04 post suggests an organization policy "to restrict TLS versions to TLS 1.3", which excludes clients without TLS 1.3 but [does not require a hybrid group](https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now).

## Vendor commitments

- 2026-08-12, end of 2027: store-now-decrypt-later mitigation: load balancers (completed), Cloud VPN, Cloud Interconnect, [SDKs and data pipeline tools by 2026/2027](https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap).
- 2026-08-12, end of 2028: integrity and non-repudiation: Private CA 2027, Cloud IAM 2028, "Google Trust Service: Merkle Tree Certificates" 2028, ML-DSA and SLH-DSA certificates "where meaningful" following IETF work.
- 2026-08-12, end of 2028: foundations: Cloud HSM, External Key Management, Confidential Computing attestation.
