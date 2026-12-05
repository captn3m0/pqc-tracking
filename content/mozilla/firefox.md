---
title: Firefox
description: Hybrid X25519MLKEM768 key agreement by Firefox version on desktop and Android, HTTP/3 and WebRTC, the policies and preferences that control it.
vendor: Mozilla
website: https://www.firefox.com/
reviewed: 2026-12-05
---

Firefox is a TLS and HTTP/3 client. It takes its TLS implementation from [NSS](/software/nss/). Company overview: [Mozilla](/mozilla/).

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) (Mozilla writes `mlkem768x25519`) is default for TLS on desktop from Firefox 132.[^1][^2]
- HTTP/3 follows in Firefox 135 or 136, depending on the source; Firefox for Android 145 lists TLS 1.3 and HTTP/3.[^3][^4][^5]
- WebRTC: Firefox 146 sends an ML-KEM key share in the DTLS 1.3 handshake.[^6]
- The hybrid group can be switched off with the `PostQuantumKeyAgreementEnabled` policy. No documented setting removes classical groups or refuses servers that select one (checked 2026-12-05).[^7]
- ML-KEM-1024 can be enabled with a separate policy, from Firefox 154; it is not offered by default.[^8]
- No post-quantum authentication in Firefox is documented, and no Mozilla position on Merkle Tree Certificates was found (checked 2026-12-05).

## Cryptographic operations

### TLS key agreement

Firefox is the client in [TLS 1.3](/protocols/tls-1.3/). The enterprise reference says "Firefox offers hybrid X25519 + ML-KEM-768 key agreement by default, so most deployments do not need this policy."[^7] The Firefox 132 release notes, dated 2024-10-29, say "Added support for a post-quantum key exchange mechanism for TLS 1.3 (mlkem768x25519)".[^2] Bug 1919097 records the patch "set security.tls.enable_kyber to true by default on desktop", fixed in 132.[^1]

Firefox keeps a fallback. Bug 2008015, closed as a duplicate, reports that after repeated failed connections Firefox sends a ClientHello without the X25519MLKEM768 key share; a Mozilla developer called this "the expected behavior while we work out any compatibility issues" and opened bug 2008597, "Remove mechanism for retrying failed connections without ML-KEM".[^9][^10] Bug 2008597 is marked resolved with a firefox151 tracking flag of "fixed"; its history also contains a revert for an xpcshell test failure, so I did not confirm the final state in a release (checked 2026-12-05).[^10]

### HTTP/3

For HTTP/3 over QUIC, the 135.0 release notes (2025-02-04) say "Added support for a post-quantum key exchange mechanism (mlkem768x25519) for HTTP/3".[^3] Bug 1941041, "Enable mlkem768x25519 in h3 in release", has a target milestone of 136 and status firefox136 fixed, while its relnote flag says 135 and a comment in bug 1943471 says "ML-KEM is enabled by default in h3 in Firefox 135+ (Bug 1941041). You can enable it in 134 by setting network.http.http3.enable_kyber to true." The sources disagree between 135 and 136.[^4][^11]

### Firefox for Android

The Firefox for Android 145.0 release notes (2025-11-11) say "Added support for ML-KEM (mlkem768x25519) in TLS 1.3 and HTTP/3".[^5] They do not say whether it is on by default. The Firefox 132 bug concerned desktop only: "enable_kyber to true by default on desktop".[^1]

### WebRTC

The Firefox 146 release notes (2025-12-09) say "Firefox now supports ML-KEM for WebRTC, by sending a post-quantum (PQ) key share during the DTLS 1.3 handshake."[^6] The preference that controls it is `media.webrtc.enable_pq_hybrid_kex`.[^7]

### Certificates

Firefox verifies server certificates. No post-quantum signature or certificate support is documented in the release notes and policy pages checked (checked 2026-12-05). Mozilla's standards-positions repository returned no issue matching "merkle" in a search on 2026-12-05.[^12] Mozilla's GitHub standards-positions repository does have a position request for X25519Kyber768 key encapsulation for TLS (issue 874).[^13] See [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/) and [Chrome Root Program](/guidance/chrome-root-program/) for Chrome's plans.

## Versions

| Change | Version | Date | Source |
|---|---|---|---|
| mlkem768x25519 for TLS 1.3, default on desktop | 132 | 2024-10-29 |[^1][^2] |
| mlkem768x25519 for HTTP/3 | 135 or 136 | 2025-02-04 (135.0 notes) |[^3][^4][^11] |
| ML-KEM in TLS 1.3 and HTTP/3 on Android | 145 | 2025-11-11 |[^5] |
| ML-KEM for WebRTC DTLS 1.3 | 146 | 2025-12-09 |[^6] |
| `PostQuantumKeyAgreementEnabled` policy | 127 (ESR 128, Enterprise 149) | n/a |[^7] |
| `CNSA2KeyAgreementEnabled` policy, ML-KEM-1024 | 154 (not ESR) | n/a |[^8] |

Firefox is software without a single package URL; distribution packages are outside this page.

## Configuration

### Enabling PQC

Nothing is needed on desktop. Preferences named by the policy page: `security.tls.enable_kyber` (TLS), `network.http.http3.enable_kyber` (HTTP/3, from Firefox 128) and `media.webrtc.enable_pq_hybrid_kex` (WebRTC).[^7]

For ML-KEM-1024, which Mozilla describes as "the algorithm required by version 2.0 of the Commercial National Security Algorithm Suite (CNSA)", set the policy below. The page does not name the TLS group identifier. It is "not offered by default". It locks the preference `security.tls.enable_mlkem1024`.[^8] See [CNSA 2.0](/guidance/cnsa-2.0/).

```
{
  "policies": {
    "CNSA2KeyAgreementEnabled": true
  }
}
```

### Disabling classical algorithms

No documented setting makes Firefox offer only post-quantum groups or refuse a server that selects a classical group (checked 2026-12-05).[^7][^8] The control that exists turns the hybrid group off, as a workaround: "Only set this policy to false as a temporary workaround if there are cases of failure, such as a middlebox, proxy, or legacy server that cannot handle the ClientHello."[^7]

```
{
  "policies": {
    "PostQuantumKeyAgreementEnabled": false
  }
}
```

Setting it to false disables post-quantum key agreement for TLS, HTTP/3 and WebRTC and locks the preferences. The policy is independent of `CNSA2KeyAgreementEnabled`.[^7]

## Vendor commitments

None found (checked 2026-12-05). The Mozilla pages cited here describe shipped behavior, not targets.

## Open work

- The retry-without-ML-KEM mechanism: bug 2008597, resolved with a fix flagged for Firefox 151 and a recorded revert.[^10]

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
