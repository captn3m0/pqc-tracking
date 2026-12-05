---
title: Firefox
description: Hybrid X25519MLKEM768 key agreement by Firefox version on desktop and Android, HTTP/3 and WebRTC, the policies and preferences that control it.
vendor: Mozilla
website: https://www.firefox.com/
---

[Firefox](https://www.firefox.com/) is Mozilla's web browser, which makes TLS, HTTP/3 and WebRTC connections.

Hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) (Mozilla writes `mlkem768x25519`) is the default for TLS on desktop from [Firefox 132](https://www.mozilla.org/en-US/firefox/132.0/releasenotes/). HTTP/3 follows in Firefox 135 or 136 depending on the source ([bug 1941041](https://bugzilla.mozilla.org/show_bug.cgi?id=1941041)), Firefox for Android 145 lists TLS 1.3 and HTTP/3, and Firefox 146 sends an ML-KEM key [share in the WebRTC DTLS 1.3 handshake](https://www.mozilla.org/en-US/firefox/146.0/releasenotes/). ML-KEM-1024 can be enabled with a separate policy from Firefox [154 and is not offered by default](https://firefox-admin-docs.mozilla.org/reference/policies/cnsa2keyagreementenabled/). The `PostQuantumKeyAgreementEnabled` policy switches the hybrid group off, and no documented setting removes classical [groups or refuses servers that select one](https://firefox-admin-docs.mozilla.org/reference/policies/postquantumkeyagreementenabled/). No post-quantum authentication is documented, and no Mozilla position on Merkle Tree Certificates was found.

{: .guidance }
> For ML-KEM-1024, set the policy `CNSA2KeyAgreementEnabled` to `true`.

## Cryptographic operations

Firefox is a [TLS 1.3](/protocols/tls-1.3/) and HTTP/3 client using [NSS](/software/nss/).

- TLS: ["Firefox offers hybrid X25519 + ML-KEM-768 key agreement by default, so most deployments do not need this policy."](https://firefox-admin-docs.mozilla.org/reference/policies/postquantumkeyagreementenabled/) Firefox 132 notes (2024-10-29): ["Added support for a post-quantum key exchange mechanism for TLS 1.3 (mlkem768x25519)"](https://www.mozilla.org/en-US/firefox/132.0/releasenotes/). [Bug 1919097](https://bugzilla.mozilla.org/show_bug.cgi?id=1919097): "set security.tls.enable_kyber to true by default on desktop", fixed in 132.
- Fallback: [bug 2008015](https://bugzilla.mozilla.org/show_bug.cgi?id=2008015) (closed duplicate) reports that after repeated failed connections Firefox sends a ClientHello without the X25519MLKEM768 key share; a developer called it "the expected behavior while we work out any compatibility issues" and opened [bug 2008597](https://bugzilla.mozilla.org/show_bug.cgi?id=2008597), "Remove mechanism for retrying failed connections without ML-KEM". Bug 2008597 is resolved with firefox151 flagged "fixed" but its history includes a revert, so the final state in a release is unconfirmed.
- HTTP/3: 135.0 notes (2025-02-04): ["Added support for a post-quantum key exchange mechanism (mlkem768x25519) for HTTP/3"](https://www.mozilla.org/en-US/firefox/135.0/releasenotes/). [Bug 1941041](https://bugzilla.mozilla.org/show_bug.cgi?id=1941041) targets milestone 136 (firefox136 fixed) with relnote flag 135; [bug 1943471](https://bugzilla.mozilla.org/show_bug.cgi?id=1943471) says "ML-KEM is enabled by default in h3 in Firefox 135+ (Bug 1941041). You can enable it in 134 by setting network.http.http3.enable_kyber to true." Sources disagree between 135 and 136.
- [Android 145.0 notes](https://www.mozilla.org/en-US/firefox/android/145.0/releasenotes/) (2025-11-11): "Added support for ML-KEM (mlkem768x25519) in TLS 1.3 and HTTP/3"; default status not stated. The Firefox 132 bug concerned desktop only.
- WebRTC: 146.0 notes (2025-12-09): ["Firefox now supports ML-KEM for WebRTC, by sending a post-quantum (PQ) key share during the DTLS 1.3 handshake."](https://www.mozilla.org/en-US/firefox/146.0/releasenotes/) Preference: `media.webrtc.enable_pq_hybrid_kex`.
- Certificates: no post-quantum signature or certificate support documented in the release notes and policy pages checked. A search of Mozilla's standards-positions repository for ["merkle" returned no issue on 2026-12-05](https://api.github.com/search/issues?q=repo:mozilla/standards-positions+merkle). It does have a position request for X25519Kyber768 key encapsulation for TLS ([issue 874](https://github.com/mozilla/standards-positions/issues/874)). See [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/) and [Chrome Root Program](https://blog.google/security/keeping-https-connections-safe-in-chrome/).

## Versions

| Change | Version | Date | Source |
|---|---|---|---|
| mlkem768x25519 for TLS 1.3, default on desktop | 132 | 2024-10-29 | [bug 1919097](https://bugzilla.mozilla.org/show_bug.cgi?id=1919097) |
| mlkem768x25519 for HTTP/3 | 135 or 136 | 2025-02-04 (135.0 notes) | [release notes](https://www.mozilla.org/en-US/firefox/135.0/releasenotes/) |
| ML-KEM in TLS 1.3 and HTTP/3 on Android | 145 | 2025-11-11 | [release notes](https://www.mozilla.org/en-US/firefox/android/145.0/releasenotes/) |
| ML-KEM for WebRTC DTLS 1.3 | 146 | 2025-12-09 | [release notes](https://www.mozilla.org/en-US/firefox/146.0/releasenotes/) |
| `PostQuantumKeyAgreementEnabled` policy | 127 (ESR 128, Enterprise 149) | n/a | [docs](https://firefox-admin-docs.mozilla.org/reference/policies/postquantumkeyagreementenabled/) |
| `CNSA2KeyAgreementEnabled` policy, ML-KEM-1024 | 154 (not ESR) | n/a | [docs](https://firefox-admin-docs.mozilla.org/reference/policies/cnsa2keyagreementenabled/) |

## Configuration

- Enabling: nothing needed on desktop. Preferences: `security.tls.enable_kyber` (TLS), `network.http.http3.enable_kyber` (HTTP/3, from Firefox 128), `media.webrtc.enable_pq_hybrid_kex` ([WebRTC](https://firefox-admin-docs.mozilla.org/reference/policies/postquantumkeyagreementenabled/)).
- ML-KEM-1024, "the algorithm required by version 2.0 of the Commercial National Security Algorithm Suite (CNSA)": "not offered by default", the group identifier is not named, and the [policy locks `security.tls.enable_mlkem1024`](https://firefox-admin-docs.mozilla.org/reference/policies/cnsa2keyagreementenabled/). See [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).

```
{
  "policies": {
    "CNSA2KeyAgreementEnabled": true
  }
}
```

- Disabling classical: no documented setting makes Firefox offer only post-quantum groups or refuse a classical server. The existing control turns hybrid off: "Only set this policy to false as a temporary workaround if there are cases of failure, such as a middlebox, proxy, or legacy server that cannot handle the ClientHello." False disables post-quantum key agreement for TLS, HTTP/3 and WebRTC, locks the preferences, and is independent of `CNSA2KeyAgreementEnabled`.

```
{
  "policies": {
    "PostQuantumKeyAgreementEnabled": false
  }
}
```

## Vendor commitments

- None found; the cited Mozilla pages describe shipped behavior, not targets.

## Open work

- Retry-without-ML-KEM mechanism: [bug 2008597](https://bugzilla.mozilla.org/show_bug.cgi?id=2008597), resolved with a fix flagged for Firefox 151 and a recorded revert.
