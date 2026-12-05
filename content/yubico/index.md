---
title: Yubico
description: Hardware authenticator vendor; YubiKey 5 is classical and a post-quantum YubiKey with ML-DSA and ML-KEM is in beta from 2026-11-03.
vendor: Yubico
website: https://www.yubico.com/
reviewed: 2026-12-05
---

## Summary

- The YubiKey 5 series, including firmware 5.8, supports only classical public-key algorithms; see [YubiKey](/yubico/yubikey/).[^1]
- Yubico's next-generation YubiKey with [ML-DSA](/algorithms/ml-dsa/) signatures and [ML-KEM](/algorithms/ml-kem/) key encapsulation is in beta, opened 2026-11-03, on "a new secure element".[^2]
- Existing keys cannot be updated: "Once programmed, YubiKeys cannot be updated to another version."[^3]
- 2025-10-21: Yubico demonstrated a post-quantum signature prototype on a security key and called it "prototype level".[^4]
- No general availability date for the post-quantum YubiKey is published (checked 2026-12-05).[^2][^5]

{: .target }
> 2026-11-03: the PQC Beta Program for the next-generation YubiKey opens to developers and early adopters.[^2]

## Statements

| Date | Statement | Source |
|---|---|---|
| 2025-10-21 | "The post-quantum work is prototype level"; "New hardware is required" | [^4] |
| 2026-06-26 | Blog on the federal order: hardware keys "need to support PQC algorithms ML-KEM and ML-DSA" | [^6] |
| 2026-11-03 | PQC-ready YubiKey Beta announced at YubiNation | [^7] |
| 2026-12-03 | "accelerate post-quantum migration"; beta units distributed to customers and partners | [^5] |

- Yubico lists four areas: standards, algorithm diversification, cryptographic agility, credential continuity.[^5]
- Related: [WebAuthn](/protocols/webauthn/), [SSH](/protocols/ssh/), [OpenSSH](/software/openssh/), [Android](/google/android/), [Apple platforms](/apple/platforms/).

## Pages

- [YubiKey](/yubico/yubikey/): applications, algorithms, firmware versions, SSH key types, post-quantum status.

## References

[^1]: Yubico, YubiKey Technical Manual, "Smart Card - PIV Compatible Specifics" and "FIDO Specifics". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-piv.html (accessed 2026-12-05)
[^2]: Yubico, "PQC Beta Program". https://www.yubico.com/pqc-beta-program/ (accessed 2026-12-05)
[^3]: Yubico, YubiKey Technical Manual, "Firmware Overview". https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-overview.html (accessed 2026-12-05)
[^4]: Yubico Blog, "Future-proofing authentication: A look at the future of post-quantum cryptography", 2025-10-21. https://www.yubico.com/blog/future-proofing-authentication-a-look-at-the-future-of-post-quantum-cryptography/ (accessed 2026-12-05)
[^5]: Yubico Blog, "Accelerating post-quantum readiness: Four key considerations for cryptographic resilience", 2026-12-03. https://www.yubico.com/blog/post-quantum-cryptography-readiness/ (accessed 2026-12-05)
[^6]: Yubico Blog, "Post-quantum cryptography is now a federal mandate", 2026-06-26. https://www.yubico.com/blog/post-quantum-cryptography-is-now-a-federal-mandate-heres-what-it-means-and-what-your-agency-should-do-now/ (accessed 2026-12-05)
[^7]: Yubico Blog, "YubiNation 2026", 2026-11-03. https://www.yubico.com/blog/yubination-2026-future-of-digital-trust/ (accessed 2026-12-05)
