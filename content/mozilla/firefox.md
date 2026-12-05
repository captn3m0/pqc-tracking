---
title: Firefox
description: Hybrid X25519MLKEM768 key agreement by Firefox version on desktop and Android, HTTP/3 and WebRTC, the policies and preferences that control it.
vendor: Mozilla
website: https://www.firefox.com/
---

[Firefox](https://www.firefox.com/) is Mozilla's web browser, which makes TLS, HTTP/3 and WebRTC connections.

Hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) (Mozilla writes `mlkem768x25519`) is the default for TLS on desktop from Firefox 132.[^1][^2] HTTP/3 follows in Firefox 135 or 136 depending on the source, Firefox for Android 145 lists TLS 1.3 and HTTP/3, and Firefox 146 sends an ML-KEM key share in the WebRTC DTLS 1.3 handshake.[^3][^4][^5][^6] ML-KEM-1024 can be enabled with a separate policy from Firefox 154 and is not offered by default.[^8] The `PostQuantumKeyAgreementEnabled` policy switches the hybrid group off, and no documented setting removes classical groups or refuses servers that select one.[^7] No post-quantum authentication is documented, and no Mozilla position on Merkle Tree Certificates was found (checked 2026-12-05).

{: .guidance }
> For ML-KEM-1024, set the policy `CNSA2KeyAgreementEnabled` to `true`.[^8]

## Cryptographic operations

Firefox is a [TLS 1.3](/protocols/tls-1.3/) and HTTP/3 client using [NSS](/software/nss/).

- TLS: "Firefox offers hybrid X25519 + ML-KEM-768 key agreement by default, so most deployments do not need this policy."[^7] Firefox 132 notes (2024-10-29): "Added support for a post-quantum key exchange mechanism for TLS 1.3 (mlkem768x25519)".[^2] Bug 1919097: "set security.tls.enable_kyber to true by default on desktop", fixed in 132.[^1]
- Fallback: bug 2008015 (closed duplicate) reports that after repeated failed connections Firefox sends a ClientHello without the X25519MLKEM768 key share; a developer called it "the expected behavior while we work out any compatibility issues" and opened bug 2008597, "Remove mechanism for retrying failed connections without ML-KEM".[^9][^10] Bug 2008597 is resolved with firefox151 flagged "fixed" but its history includes a revert, so the final state in a release is unconfirmed (checked 2026-12-05).[^10]
- HTTP/3: 135.0 notes (2025-02-04): "Added support for a post-quantum key exchange mechanism (mlkem768x25519) for HTTP/3".[^3] Bug 1941041 targets milestone 136 (firefox136 fixed) with relnote flag 135; bug 1943471 says "ML-KEM is enabled by default in h3 in Firefox 135+ (Bug 1941041). You can enable it in 134 by setting network.http.http3.enable_kyber to true." Sources disagree between 135 and 136.[^4][^11]
- Android 145.0 notes (2025-11-11): "Added support for ML-KEM (mlkem768x25519) in TLS 1.3 and HTTP/3"; default status not stated. The Firefox 132 bug concerned desktop only.[^5][^1]
- WebRTC: 146.0 notes (2025-12-09): "Firefox now supports ML-KEM for WebRTC, by sending a post-quantum (PQ) key share during the DTLS 1.3 handshake."[^6] Preference: `media.webrtc.enable_pq_hybrid_kex`.[^7]
- Certificates: no post-quantum signature or certificate support documented in the release notes and policy pages checked (checked 2026-12-05). A search of Mozilla's standards-positions repository for "merkle" returned no issue on 2026-12-05.[^12] It does have a position request for X25519Kyber768 key encapsulation for TLS (issue 874).[^13] See [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/) and [Chrome Root Program](https://blog.google/security/keeping-https-connections-safe-in-chrome/).

## Versions

| Change | Version | Date | Source |
|---|---|---|---|
| mlkem768x25519 for TLS 1.3, default on desktop | 132 | 2024-10-29 |[^1][^2] |
| mlkem768x25519 for HTTP/3 | 135 or 136 | 2025-02-04 (135.0 notes) |[^3][^4][^11] |
| ML-KEM in TLS 1.3 and HTTP/3 on Android | 145 | 2025-11-11 |[^5] |
| ML-KEM for WebRTC DTLS 1.3 | 146 | 2025-12-09 |[^6] |
| `PostQuantumKeyAgreementEnabled` policy | 127 (ESR 128, Enterprise 149) | n/a |[^7] |
| `CNSA2KeyAgreementEnabled` policy, ML-KEM-1024 | 154 (not ESR) | n/a |[^8] |

