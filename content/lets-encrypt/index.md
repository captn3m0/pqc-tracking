---
title: Let's Encrypt
description: Let's Encrypt root and intermediate key algorithms and its plan to issue Merkle Tree Certificates.
vendor: Internet Security Research Group
website: https://letsencrypt.org/
---

[Let's Encrypt](https://letsencrypt.org/) is a free certificate authority that issues TLS certificates to websites through the ACME protocol.

All its keys are classical. ISRG Root X1 and Root YR use [RSA](/algorithms/rsa/) 4096, ISRG Root X2 and Root YE use ECDSA P-384, and intermediates use ECDSA P-384 (YE1, YE2, YE3) or RSA 2048 (YR1, YR2, YR3).[^1] Merkle Tree Certificates using [ML-DSA](/algorithms/ml-dsa/) are planned, and no ML-DSA X.509 certificate is announced as available, though Let's Encrypt is "tracking" ML-DSA in X.509 and TLS.[^2][^3] The documentation does not state the ACME server's TLS groups, and the proof below records them (checked 2026-12-05). Of ten standalone ACME clients checked, one has an ML-DSA key type in a release (lego), ten support profiles and none support Merkle Tree Certificates; see ACME clients.

{: .target }
> 2026-12-03: Let's Encrypt is "aiming to make MTCs generally available in early February 2027", with no committed timeline.[^2]

## Mitigation

From the 2026-06-03 post: "If you operate servers, please ensure they support hybrid post-quantum key exchange (X25519MLKEM768)."[^3] See [X25519MLKEM768](/algorithms/x25519mlkem768/).

For ACME client authors, from the 2026-12-03 post: "add support for profiles, ensure ML-DSA is a supported algorithm, and add support for acquiring landmark relative certificates."[^2]

## ACME clients

Let's Encrypt asks ACME client authors for three things: profiles, ML-DSA keys and landmark relative certificates.[^2] This table records each of ten standalone clients (web servers excluded) as checked on 2026-12-05; issue trackers were searched for "ML-DSA", "post-quantum", "PQC", "Merkle Tree" and "MTC".

| Client | Latest release | ML-DSA keys | ACME profiles | Merkle Tree Certificates |
|---|---|---|---|---|
| [Certbot](https://certbot.eff.org/) | 5.10.0, 2026-11-10[^4] | {red}requested: RSA or ECDSA only[^5]; #10706 open since 2026-06-21[^6]; PR #10707 closed unmerged 2026-06-23[^7] | {green}available since 4.0.0[^4] | {red}requested in #10706, open[^6] |
| [acme.sh](https://acme.sh/) | 3.1.7, 2026-11-19[^8] | {red}classical: RSA, ECDSA P-256/384/521[^9]; no issue found (checked 2026-12-05) | {green}available since 3.1.2[^10] | {red}no issue found (checked 2026-12-05) |
| [dehydrated](https://dehydrated.io/) | v0.7.2, 2025-05-17[^11] | {red}classical: RSA, ECDSA P-256/384/521[^12]; no issue found (checked 2026-12-05) | {green}available since 0.7.2[^11] | {red}no issue found (checked 2026-12-05) |
| [lego](https://go-acme.github.io/lego/) | v5.9.0, 2026-12-04[^13] | {green}available since v5.7.0: `MLDSA44`, `MLDSA65`, `MLDSA87`, only when built with Go 1.27[^14][^15] | {green}available since v4.22.0[^14] | {red}no issue found (checked 2026-12-05) |
| [cert-manager](https://cert-manager.io/) | v1.21.3, 2026-10-23[^16] | {orange}in progress: merged to master in #9469 on 2026-10-27 behind an alpha feature gate, not in a stable release[^17] | {green}available since v1.18.0[^18] | {red}requested in #9675, open since 2026-12-03[^19] |
| [simple-acme](https://simple-acme.com/) | v2.4.1, 2026-10-06[^20] | {red}requested in #853, open since 2026-12-03[^21] | {green}available since v2.3.3[^22] | {red}requested in #853, open since 2026-12-03[^21] |
| [Posh-ACME](https://poshac.me/) | v4.36.0, 2026-12-04[^23] | {orange}planned: maintainer says "plan to add support" for ML-DSA on 2026-12-05; today RSA or ECDSA[^24][^25] | {green}experimental in 4.28.0[^26] | {red}no issue found (checked 2026-12-05) |
| [Certify The Web](https://certifytheweb.com/) | 7.5.0 (tag), 2026-11-30[^27] | {red}classical: RS256, ECDSA P-256/384/521[^28]; no issue found (checked 2026-12-05) | {green}available; first version not checked[^29] | {red}no issue found (checked 2026-12-05) |
| [uacme](https://github.com/ndilieto/uacme) | v1.8.1, 2026-04-05[^30] | {red}classical: RSA 2048 to 8192, ECDSA P-256/384[^31]; no issue found (checked 2026-12-05) | {green}available since v1.8.0[^30] | {red}no issue found (checked 2026-12-05) |
| [getssl](https://github.com/srvrco/getssl) | v2.52, 2026-07-14[^32] | {red}classical: RSA, ECDSA P-256/384/521[^33]; no issue found (checked 2026-12-05) | {green}available; changelog entry 2025-07-02, version not checked[^33] | {red}no issue found (checked 2026-12-05) |

## Proofs

```proof
letsencrypt-acme-https
```

## References

[^1]: Let's Encrypt, "Chains of Trust", last updated 2026-11-11. https://letsencrypt.org/certificates/ (accessed 2026-12-05)
[^2]: Let's Encrypt, "Cryptographic Algorithm Plans and Recommendations", 2026-12-03. https://letsencrypt.org/2026/12/03/crypto-algorithms.html (accessed 2026-12-05)
[^3]: Let's Encrypt, "A Post-Quantum Future for Let's Encrypt", 2026-06-03. https://letsencrypt.org/2026/06/03/pq-certs.html (accessed 2026-12-05)
[^4]: Certbot, "Changelog", 5.10.0 dated 2026-11-10 (profiles under 4.0.0, 2025-04-07). https://github.com/certbot/certbot/blob/v5.10.0/certbot/CHANGELOG.md (accessed 2026-12-05)
[^5]: Certbot, "--key-type choices rsa, ecdsa", source at v5.10.0. https://github.com/certbot/certbot/blob/v5.10.0/certbot/src/certbot/_internal/cli/__init__.py#L320 (accessed 2026-12-05)
[^6]: Certbot, "Post-Quantum Cryptography: Track Let's Encrypt MTC support + ML-DSA certificate requests", issue #10706, 2026-06-21. https://github.com/certbot/certbot/issues/10706 (accessed 2026-12-05)
[^7]: Certbot, "Feature/pqc mldsa key type 10706", pull request #10707, closed 2026-06-23. https://github.com/certbot/certbot/pull/10707 (accessed 2026-12-05)
[^8]: acme.sh, "3.1.7", 2026-11-19. https://github.com/acmesh-official/acme.sh/releases/tag/3.1.7 (accessed 2026-12-05)
[^9]: acme.sh, "Usage text for --keylength", source at 3.1.7. https://github.com/acmesh-official/acme.sh/blob/3.1.7/acme.sh#L8895 (accessed 2026-12-05)
[^10]: acme.sh, "--certificate-profile option", source at 3.1.2 (absent in 3.1.1), released 2025-11-29. https://github.com/acmesh-official/acme.sh/blob/3.1.2/acme.sh#L7095 (accessed 2026-12-05)
[^11]: dehydrated, "Change Log", 0.7.2 dated 2025-05-18 (release tagged 2025-05-17). https://github.com/dehydrated-io/dehydrated/blob/v0.7.2/CHANGELOG (accessed 2026-12-05)
[^12]: dehydrated, "KEY_ALGO accepts rsa, prime256v1, secp384r1, secp521r1", source at v0.7.2. https://github.com/dehydrated-io/dehydrated/blob/v0.7.2/dehydrated#L335 (accessed 2026-12-05)
[^13]: lego, "v5.9.0", 2026-12-04. https://github.com/go-acme/lego/releases/tag/v5.9.0 (accessed 2026-12-05)
[^14]: lego, "Changelog", v5.7.0 "support ML-DSA", v4.22.0 "Add support for Profiles Extension". https://github.com/go-acme/lego/blob/v5.9.0/CHANGELOG.md (accessed 2026-12-05)
[^15]: lego, "Key types including MLDSA44, MLDSA65, MLDSA87", source with `go:build go1.27` at v5.9.0. https://github.com/go-acme/lego/blob/v5.9.0/certcrypto/keytypes_go127.go (accessed 2026-12-05)
[^16]: cert-manager, "v1.21.3", 2026-10-23. https://github.com/cert-manager/cert-manager/releases/tag/v1.21.3 (accessed 2026-12-05)
[^17]: cert-manager, "Add ML-DSA private key support", pull request #9469, merged 2026-10-27; issue #9675 describes it as alpha (`MLDSAPrivateKeys`) for v1.22, whose first pre-release is v1.22.0-alpha.0. https://github.com/cert-manager/cert-manager/pull/9469 (accessed 2026-12-05)
[^18]: cert-manager, "Profile field of the ACME issuer", source at v1.18.0. https://github.com/cert-manager/cert-manager/blob/v1.18.0/pkg/apis/acme/v1/types_issuer.go#L121 (accessed 2026-12-05)
[^19]: cert-manager, "Track Merkle Tree Certificates (MTC) for post-quantum ACME issuance", issue #9675, 2026-12-03. https://github.com/cert-manager/cert-manager/issues/9675 (accessed 2026-12-05)
[^20]: simple-acme, "v2.4.1", 2026-10-06. https://github.com/simple-acme/simple-acme/releases/tag/v2.4.1 (accessed 2026-12-05)
[^21]: simple-acme, "Support Merkle Tree Certificates", issue #853, 2026-12-03, quoting the Let's Encrypt request for profiles, ML-DSA and landmark relative certificates. https://github.com/simple-acme/simple-acme/issues/853 (accessed 2026-12-05)
[^22]: simple-acme, "v2.3.3", 2025-07-02, "Support Certificate Profile Selection". https://github.com/simple-acme/simple-acme/releases/tag/v2.3.3 (accessed 2026-12-05)
[^23]: Posh-ACME, "v4.36.0", 2026-12-04. https://github.com/rmbolger/Posh-ACME/releases/tag/v4.36.0 (accessed 2026-12-05)
[^24]: Posh-ACME, "Changing Key Types and Sizes": ec-256, ec-384, ec-521 and RSA 2048, 3072, 4096, at v4.36.0. https://github.com/rmbolger/Posh-ACME/blob/v4.36.0/docs/Guides/Changing-Key-Types-and-Sizes.md (accessed 2026-12-05)
[^25]: Posh-ACME, "[Feature Request] Default P-384 (secp384r1) ECDSA size", issue #722, maintainer comment 2026-12-05. https://github.com/rmbolger/Posh-ACME/issues/722#issuecomment-7433969068 (accessed 2026-12-05)
[^26]: Posh-ACME, "Changelog", 4.28.0 dated 2025-02-08, "Experimental support for the new ACME Profiles". https://github.com/rmbolger/Posh-ACME/blob/v4.36.0/CHANGELOG.md (accessed 2026-12-05)
[^27]: Certify The Web, "Tag 7.5.0", commit dated 2026-11-30; no GitHub release published. https://github.com/webprofusion/certify/tree/7.5.0 (accessed 2026-12-05)
[^28]: Certify The Web, "SupportedCSRKeyAlgs", source at 7.5.0. https://github.com/webprofusion/certify/blob/7.5.0/src/Certify.Models/Util/SupportedCSRKeyAlgs.cs (accessed 2026-12-05)
[^29]: Certify The Web, "AcmeProfile request setting", source at 7.5.0. https://github.com/webprofusion/certify/blob/7.5.0/src/Certify.Models/Config/CertRequestConfig.cs#L322 (accessed 2026-12-05)
[^30]: uacme, "ChangeLog", 1.8.1 dated 2026-04-05, 1.8.0 "Add support for certificate profiles". https://github.com/ndilieto/uacme/blob/v1.8.1/ChangeLog (accessed 2026-12-05)
[^31]: uacme, "uacme manual page, --type and --bits", at v1.8.1. https://github.com/ndilieto/uacme/blob/v1.8.1/uacme.1.txt (accessed 2026-12-05)
[^32]: getssl, "v2.52", 2026-07-14. https://github.com/srvrco/getssl/releases/tag/v2.52 (accessed 2026-12-05)
[^33]: getssl, "getssl script: PRIVATE_KEY_ALG and PROFILE, changelog 2025-07-02 and 2026-06-17", source at v2.52. https://github.com/srvrco/getssl/blob/v2.52/getssl (accessed 2026-12-05)
