---
title: Google Chrome
description: Hybrid key agreement by Chrome version, the enterprise policies that control it, ML-DSA in private PKI and Merkle Tree Certificate testing.
vendor: Google
website: https://www.google.com/chrome/
---

[Chrome](https://www.google.com/chrome/) is Google's web browser, which makes TLS connections to websites and decides which certificate authorities it trusts.

Hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default on desktop since Chrome 131, and the policy text says ["Prior to Chrome 131, the algorithm was Kyber"](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/PostQuantumKeyAgreementEnabled.yaml). Chrome supports [ML-DSA](/algorithms/ml-dsa/) in private PKI hierarchies from Chrome 150 and will not add post-quantum [X.509 certificates to its public root store](https://googlechrome.github.io/chromerootprogram/cqrp/testing/). [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/) can be tested in Chrome Canary 152 or later with two flags. Offering post-quantum key agreement can be disabled by policy until the policies are removed "sometime after Chrome version 145", and no setting makes Chrome refuse classical key agreement. Chrome also [intends to stop trusting](https://blog.google/security/keeping-https-connections-safe-in-chrome/) CA keys using [ECDSA P-256](/algorithms/ecdsa-p256/).

{: .target }
> 2027-03-15: Chrome ["intends to stop trusting Certification Authority (CA) keys using ECDSA P-256"](https://blog.google/security/keeping-https-connections-safe-in-chrome/).

## Cryptographic operations

Trust phases and the full 2027-03-15 text are on [Chrome Root Program and post-quantum HTTPS](https://blog.google/security/keeping-https-connections-safe-in-chrome/).

- Key agreement: Chrome is the [TLS 1.3](/protocols/tls-1.3/) client and sends a hybrid group in its ClientHello. "Offering a post-quantum key agreement is backwards-compatible. Existing TLS servers and networking middleware are expected to ignore the new option and continue selecting previous options."; non-compliant devices ["may disconnect in response to unrecognized options or the resulting larger messages"](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/PostQuantumKeyAgreementEnabled.yaml).

| Group | Kind | Chrome | State |
|---|---|---|---|
| `X25519Kyber768` (draft Kyber, before the ML-KEM standard) | hybrid | 124 planned for desktop | [replaced by X25519MLKEM768](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/PostQuantumKeyAgreementEnabled.yaml) |
| [X25519MLKEM768](/algorithms/x25519mlkem768/) | hybrid | 131 and later | [default on desktop](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/PostQuantumKeyAgreementEnabled.yaml) |

- March 2024 Intent to Ship: "We plan to ship Kyber (ML-KEM) by default on desktop platforms only starting in M124"; latency was "far more noticeable" on Android and Chrome would "come up with a broader strategy for when and how to ship post-quantum cryptography on Android"; [estimated 128 for Android and WebView](https://groups.google.com/a/chromium.org/g/blink-dev/c/6xfaov3Z4yo). The policy lists Android supported from 116. Whether Chrome on Android offers the group by default today is not stated.
- 2026-12-03: ["We strongly encourage website operators to ... adopt hybrid ML-KEM key agreement (X25519MLKEM768)"](https://blog.google/security/keeping-https-connections-safe-in-chrome/).
- 2026-12-04: Google Cloud told customers to "configure ML-KEM-1024 in Chrome where enterprise compliance requires it"; no setting is named, and the Chromium policy definitions at the commit in have no other policy with ML-KEM, 1024, CNSA or quantum in the [name than the three below](https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now).
- ML-DSA in private PKI: "Beginning in Chrome 150, Chrome supports ML-DSA in private PKI hierarchies, making it possible to test non-MTC post-quantum X.509 certificates locally or within enterprise environments."; [accepted parameter sets not named](https://googlechrome.github.io/chromerootprogram/cqrp/testing/).
- MTC, test only: "The testing root store is only supported in the Canary channel in versions of Chrome 152 and higher." Enable `verify-mtcs` and `test-root-store` in `chrome://flags`, then update "PKI Metadata Fastpush" in `chrome://components`; test keys "will not be accepted for production use in Chrome".
- DevTools shows the negotiated signature algorithm and key exchange; an MTC connection is expected to show "ML-DSA-44 (or different)" and "X25519MLKEM768 (ML-KEM)".
- The 2027-03-15 change is a trust change for CA keys using ECDSA P-256 (secp256r1), not a post-quantum feature; see [Chrome Root Program](https://blog.google/security/keeping-https-connections-safe-in-chrome/).

## Versions

Versions as the sources state them; not confirmed release dates.

| Change | Version | Source |
|---|---|---|
| X25519Kyber768 hybrid key agreement, desktop | 124 (planned in the Intent to Ship, 2024-03-18) | [docs](https://groups.google.com/a/chromium.org/g/blink-dev/c/6xfaov3Z4yo) |
| X25519MLKEM768 replaces Kyber | 131 | [docs](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/PostQuantumKeyAgreementEnabled.yaml) |
| `PostQuantumKeyAgreementEnabled` policy introduced | 116 | [docs](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/PostQuantumKeyAgreementEnabled.yaml) |
| `DevicePostQuantumKeyAgreementEnabled` policy (ChromeOS) | 128 | [docs](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/DevicePostQuantumKeyAgreementEnabled.yaml) |
| `WebRtcPostQuantumKeyAgreement` policy | 140 | [docs](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/WebRtc/WebRtcPostQuantumKeyAgreement.yaml) |
| ML-DSA in private PKI | 150 | [docs](https://googlechrome.github.io/chromerootprogram/cqrp/testing/) |
| MTC testing in Canary with flags | 152 | [docs](https://googlechrome.github.io/chromerootprogram/cqrp/testing/) |

## Configuration

- Enabling: none needed. ["If this policy is Enabled or not set, Google Chrome will offer a post-quantum key agreement in TLS connections."](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/PostQuantumKeyAgreementEnabled.yaml)
- Disabling classical: no documented setting; the policies below can only turn the post-quantum group off.

| Policy | Scope | Supported | Notes |
|---|---|---|---|
| `PostQuantumKeyAgreementEnabled` | TLS in Chrome, ChromeOS, Android | 116 to 146 | Deprecated. "This policy is a temporary measure and will be removed sometime after Google Chrome version 145." Boolean; [unset gives the default](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/PostQuantumKeyAgreementEnabled.yaml). |
| `DevicePostQuantumKeyAgreementEnabled` | TLS on ChromeOS devices | 128 to 146 | Deprecated. Takes [precedence over `PostQuantumKeyAgreementEnabled` when both are set](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/DevicePostQuantumKeyAgreementEnabled.yaml). |
| `WebRtcPostQuantumKeyAgreement` | WebRTC DTLS | 140 onward | "If this policy is not set, the value would be set by the default rollout process". Also ["a temporary measure"](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/WebRtc/WebRtcPostQuantumKeyAgreement.yaml). |

- The Chromium roadmap for post-quantum authentication (see [Chrome Root Program](https://blog.google/security/keeping-https-connections-safe-in-chrome/)) proposes an HSTS-like opt-in header for sites; a proposal with no dates.

## Vendor commitments

- 2026-12-03, target 2027-03-15: Chrome ["intends to stop trusting Certification Authority (CA) keys using ECDSA P-256"](https://blog.google/security/keeping-https-connections-safe-in-chrome/).
- 2026-12-03, target "very early next year": "Chrome will support MTCs and is working with CAs to ensure availability very early next year, and interop testing is already underway."
- 2026-12-04: production inclusion in the Chrome Quantum-resistant Root Store, "Phase 2", launches ["in 2027"](https://googlechrome.github.io/chromerootprogram/cqrp/testing/).

## Open work

- Whether `PostQuantumKeyAgreementEnabled` is removed after Chrome 146 is not [stated beyond the policy text](https://chromium.googlesource.com/chromium/src/+/1bee55211c22b2a08a12c157ac4f7a560ecec4cf/components/policy/resources/templates/policy_definitions/Miscellaneous/PostQuantumKeyAgreementEnabled.yaml).
- Chrome on Android: the 2024 [Intent to Ship left the strategy open](https://groups.google.com/a/chromium.org/g/blink-dev/c/6xfaov3Z4yo).
