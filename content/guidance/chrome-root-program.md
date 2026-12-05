---
title: Chrome Root Program and post-quantum HTTPS
description: Chrome dates for ECDSA P-256 CA keys, Merkle Tree Certificates and the Chrome Quantum-resistant Root Store.
reviewed: 2026-12-05
---

## Summary

- **2027-03-15**: Chrome "intends to stop trusting Certification Authority (CA) keys using ECDSA P-256". Sites whose certificates chain to such a CA will show a full-page warning.[^1]
- Chrome encourages site operators to move their own keys off [ECDSA P-256](/algorithms/ecdsa-p256/) and to adopt [X25519MLKEM768](/algorithms/x25519mlkem768/) for key agreement.[^1]
- Chrome will not add traditional X.509 certificates containing post-quantum algorithms to its public root store. Post-quantum authentication on the web is planned through [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/) (MTCs).[^2][^3]
- Public MTCs are planned in phases: Phase 2 in 2027 Q1 and Phase 3 in 2027 Q3.[^2]
- A new Chrome Quantum-resistant Root Store, with its own root programme, "only supports MTCs".[^2]
- For private PKI, Chrome supports ML-DSA certificates from Chrome 150.[^3]

This page reports what Chrome has published. See [Web PKI](/protocols/web-pki/) for background.

## Who issued it and scope

The sources are Google's Chrome Security Team and the Chrome Root Program, which decides which certification authorities Chrome trusts. The statements apply to Chrome. The December 2026 post adds that "most other major browsers have also announced support for MTCs", without naming them.[^1]

The plans affect three groups: certification authorities, operators of public websites, and anyone running a private PKI that Chrome clients use.

## What it says

### ECDSA P-256 CA keys (post of 2026-12-03)

> As of March 15, 2027, Chrome intends to stop trusting Certification Authority (CA) keys using ECDSA P-256 (secp256r1). Websites whose certificates chain to a P-256 CA will need a new certificate to stay trusted by default in Chrome. The new certificate must be issued by a CA that does not use an ECDSA P-256 key, ideally one that is CNSA 1.0 compliant. After that date, Chrome will display a full-page interstitial to users visiting sites using TLS certificates that chain to an ECDSA P-256 CA.[^1]

For website operators:[^1]

- "Website operators can check if any certificate in their chain has an ECDSA P-256 CA key. If so, they should work with their CA or hosting provider to acquire and install a replacement certificate before March 15, 2027."
- "We strongly encourage website operators to migrate their own server's keys away from ECDSA P-256, and to adopt hybrid ML-KEM key agreement (X25519MLKEM768) to ensure your website's traffic is secure from emerging attacks."

The requirement is on CA keys. Moving the site's own key is encouraged, not required, in this post. The post says "We've communicated with all CAs using impacted keys." It does not describe the "emerging attacks".[^1]

The phrase "CNSA 1.0 compliant" links to the [NSA advisory of December 2026](/guidance/nsa-immediate-actions/).

### Merkle Tree Certificates (posts of 2026-02-27 and 2026-12-03)

> To ensure the scalability and efficiency of the ecosystem, Chrome has no immediate plan to add traditional X.509 certificates containing post-quantum cryptography to the Chrome Root Store. Instead, Chrome, in collaboration with other partners, is developing an evolution of HTTPS certificates based on Merkle Tree Certificates (MTCs).[^2]

The three phases, as set out in February 2026:[^2]

| Phase | When | What |
|---|---|---|
| 1 | Under way in 2026-02 | A feasibility study with Cloudflare. "Every MTC-based connection is backed by a traditional, trusted X.509 certificate during this experiment." |
| 2 | 2027 Q1 | Chrome intends to invite Certificate Transparency log operators "with at least one 'usable' log in Chrome before February 1, 2026 to participate in the initial bootstrapping of public MTCs". |
| 3 | 2027 Q3 | Requirements for onboarding additional CAs into the Chrome Quantum-resistant Root Store are finalised "early in Phase 2". "This phase will also introduce the ability for sites to opt in to downgrade protections." |

