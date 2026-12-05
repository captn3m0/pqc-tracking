---
title: PQC Directory
description: Where post-quantum cryptography is supported, by product and by version.
---

This is a reference for where post-quantum cryptography (PQC) is deployed: which products support it, since which version, whether it is on by default, and whether the older algorithms can be switched off.

Every page answers the same four questions about a product:

1. Does it support PQC, and to what degree? Which algorithms, hybrid or not, and is any configuration needed?
2. Which version or release date brought each capability?
3. Has the vendor committed to anything that has not shipped yet?
4. Can classical algorithms, especially elliptic curves, be disabled?

Pages are written by people and cite first-party sources. Where a claim can be tested on the wire, the page also carries a proof: a recorded command and its output, re-run on a schedule.

The site records what is supported and what vendors have said. It does not rate products or say which algorithms are safe. See the [guidance](/guidance/) section for what standards bodies and browser vendors require.

## Why now

In the first week of December 2026 several primary sources asked for the migration to be brought forward. Each has a page here that quotes it.

- 2026-12-01: the NSA published [Immediate Actions to Push Toward Post-Quantum](/guidance/nsa-immediate-actions/).[^1]
- 2026-12-02: ONCD, NSA and CISA issued a [joint statement](/guidance/us-joint-statement-2026-12/) that American companies "have disclosed discoveries that impact the security of some cryptography currently in use".[^2]
- 2026-12-02: Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI and Oracle said they "strongly support" that guidance.[^3]
- 2026-12-03: NIST said it will release "a revised and more aggressive deprecation timeline"; see the [NIST statement](/guidance/nist-statement-2026-12/).[^4]
- 2026-12-03: Chrome set 2027-03-15 as the date it intends to stop trusting ECDSA P-256 certificate authority keys; see the [Chrome root program](/guidance/chrome-root-program/).[^5]
- 2026-12-05: [Anthropic and OpenAI](/guidance/anthropic-openai-statement-2026-12/) said their researchers found "weaknesses in some of the cryptography that protects the internet", that these "do not affect NIST's post-quantum standards", and that both companies are moving their own migration to the first half of 2027.[^6]

## Where to start

- [Protocols](/protocols/) explains where PQC fits into TLS, SSH and others.
- [Algorithms](/algorithms/) has one page per algorithm, with its identifiers in each protocol.
- [Software](/software/) covers open source libraries, servers and clients.
- Vendor pages are listed below.

## Contributing

Anyone can edit. Use **Edit this page** on any page, or [start a new page](/contributing/new-page/). Edits are reviewed before they are published. Read the [editorial guidelines](/contributing/editorial-guidelines/) and the [style guide](/contributing/style-guide/) first.

## References

[^1]: NSA, "Immediate Actions to Push Toward Post-Quantum", PP-26-4956, December 2026. https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF (accessed 2026-12-05)
[^2]: ONCD, NSA and CISA, "Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities", 2026-12-02. https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities (accessed 2026-12-05)
[^3]: Anthropic, "Joint statement on transition to post-quantum cryptography", 2026-12-02. https://www.anthropic.com/news/joint-statement-post-quantum-cryptography (accessed 2026-12-05)
[^4]: NIST, "NIST Statement on Implications of Recent Research on Cryptographic Security", 2026-12-03. https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security (accessed 2026-12-05)
[^5]: Chrome Security Team, "Keeping HTTPS connections safe in Chrome", 2026-12-03. https://blog.google/security/keeping-https-connections-safe-in-chrome/ (accessed 2026-12-05)
[^6]: Anthropic, "Joint statement from Anthropic and OpenAI on recent advances in cryptography", 2026-12-05. https://www.anthropic.com/news/joint-statement-cryptography (accessed 2026-12-05)
