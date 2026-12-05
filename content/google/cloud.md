---
title: Google Cloud
description: Hybrid TLS key agreement on load balancers, post-quantum keys in Cloud KMS, and the services Google documents as post-quantum.
vendor: Google
website: https://cloud.google.com/security/resources/post-quantum-cryptography
reviewed: 2026-12-05
---

Google Cloud is the TLS server on its load balancers and API endpoints, and the key holder in Cloud KMS. Company-wide dates are on [Google](/google/).

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is default on Application Load Balancers and external proxy Network Load Balancers since October 2026, for client-to-load-balancer connections only.[^1]
- Customers can defer it until October 2027 with an SSL policy setting. "After October 2027" it is "Enabled always".[^1][^2]
- Cloud KMS offers [ML-DSA](/algorithms/ml-dsa/) and [SLH-DSA](/algorithms/slh-dsa/) signing keys, and ML-KEM-768, ML-KEM-1024 and X-Wing key encapsulation keys.[^3][^4]
- Google lists google.com and `*.googleapis.com` as offering hybrid ML-KEM.[^5]
- No post-quantum certificate option is documented for load balancers (checked 2026-12-05). Google Cloud targets Merkle Tree Certificates for Google Trust Services in 2028 and ML-DSA in Certificate Authority Service in 2027.[^5]

## Cryptographic operations

### Load balancer frontends

Google Cloud is the server in [TLS 1.3](/protocols/tls-1.3/). Key agreement is hybrid. "The load balancer uses it when a connecting client advertises support for TLS 1.3 and the X25519MLKEM768 key exchange mechanism. Connections from clients that don't support TLS 1.3 or X25519MLKEM768 are unaffected."[^1]

Load balancer types the page lists: global external Application Load Balancers, classic Application Load Balancers, regional external Application Load Balancers, cross-region internal Application Load Balancers, regional internal Application Load Balancers, global external proxy Network Load Balancers and classic proxy Network Load Balancers.[^1]

"Post-quantum key exchange is supported only for frontend TLS connections, that is, for connections between the client and the load balancer." Connections from load balancer to backends are not covered.[^1]

The certificate signature on load balancer frontends is classical; no post-quantum certificate option is documented on the page (checked 2026-12-05).[^1]

### API endpoints

Google Cloud says its API endpoints, google.com and `*.googleapis.com`, offer ML-KEM in hybrid mode.[^5] The proof on the [Google](/google/) page records what google.com negotiates.

### Cloud KMS

Cloud KMS generates and holds keys for customers. The algorithms page lists these, all with protection level `software` in the tables I read.[^3]

| Purpose | Algorithm | API name | Kind |
|---|---|---|---|
| Signing | ML-DSA-44, ML-DSA-65, ML-DSA-87 | `PQ_SIGN_ML_DSA_44`, `PQ_SIGN_ML_DSA_65`, `PQ_SIGN_ML_DSA_87`, plus `_EXTERNAL_MU` variants | pure |
| Signing | SLH-DSA-SHA2-128S | `PQ_SIGN_SLH_DSA_SHA2_128S`, `PQ_SIGN_HASH_SLH_DSA_SHA2_128S_SHA256` | pure and pre-hash |
| Key encapsulation | ML-KEM-768 | `ML_KEM_768` | pure |
| Key encapsulation | ML-KEM-1024 | `ML_KEM_1024` | pure |
| Key encapsulation | X-Wing, "ML-KEM-768 with X25519" | `KEM_XWING` | hybrid |

Google recommends the hybrid for most uses: "for most general purpose applications, we strongly recommend using a hybrid approach."[^4] Post-quantum KEMs were announced in preview on 2025-10-08.[^4] The 2026-08-12 roadmap calls Cloud KMS support for ML-KEM, ML-DSA and SLH-DSA "generally available" and quantum-safe key import "in the process" of being enabled, with Quantum-safe Key Import (BYOK) targeted for 2026.[^5] The Cloud HSM entry, "Quantum-Safe Cloud HSM (FIPS 140-3 L3)", is targeted for 2028.[^5]

### Other services