The December 2026 post says: "Chrome will support MTCs and is working with CAs to ensure availability very early next year, and interop testing is already underway."[^1]

### The Chrome Quantum-resistant Root Store

The February post describes a "new Chrome Quantum-resistant Root Store (CQRS) and corresponding Root Program that only supports MTCs", which "will operate alongside our existing Chrome Root Program".[^2] It also commits to the existing programme: "we remain fully committed to supporting our current CA partners in the Chrome Root Store".[^2]

Directions the post lists for the new programme, described as things that "might be expressed by": ACME-only workflows, a modern revocation framework replacing CRLs, reproducible domain control validation, and continuous monitoring in place of annual third-party audits.[^2]

### Testing (page last updated 2026-12-04)

From the Chrome Quantum-resistant Root Program testing instructions:[^3]

- "Beginning in Chrome 150, Chrome supports ML-DSA in private PKI hierarchies."
- "Chrome Canary (152 and higher) supports testing Standalone and Landmark-relative MTCs", with the flags `verify-mtcs` and `test-root-store`.
- Applications to add test cosigners "opened in July 2026, and are open to any organization currently operating either traditional root CAs or CT logs included in Chrome".
- Test certificates face production rules, including "restrictions to 7-day or 47-day maximum validity".
- "For both Mirroring and CA Cosigners, we will accept only ML-DSA-44 ... cosigning keys. There is no equivalent key restriction on the test Subscriber certificates."
- "Standalone certificates must have at least two cosignatures."
- Test keys "will not be accepted for production use in Chrome".
- New CA cosigners must follow at least draft-ietf-plants-merkle-tree-certs-07.

The page refers to "Phase 2 (production inclusion in the default Chrome Quantum-resistant Root Store)" launching "in 2027".[^3]

### The longer roadmap (2026-02-27)

A Chromium document by David Benjamin and Joe DeBlasio outlines four stages for post-quantum authentication. It gives no dates and describes itself as "not a precise specification but a rough outline".[^4]

1. **Add post-quantum options.** "This starts the transition but does not not give security benefits."
2. **Opt-in individual sites.** "An HSTS-like mechanism to require PQ on sites that opt in, as a stopgap measure until Stage 3." The example header is `Require-Post-Quantum: max-age=31536000; includeSubDomains`.
3. **Require a post-quantum PKI.** "Requiring PQ CAs (but not necessarily PQ TLS keys) from all sites for robust downgrade protection."
4. **Require post-quantum TLS keys.** "Completing the transition in a far-future stage that requires all sites to have fully migrated to PQ."

## Dates

| Date | Event | Source |
|---|---|---|
| 2026-02-27 | MTC plan and roadmap published. Phase 1 under way. |[^2][^4] |
| 2026-07 | Applications open for the MTC test root store; processing from 2026-07-31. |[^3] |
| 2026-12-03 | ECDSA P-256 CA key date announced. |[^1] |
| "Very early" 2027 | MTC availability Chrome is working towards with CAs. |[^1] |
| 2027 Q1 | MTC Phase 2. |[^2] |
| 2027-03-15 | Chrome intends to stop trusting ECDSA P-256 CA keys. |[^1] |
| 2027 Q3 | MTC Phase 3. |[^2] |

The wording throughout is "intends" and "plan"; none of these dates has passed as of 2026-12-05.

## References

[^1]: Google Chrome Security Team, [Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/), 2026-12-03. Accessed 2026-12-05.
[^2]: Google, [Cultivating a robust and efficient quantum-safe HTTPS](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/), 2026-02-27. Accessed 2026-12-05.
[^3]: Chrome Root Program, [Chrome Quantum-resistant Root Program: Testing Instructions](https://googlechrome.github.io/chromerootprogram/cqrp/testing/), last updated 2026-12-04. Accessed 2026-12-05.
[^4]: Chromium, [Post-Quantum HTTPS Authentication Roadmap](https://www.chromium.org/Home/chromium-security/post-quantum-auth-roadmap/), 2026-02-27. Accessed 2026-12-05.
