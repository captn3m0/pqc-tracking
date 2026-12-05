---
title: Mozilla
description: Post-quantum key agreement in Firefox and where Mozilla's crypto library NSS fits.
vendor: Mozilla
website: https://www.mozilla.org/
reviewed: 2026-12-05
---

## Summary

- Key agreement: Firefox offers hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) by default on desktop since Firefox 132; HTTP/3 and Android follow in later versions. See [Firefox](/mozilla/firefox/).[^1][^2]
- Authentication: no post-quantum certificate or signature support is documented for Firefox (checked 2026-12-05).
- A separate policy enables ML-KEM-1024 key agreement for CNSA 2.0 use; it is not offered by default.[^3]
- No dated Mozilla commitment on post-quantum migration or Merkle Tree Certificates was found (checked 2026-12-05).

## Cryptographic operations

- Firefox is a TLS client and WebRTC peer; the groups it offers depend on the NSS version; see [NSS](/software/nss/) and [Firefox](/mozilla/firefox/).
- Other Mozilla products, including Thunderbird, were not checked (checked 2026-12-05).

## Vendor commitments

- Nothing found in the enterprise documentation, release notes and Bugzilla bugs cited on the Firefox page (checked 2026-12-05). The Chrome team's 2026-12-03 post says "Most other major browsers have also announced support for MTCs" without naming them.[^4]

## Proofs

```proof
mozilla-https
```

## References

[^1]: Firefox administrator reference, "PostQuantumKeyAgreementEnabled", last updated 2026-12-04. https://firefox-admin-docs.mozilla.org/reference/policies/postquantumkeyagreementenabled/ (accessed 2026-12-05)
[^2]: Mozilla Bugzilla, bug 1919097, "Let mlkem768x25519 support for desktop TLS connections ride the trains". https://bugzilla.mozilla.org/show_bug.cgi?id=1919097 (accessed 2026-12-05)
[^3]: Firefox administrator reference, "CNSA2KeyAgreementEnabled", last updated 2026-12-04. https://firefox-admin-docs.mozilla.org/reference/policies/cnsa2keyagreementenabled/ (accessed 2026-12-05)
[^4]: Google Chrome Security Team, "Keeping HTTPS Connections Safe in Chrome", 2026-12-03. https://blog.google/security/keeping-https-connections-safe-in-chrome/ (accessed 2026-12-05)