The 2026-12-04 post lists "Google Workspace, including Gmail SMTP" and "internally within our cloud network" among places Google protects data in transit with post-quantum cryptography, without naming algorithms.[^6] The roadmap marks these as planned for 2026/2027: Cloud VPN, Cloud Interconnect, GCE OS Login, Cloud SDK, gcloud CLI, GKE service mesh, client libraries, Cloud Storage SDK, Storage Transfer Service, BigQuery CLI and Data Transfer Service.[^5]

## Versions

| Change | Date | Applies to | Source |
|---|---|---|---|
| Cloud KMS post-quantum KEMs in preview | 2025-10-08 | Cloud KMS |[^4] |
| Quantum-confidential ALTS | 2025, "Completed" | internal |[^5] |
| TLS post-quantum key exchange available, opt in (Phase 1) | 2026-06-02 | Application Load Balancers, external proxy Network Load Balancers |[^2] |
| Default on, deferral possible (Phase 2) | 2026-10 | same |[^1][^2] |
| Enabled always, deferral ineffective (Phase 3) | after 2027-10 | same |[^1][^2] |

The roadmap of 2026-08-12 describes load balancer support as "initially available on an opt-in basis". The documentation, last updated 2026-12-03, and the release note of 2026-11-16 say Phase 2 began in October 2026. These agree on the sequence; the newer sources are the current state.[^1][^5][^2]

## Configuration

### Enabling PQC

Nothing to do on load balancers: "This is the default behavior if no SSL policy is attached."[^1] Customers must update clients to negotiate TLS 1.3 and X25519MLKEM768.[^5]

### Disabling classical algorithms

No setting that refuses classical key agreement on load balancers is documented (checked 2026-12-05).[^1] The only control over the hybrid group goes the other way: the SSL policy field `post-quantum-key-exchange` set to `DEFERRED` "lets you delay enabling post-quantum key exchange until October 2027". After that "deferral options will no longer be effective".[^1][^2] The 2026-12-04 post suggests an organization policy "to restrict TLS versions to TLS 1.3", which excludes clients that cannot offer TLS 1.3 but does not require a hybrid group.[^6]

## Vendor commitments

- **2026-08-12, end of 2027.** Store-now-decrypt-later mitigation: load balancers (completed), Cloud VPN, Cloud Interconnect, SDKs and data pipeline tools by 2026/2027.[^5]
- **2026-08-12, end of 2028.** Integrity and non-repudiation: Private CA 2027, Cloud IAM 2028, "Google Trust Service: Merkle Tree Certificates" 2028, ML-DSA and SLH-DSA certificates "where meaningful" following IETF work.[^5]
- **2026-08-12, end of 2028.** Foundations: Cloud HSM, External Key Management, Confidential Computing attestation.[^5]
- **2026-08-12, target 2029.** "full PQC readiness by 2029".[^5]

## References

[^1]: Google Cloud, "Post-quantum TLS" (Cloud Load Balancing), last updated 2026-12-03. https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls (accessed 2026-12-05)
[^2]: Google Cloud, Cloud Load Balancing release notes, entries of 2026-06-02 and 2026-11-16. https://docs.cloud.google.com/load-balancing/docs/release-notes (accessed 2026-12-05)
[^3]: Google Cloud, "Key purposes and algorithms" (Cloud KMS), last updated 2026-12-03. https://docs.cloud.google.com/kms/docs/algorithms (accessed 2026-12-05)
[^4]: Google Cloud Blog, "Announcing quantum-safe key encapsulation mechanisms in Cloud KMS", 2025-10-08. https://cloud.google.com/blog/products/identity-security/announcing-quantum-safe-key-encapsulation-mechanisms-in-cloud-kms (accessed 2026-12-05)
[^5]: Google Cloud Blog, "PQC in plaintext: Google Cloud's post-quantum cryptography roadmap", 2026-08-12. https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap (accessed 2026-12-05)
[^6]: Google Cloud Blog, "Moving to post-quantum cryptography: How enterprises can prepare now", 2026-12-04. https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now (accessed 2026-12-05)
