---
title: Google
description: Google's 2029 post-quantum migration timeline, and where Chrome, Google Cloud and Android stand.
vendor: Google
website: https://blog.google/
reviewed: 2026-12-05
---

Google makes the Chrome browser, the Android platform and Google Cloud, and runs services such as google.com and Gmail. This page covers company-wide commitments. Product detail is on [Chrome](/google/chrome/), [Google Cloud](/google/cloud/) and [Android](/google/android/). The Chrome Root Program, which decides which certificate authorities Chrome trusts, is on its own page: [Chrome Root Program and post-quantum HTTPS](/guidance/chrome-root-program/).

## Summary

- Google set a 2029 timeline for its own post-quantum migration on 2026-03-25 and said it prioritises migration for authentication services.[^1]
- Key agreement is hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) in Chrome, on Google Cloud load balancers and, per Google, on google.com and `*.googleapis.com`.[^2][^3]
- Post-quantum authentication is not deployed on the public web. Chrome's route is [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/); Google Cloud lists "Google Trust Service: Merkle Tree Certificates" for 2028.[^2]
- Chrome intends to stop trusting CA keys using [ECDSA P-256](/algorithms/ecdsa-p256/) on 2027-03-15.[^4]
- No setting that removes classical key agreement is documented for Chrome or for Google Cloud load balancers (checked 2026-12-05); see the product pages.

## Cryptographic operations

### Web services

Google reports that its public endpoints offer hybrid key agreement. The Google Cloud roadmap says "Google Cloud API endpoints now offer quantum-safe key exchange ... These endpoints include google.com and *.googleapis.com, and both have implemented NIST-standardized ML-KEM (FIPS 203) in hybrid mode."[^2] On 2026-12-04 Google Cloud's CISO listed the places where Google "protects data in transit with post-quantum cryptography": Android, Chrome, "Google Workspace, including Gmail SMTP", google.com, `*.googleapis.com`, Google Cloud load balancers and the internal cloud network.[^5] The post does not name algorithms for Workspace or Gmail SMTP. The proof below records what google.com negotiates from one location on one date.

### Internal traffic

The roadmap lists "Quantum-confidential ALTS", Google's internal transport protocol, as completed in 2025. "Quantum-authentic ALTS" is planned for 2026/2027.[^2] ALTS algorithms are not named in that post (checked 2026-12-05).

### Client products

Chrome offers hybrid key agreement; see [Chrome](/google/chrome/). Android's platform work is signatures, in [Android](/google/android/).

## Vendor commitments

All quotations are from Google. Dates in brackets are targets.

- **2026-03-25, target 2029.** "Google's introducing a 2029 timeline to secure the quantum era with post-quantum cryptography (PQC) migration." The post adds: "we've adjusted our threat model to prioritize PQC migration for authentication services".[^1]
- **2026-08-12, Google Cloud, target 2029.** "We plan to achieve full PQC readiness by 2029, when our efforts converge. We anticipate continuing those efforts into the 2030s". The post says some hardware "may extend beyond 2029" and that "we will continue to refine and update our deployment schedules."[^2]
- **Google Cloud domain targets from the same roadmap.** Store-now-decrypt-later mitigation, end of 2027. Integrity and non-repudiation, end of 2028. Foundations and key management, end of 2028. Examples: Private CA (Certificate Authority Service) 2027; Cloud IAM 2028; Google Trust Service Merkle Tree Certificates 2028; Quantum-Safe Cloud HSM (FIPS 140-3 L3) 2028.[^2]
- **2026-12-03, Chrome.** "As of March 15, 2027, Chrome intends to stop trusting Certification Authority (CA) keys using ECDSA P-256 (secp256r1)."[^4] See [Chrome](/google/chrome/).
- **2026-12-03, joint statement.** Google signed, with Amazon, Anthropic, Apple, Cloudflare, Microsoft, OpenAI and Oracle: "We strongly support the guidance issued by the U.S. government urging organizations to move to the algorithms in the National Institute of Standards and Technology (NIST) Post-Quantum Cryptography (PQC) standards and to accelerate the migration as soon as possible."[^6] See [US joint statement](/guidance/us-joint-statement-2026-12/) and [NSA immediate actions](/guidance/nsa-immediate-actions/).
- **2026-12-04, Google Cloud.** "We continue to evaluate where further acceleration is warranted across both customer-facing and internal services". It also says the default capabilities "follow broad NIST PQC standards" and points to account teams for "strict CNSA 2.0 architecture guidance".[^5] See [CNSA 2.0](/guidance/cnsa-2.0/).

## Proofs

```proof
google-https
```

## References

[^1]: Google, "Quantum frontiers may be closer than they appear", 2026-03-25. https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/ (accessed 2026-12-05)
[^2]: Google Cloud Blog, "PQC in plaintext: Google Cloud's post-quantum cryptography roadmap", 2026-08-12. https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap (accessed 2026-12-05)
[^3]: Google Cloud, "Post-quantum TLS" (Cloud Load Balancing), last updated 2026-12-03. https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls (accessed 2026-12-05)
[^4]: Google Chrome Security Team, "Keeping HTTPS Connections Safe in Chrome", 2026-12-03. https://blog.google/security/keeping-https-connections-safe-in-chrome/ (accessed 2026-12-05)
[^5]: Google Cloud Blog, Chris Betz, "Moving to post-quantum cryptography: How enterprises can prepare now", 2026-12-04. https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now (accessed 2026-12-05)
[^6]: Google, "Supporting the U.S. government's guidance on post-quantum cryptography", 2026-12-03. https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/ (accessed 2026-12-05)
