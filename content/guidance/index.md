---
title: Guidance
description: What standards bodies, governments and browser vendors have published about the move to post-quantum cryptography, with links.
reviewed: 2026-12-05
---

Published requirements, statements and timelines, newest first. Each entry quotes the issuing body and links to the document; nothing here is interpretation, and product pages do not judge products against them.

### Anthropic and OpenAI joint statement {#anthropic-openai-statement}

[Joint statement from Anthropic and OpenAI on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography), 2026-12-05.

- Their researchers "separately found weaknesses in some of the cryptography that protects the internet"; the findings "do not affect NIST's post-quantum standards and they aren't an immediate threat to the public".
- Both companies are moving the migration of their own systems "from several years out to the first half of 2027".
- The statement does not name the affected algorithms.

### Chrome Root Program and post-quantum HTTPS {#chrome-root-program}

[Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/), Google Chrome Security Team, 2026-12-03.

- 2027-03-15: Chrome "intends to stop trusting Certification Authority (CA) keys using ECDSA P-256".
- Chrome encourages site operators to adopt [X25519MLKEM768](/algorithms/x25519mlkem768/) for key agreement.
- Post-quantum authentication is planned through [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/), not post-quantum X.509 certificates: see [Cultivating a robust and efficient quantum-safe HTTPS](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/) (2026-02-27), the [Post-Quantum HTTPS Authentication Roadmap](https://www.chromium.org/Home/chromium-security/post-quantum-auth-roadmap/) and the [Quantum-resistant Root Program testing instructions](https://googlechrome.github.io/chromerootprogram/cqrp/testing/).

### NIST statement on recent research {#nist-statement}

[NIST Statement on Implications of Recent Research on Cryptographic Security](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security), 2026-12-03.

- NIST "remains confident in the security of our post-quantum cryptography standards".
- Organisations "should aggressively accelerate their planned transition to post quantum cryptography".
- NIST "will soon release a revised and more aggressive deprecation timeline"; no date is given.

### US joint statement on cryptographic capabilities {#us-joint-statement}

[Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), ONCD, NSA and CISA, 2026-12-02.

- American companies "have disclosed discoveries that impact the security of some cryptography currently in use".
- It calls for industry and government to "expeditiously upgrade our digital infrastructure".
- It names no algorithm, no product and no deadline.
- The same day Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI and Oracle published a joint statement supporting it, carried by [Anthropic](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography), [OpenAI](https://openai.com/index/joint-statement-post-quantum-cryptography/), [Google](https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/) and [AWS](https://aws.amazon.com/blogs/security/accelerating-the-adoption-of-post-quantum-cryptography/).

### NSA advisory, Immediate Actions to Push Toward Post-Quantum {#nsa-immediate-actions}

[Immediate Actions to Push Toward Post-Quantum](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) (PDF), Cybersecurity Advisory PP-26-4956, 2026-12-01.

- Six actions, ordered "to emphasize quick wins with the broadest reach first", starting with an inventory of algorithms not "approved in CNSA 2.0 or CNSA 1.0".
- "Enabling PQC settings where available; otherwise configure to the strongest approved classical options."
- For TLS, hybrid key exchange is to be configured according to [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html). The advisory gives no deadlines.

### CNSA 2.0 {#cnsa-2-0}

The NSA's algorithm suite for US national security systems, described in the advisory above; TLS profile in [draft-becker-cnsa2-tls-profile-06](https://datatracker.ietf.org/doc/draft-becker-cnsa2-tls-profile/06/), 2026-10-30.

- Names [ML-KEM-1024](/algorithms/ml-kem/) for key establishment and [ML-DSA-87](/algorithms/ml-dsa/) for signatures.
- The TLS 1.3 profile permits only the group `MLKEM1024` and the signature scheme `mldsa87`, and no hybrids.
- CNSA 1.0 (classical, P-384 and RSA 3072) is presented as an interim option where CNSA 2.0 is not yet possible.