## Configuration

- Enabling: nothing needed on desktop. Preferences: `security.tls.enable_kyber` (TLS), `network.http.http3.enable_kyber` (HTTP/3, from Firefox 128), `media.webrtc.enable_pq_hybrid_kex` (WebRTC).[^7]
- ML-KEM-1024, "the algorithm required by version 2.0 of the Commercial National Security Algorithm Suite (CNSA)": "not offered by default", the group identifier is not named, and the policy locks `security.tls.enable_mlkem1024`.[^8] See [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).

```
{
  "policies": {
    "CNSA2KeyAgreementEnabled": true
  }
}
```

- Disabling classical: no documented setting makes Firefox offer only post-quantum groups or refuse a classical server (checked 2026-12-05).[^7][^8] The existing control turns hybrid off: "Only set this policy to false as a temporary workaround if there are cases of failure, such as a middlebox, proxy, or legacy server that cannot handle the ClientHello."[^7] False disables post-quantum key agreement for TLS, HTTP/3 and WebRTC, locks the preferences, and is independent of `CNSA2KeyAgreementEnabled`.[^7]

```
{
  "policies": {
    "PostQuantumKeyAgreementEnabled": false
  }
}
```

## Vendor commitments

- None found (checked 2026-12-05); the cited Mozilla pages describe shipped behavior, not targets.

## Open work

- Retry-without-ML-KEM mechanism: bug 2008597, resolved with a fix flagged for Firefox 151 and a recorded revert.[^10]

## References

[^1]: Mozilla Bugzilla, bug 1919097. https://bugzilla.mozilla.org/show_bug.cgi?id=1919097 (accessed 2026-12-05)
[^2]: Mozilla, "Firefox 132.0 release notes", 2024-10-29. https://www.mozilla.org/en-US/firefox/132.0/releasenotes/ (accessed 2026-12-05)
[^3]: Mozilla, "Firefox 135.0 release notes", 2025-02-04. https://www.mozilla.org/en-US/firefox/135.0/releasenotes/ (accessed 2026-12-05)
[^4]: Mozilla Bugzilla, bug 1941041, "Enable mlkem768x25519 in h3 in release". https://bugzilla.mozilla.org/show_bug.cgi?id=1941041 (accessed 2026-12-05)
[^5]: Mozilla, "Firefox for Android 145.0 release notes", 2025-11-11. https://www.mozilla.org/en-US/firefox/android/145.0/releasenotes/ (accessed 2026-12-05)
[^6]: Mozilla, "Firefox 146.0 release notes", 2025-12-09. https://www.mozilla.org/en-US/firefox/146.0/releasenotes/ (accessed 2026-12-05)
[^7]: Firefox administrator reference, "PostQuantumKeyAgreementEnabled", last updated 2026-12-04. https://firefox-admin-docs.mozilla.org/reference/policies/postquantumkeyagreementenabled/ (accessed 2026-12-05)
[^8]: Firefox administrator reference, "CNSA2KeyAgreementEnabled", last updated 2026-12-04. https://firefox-admin-docs.mozilla.org/reference/policies/cnsa2keyagreementenabled/ (accessed 2026-12-05)
[^9]: Mozilla Bugzilla, bug 2008015, "X25519MLKEM768 'removed' by alert injection". https://bugzilla.mozilla.org/show_bug.cgi?id=2008015 (accessed 2026-12-05)
[^10]: Mozilla Bugzilla, bug 2008597, "Remove mechanism for retrying failed connections without ML-KEM". https://bugzilla.mozilla.org/show_bug.cgi?id=2008597 (accessed 2026-12-05)
[^11]: Mozilla Bugzilla, bug 1943471. https://bugzilla.mozilla.org/show_bug.cgi?id=1943471 (accessed 2026-12-05)
[^12]: GitHub search of mozilla/standards-positions for "merkle", 0 results. https://api.github.com/search/issues?q=repo:mozilla/standards-positions+merkle (accessed 2026-12-05)
[^13]: mozilla/standards-positions, issue 874, "X25519Kyber768 key encapsulation for TLS". https://github.com/mozilla/standards-positions/issues/874 (accessed 2026-12-05; title and number returned by the GitHub search API; the issue body was not read)
