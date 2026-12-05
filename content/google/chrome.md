---
title: Google Chrome
description: Hybrid key agreement by Chrome version, the enterprise policies that control it, ML-DSA in private PKI and Merkle Tree Certificate testing.
vendor: Google
website: https://www.google.com/chrome/
reviewed: 2026-12-05
---

Chrome is a TLS client. This page covers key agreement, the policies that control it, and what Chrome supports for post-quantum certificates. Which certificate authorities Chrome trusts, the phases of Merkle Tree Certificates and the full text of the 2027-03-15 announcement are on [Chrome Root Program and post-quantum HTTPS](/guidance/chrome-root-program/) and are not repeated here.

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is default on desktop. The enterprise policy text says "Prior to Chrome 131, the algorithm was Kyber".[^1]
- Authentication: Chrome supports [ML-DSA](/algorithms/ml-dsa/) in private PKI hierarchies from Chrome 150. It will not add post-quantum X.509 certificates to its public root store.[^2]
- [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/) can be tested in Chrome Canary 152 or later with two flags.[^2]
- Offering post-quantum key agreement can be disabled by policy until the policies are removed, which the policy text says will happen "sometime after Chrome version 145".[^1]
- No setting is documented that makes Chrome refuse classical key agreement (checked 2026-12-05).[^1]
- On 2027-03-15 Chrome intends to stop trusting CA keys using [ECDSA P-256](/algorithms/ecdsa-p256/).[^3]

## Cryptographic operations

### Key agreement

Chrome is the client in [TLS 1.3](/protocols/tls-1.3/). It sends a hybrid group in its ClientHello and the server may select it or another group. This establishes session keys. The Chrome Enterprise policy text says: "Offering a post-quantum key agreement is backwards-compatible. Existing TLS servers and networking middleware are expected to ignore the new option and continue selecting previous options." It also warns that devices that do not implement TLS correctly "may disconnect in response to unrecognized options or the resulting larger messages".[^1]

| Group | Kind | Chrome | State |
|---|---|---|---|
| `X25519Kyber768` (draft Kyber, before the ML-KEM standard) | hybrid | 124 planned for desktop | replaced by X25519MLKEM768[^1][^4] |
| [X25519MLKEM768](/algorithms/x25519mlkem768/) | hybrid | 131 and later | default on desktop[^1] |

The March 2024 Intent to Ship said: "We plan to ship Kyber (ML-KEM) by default on desktop platforms only starting in M124", because the larger key share added latency that was "far more noticeable" on Android, and Chrome would "come up with a broader strategy for when and how to ship post-quantum cryptography on Android". The same message lists estimated shipping milestones of 128 for Android and WebView.[^4] The enterprise policy lists Android as a supported platform from 116.[^1] Chrome has not said in the pages I checked whether Chrome on Android offers the group by default today (checked 2026-12-05).

Chrome's guidance to site operators on 2026-12-03: "We strongly encourage website operators to ... adopt hybrid ML-KEM key agreement (X25519MLKEM768)".[^3]

On 2026-12-04 Google Cloud told customers to "configure ML-KEM-1024 in Chrome where enterprise compliance requires it".[^5] The post does not name the setting. The Chromium policy definitions at the commit in[^1] contain no policy with ML-KEM, 1024, CNSA or quantum in the name other than the three below (checked 2026-12-05).

### Certificates

Chrome verifies server certificates. Chrome "will not add traditional X.509 certificates containing post-quantum algorithms to its public root store"; see [Chrome Root Program](/guidance/chrome-root-program/). Support that exists:

- ML-DSA in private PKI. "Beginning in Chrome 150, Chrome supports ML-DSA in private PKI hierarchies, making it possible to test non-MTC post-quantum X.509 certificates locally or within enterprise environments."[^2] The page does not name the parameter sets Chrome accepts (checked 2026-12-05).
- Merkle Tree Certificates, test only. "The testing root store is only supported in the Canary channel in versions of Chrome 152 and higher." Enable `verify-mtcs` and `test-root-store` in `chrome://flags`, then update the "PKI Metadata Fastpush" component in `chrome://components`. Test keys "will not be accepted for production use in Chrome".[^2]
- Chrome DevTools shows the negotiated signature algorithm and key exchange; the testing page gives "ML-DSA-44 (or different)" and "X25519MLKEM768 (ML-KEM)" as the expected values for an MTC connection.[^2]

The 2027-03-15 change is a trust change for CA keys using ECDSA P-256 (secp256r1), not a post-quantum feature. It is covered, with the exact wording, on the [Chrome Root Program](/guidance/chrome-root-program/) page.[^3]

