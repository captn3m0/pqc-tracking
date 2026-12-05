---
title: NIST statement on recent research, December 2026
description: The NIST statement of 2026-12-03 on its post-quantum standards and a revised deprecation timeline.
reviewed: 2026-12-05
---

## Summary

- On 2026-12-03 the US National Institute of Standards and Technology (NIST) published a "Statement on Implications of Recent Research on Cryptographic Security".[^1]
- NIST says it "remains confident in the security of our post-quantum cryptography standards".
- It says organisations "should aggressively accelerate their planned transition to post quantum cryptography".
- It says NIST "will soon release a revised and more aggressive deprecation timeline" for quantum-vulnerable algorithms. No date is given.
- It names no algorithm and no deadline.

This page reports what the statement says. It does not interpret it.

## Who issued it and scope

NIST publishes the US federal standards for post-quantum cryptography: FIPS 203 ([ML-KEM](/algorithms/ml-kem/)), FIPS 204 ([ML-DSA](/algorithms/ml-dsa/)) and FIPS 205 ([SLH-DSA](/algorithms/slh-dsa/)). The statement appears in the post-quantum cryptography section of its website and addresses "the private and public sectors".[^1]

## What it says

The statement is one paragraph. In full:[^1]

> Recent reports from Anthropic and the NSA have highlighted the critical need for organizations to ensure they are using the latest, best available cryptography to protect their data and systems. NIST has assessed the recent research results reported by Anthropic and remains confident in the security of our post-quantum cryptography standards.
>
> The rapid advances in SI and quantum computing demand that the private and public sectors take two actions with both urgency and care. First, organizations should aggressively accelerate their planned transition to post quantum cryptography (PQC), emphasizing and prioritizing high-risk and critical applications and systems. Second, with the rapid advances that SI is demonstrating in providing ever more capable analytic tools, it is both prudent and urgent that NIST and the cryptography community re-evaluate projections about how long quantum-vulnerable encryption algorithms and standards will continue to be adequate to protect our information-based society.
>
> NIST, along with others, has produced PQC migration guidance that should be used to drive and speed up the process. NIST is assessing the adequacy of current quantum-vulnerable encryption standards and will soon release a revised and more aggressive deprecation timeline that emphasizes PQC deployment.

The paragraph breaks above are added for reading; the original is a single block.

### What the statement does not say

Checked against the full text on 2026-12-05:

- It does not name any algorithm, curve or key size.
- It does not describe the research it refers to, or link to it.
- It does not say when the revised deprecation timeline will be published, or what it will contain.
- It does not link to the migration guidance it mentions.

## Dates

| Date | Event |
|---|---|
| 2024-08-13 | FIPS 203, 204 and 205 published.[^2] |
| 2026-12-03 | Statement published. |
| Not stated | Revised deprecation timeline, described as coming "soon". |

When NIST publishes the revised timeline it should get its own page.

## Related

- [NSA advisory, Immediate Actions to Push Toward Post-Quantum](/guidance/nsa-immediate-actions/)
- [US joint statement of 2026-12-02](/guidance/us-joint-statement-2026-12/)

## References

[^1]: NIST, [NIST Statement on Implications of Recent Research on Cryptographic Security](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security), 2026-12-03. Accessed 2026-12-05.
[^2]: NIST, [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final), [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) and [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final), each published 2024-08-13. Accessed 2026-12-05.
