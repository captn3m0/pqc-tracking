---
title: Google
description: Google's 2029 post-quantum migration timeline, and where Chrome, Google Cloud and Android stand.
vendor: Google
website: https://blog.google/
---

[Google](https://blog.google/) makes the Chrome browser, the Android operating system and the Google Cloud platform, besides its own web services. Each has its own page here.

On 2026-03-25 Google set a 2029 timeline for its own post-quantum migration and said it prioritises authentication services.[^1] Key agreement is hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) in Chrome, on Google Cloud load balancers and, per Google, on google.com and `*.googleapis.com`; see [Chrome](/google/chrome/), [Google Cloud](/google/cloud/) and [Android](/google/android/).[^2][^3] Post-quantum authentication is not deployed on the public web. Chrome's route is [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/), and Google Cloud lists "Google Trust Service: Merkle Tree Certificates" for 2028.[^2] Chrome intends to stop trusting CA keys using [ECDSA P-256](/algorithms/ecdsa-p256/) on 2027-03-15; see [Chrome Root Program and post-quantum HTTPS](https://blog.google/security/keeping-https-connections-safe-in-chrome/).[^4] No setting that removes classical key agreement is documented for Chrome or Google Cloud load balancers (checked 2026-12-05).

{: .target }
> 2026-03-25: "Google's introducing a 2029 timeline to secure the quantum era with post-quantum cryptography (PQC) migration."[^1]

## Cryptographic operations

- Web services: "Google Cloud API endpoints now offer quantum-safe key exchange ... These endpoints include google.com and *.googleapis.com, and both have implemented NIST-standardized ML-KEM (FIPS 203) in hybrid mode."[^2] The proof below records what google.com negotiates from one location on one date.
- 2026-12-04, Google Cloud's CISO lists where Google "protects data in transit with post-quantum cryptography": Android, Chrome, "Google Workspace, including Gmail SMTP", google.com, `*.googleapis.com`, Cloud load balancers and the internal cloud network; no algorithms named for Workspace or Gmail SMTP.[^5]
- Internal: "Quantum-confidential ALTS" completed in 2025; "Quantum-authentic ALTS" planned 2026/2027; ALTS algorithms not named (checked 2026-12-05).[^2]
- Clients: Chrome offers hybrid key agreement ([Chrome](/google/chrome/)); Android work is signatures ([Android](/google/android/)).

## Vendor commitments

All quotations are from Google; dates in brackets are targets.

- 2026-03-25, target 2029: "we've adjusted our threat model to prioritize PQC migration for authentication services".[^1]
- 2026-08-12, Google Cloud, target 2029: "We plan to achieve full PQC readiness by 2029, when our efforts converge. We anticipate continuing those efforts into the 2030s"; some hardware "may extend beyond 2029"; "we will continue to refine and update our deployment schedules."[^2]
- Google Cloud domain targets: store-now-decrypt-later mitigation end of 2027; integrity and non-repudiation end of 2028; foundations and key management end of 2028. Examples: Private CA 2027; Cloud IAM 2028; Google Trust Service Merkle Tree Certificates 2028; Quantum-Safe Cloud HSM (FIPS 140-3 L3) 2028.[^2]
- 2026-12-03, Chrome: "As of March 15, 2027, Chrome intends to stop trusting Certification Authority (CA) keys using ECDSA P-256 (secp256r1)."[^4] See [Chrome](/google/chrome/).
- 2026-12-03, joint statement signed with Amazon, Anthropic, Apple, Cloudflare, Microsoft, OpenAI and Oracle: "We strongly support the guidance issued by the U.S. government urging organizations to move to the algorithms in the National Institute of Standards and Technology (NIST) Post-Quantum Cryptography (PQC) standards and to accelerate the migration as soon as possible."[^6] See [US joint statement](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) and [NSA immediate actions](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).
- 2026-12-04, Google Cloud: "We continue to evaluate where further acceleration is warranted across both customer-facing and internal services"; default capabilities "follow broad NIST PQC standards"; account teams give "strict CNSA 2.0 architecture guidance".[^5] See [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).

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