## Versions

| Change | Version | Source |
|---|---|---|
| X25519Kyber768 hybrid key agreement, desktop | 124 (planned in the Intent to Ship, 2024-03-18) |[^4] |
| X25519MLKEM768 replaces Kyber | 131 |[^1] |
| `PostQuantumKeyAgreementEnabled` policy introduced | 116 |[^1] |
| `DevicePostQuantumKeyAgreementEnabled` policy (ChromeOS) | 128 |[^6] |
| `WebRtcPostQuantumKeyAgreement` policy | 140 |[^7] |
| ML-DSA in private PKI | 150 |[^2] |
| MTC testing in Canary with flags | 152 |[^2] |

The table gives the versions the sources state; it does not confirm release dates.

## Configuration

### Enabling PQC

None is needed. Hybrid key agreement is on unless a policy disables it. "If this policy is Enabled or not set, Google Chrome will offer a post-quantum key agreement in TLS connections."[^1]

### Disabling classical algorithms

Not possible with a documented setting (checked 2026-12-05). The policies below can only turn the post-quantum group off.

| Policy | Scope | Supported | Notes |
|---|---|---|---|
| `PostQuantumKeyAgreementEnabled` | TLS in Chrome, ChromeOS, Android | 116 to 146 | Marked deprecated. "This policy is a temporary measure and will be removed sometime after Google Chrome version 145." Boolean; unset gives the default.[^1] |
| `DevicePostQuantumKeyAgreementEnabled` | TLS on ChromeOS devices | 128 to 146 | Deprecated. Takes precedence over `PostQuantumKeyAgreementEnabled` when both are set.[^6] |
| `WebRtcPostQuantumKeyAgreement` | WebRTC DTLS | 140 onward | "If this policy is not set, the value would be set by the default rollout process". Also "a temporary measure".[^7] |

The Chromium roadmap for post-quantum authentication, summarised on the [Chrome Root Program](/guidance/chrome-root-program/) page, proposes an HSTS-like opt-in header for sites. That is a proposal with no dates.

## Vendor commitments

- **2026-12-03, target 2027-03-15.** Chrome "intends to stop trusting Certification Authority (CA) keys using ECDSA P-256".[^3]
- **2026-12-03, target "very early next year".** "Chrome will support MTCs and is working with CAs to ensure availability very early next year, and interop testing is already underway."[^3]
- **2026-12-04.** The testing page says production inclusion in the Chrome Quantum-resistant Root Store, "Phase 2", launches "in 2027".[^2]

## Open work

- Whether `PostQuantumKeyAgreementEnabled` is removed after Chrome 146 is not stated beyond the policy text.[^1]
- Chrome on Android: the 2024 Intent to Ship left the Android strategy open.[^4]

## References

[^1]: Chromium source, `PostQuantumKeyAgreementEnabled.yaml`, commit 1bee55211c22b2a08a12c157ac4f7a560ecec4cf. https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/PostQuantumKeyAgreementEnabled.yaml (accessed 2026-12-05)
[^2]: Chrome Root Program, "Chrome Quantum-resistant Root Program: Testing Instructions", last updated 2026-12-04. https://googlechrome.github.io/chromerootprogram/cqrp/testing/ (accessed 2026-12-05)
[^3]: Google Chrome Security Team, "Keeping HTTPS Connections Safe in Chrome", 2026-12-03. https://blog.google/security/keeping-https-connections-safe-in-chrome/ (accessed 2026-12-05)
[^4]: blink-dev, "Intent to Ship: X25519Kyber768 key encapsulation for TLS on Desktop", 2024-03-18. https://groups.google.com/a/chromium.org/g/blink-dev/c/6xfaov3Z4yo (accessed 2026-12-05)
[^5]: Google Cloud Blog, "Moving to post-quantum cryptography: How enterprises can prepare now", 2026-12-04. https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now (accessed 2026-12-05)
[^6]: Chromium source, `DevicePostQuantumKeyAgreementEnabled.yaml`, commit 1bee55211c22b2a08a12c157ac4f7a560ecec4cf. https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/DevicePostQuantumKeyAgreementEnabled.yaml (accessed 2026-12-05)
[^7]: Chromium source, `WebRtcPostQuantumKeyAgreement.yaml`, commit 1bee55211c22b2a08a12c157ac4f7a560ecec4cf. https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/WebRtc/WebRtcPostQuantumKeyAgreement.yaml (accessed 2026-12-05)
