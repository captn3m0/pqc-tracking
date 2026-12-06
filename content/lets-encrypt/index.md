---
title: Let's Encrypt
icon: letsencrypt
description: Let's Encrypt root and intermediate key algorithms and its plan to issue Merkle Tree Certificates.
vendor: Internet Security Research Group
website: https://letsencrypt.org/
alternate_urls: /letsencrypt, /le, /acme
---

[Let's Encrypt](https://letsencrypt.org/) is a free certificate authority that issues TLS certificates to websites through the ACME protocol.

All its keys are classical. ISRG Root X1 and Root YR use [RSA](/rsa/) 4096, ISRG Root X2 and Root YE use ECDSA P-384, and intermediates use ECDSA P-384 (YE1, YE2, YE3) or RSA 2048 (YR1, YR2, YR3), per its [Chains of Trust](https://letsencrypt.org/certificates/) page. Merkle Tree Certificates using [ML-DSA](/ml-dsa/) are planned, and no ML-DSA X.509 certificate is announced as available, though Let's Encrypt is "tracking" ML-DSA in [X.509 and TLS](https://letsencrypt.org/2026/12/03/crypto-algorithms.html). The documentation does not state the ACME server's TLS groups, and the proof below records them. Of ten standalone ACME clients checked, one has an ML-DSA key type in a release (lego), ten support profiles and none support Merkle Tree Certificates; see ACME clients.

{: .target }
> [2026-12-03](https://letsencrypt.org/2026/12/03/crypto-algorithms.html): Let's Encrypt is "aiming to make MTCs generally available in early February 2027", with no committed timeline.

## Mitigation

From the [2026-06-03 post](https://letsencrypt.org/2026/06/03/pq-certs.html): "If you operate servers, please ensure they support hybrid post-quantum key exchange (X25519MLKEM768)." See [X25519MLKEM768](/x25519mlkem768/).

For ACME client authors, from the [2026-12-03 post](https://letsencrypt.org/2026/12/03/crypto-algorithms.html): "add support for profiles, ensure ML-DSA is a supported algorithm, and add support for acquiring landmark relative certificates."

## ACME clients

Let's Encrypt asks ACME client authors for three things: [profiles, ML-DSA keys and landmark relative certificates](https://letsencrypt.org/2026/12/03/crypto-algorithms.html). This table records each of ten standalone clients (web servers excluded); issue trackers were searched for "ML-DSA", "post-quantum", "PQC", "Merkle Tree" and "MTC".

| Client | ML-DSA keys | ACME profiles | Merkle Tree Certificates |
|---|---|---|---|
| [Certbot](https://certbot.eff.org/) | {red}requested: [RSA or ECDSA only](https://github.com/certbot/certbot/blob/v5.10.0/certbot/src/certbot/_internal/cli/__init__.py#L320); [#10706](https://github.com/certbot/certbot/issues/10706) open since 2026-06-21; [#10707](https://github.com/certbot/certbot/pull/10707) closed unmerged 2026-06-23 | {green}available since [4.0.0](https://github.com/certbot/certbot/blob/v5.10.0/certbot/CHANGELOG.md) | {red}requested in [#10706](https://github.com/certbot/certbot/issues/10706), open |
| [acme.sh](https://acme.sh/) | {red}classical: [RSA, ECDSA P-256/384/521](https://github.com/acmesh-official/acme.sh/blob/3.1.7/acme.sh#L8895); no issue found | {green}available since [3.1.2](https://github.com/acmesh-official/acme.sh/blob/3.1.2/acme.sh#L7095) | {red}no issue found |
| [dehydrated](https://dehydrated.io/) | {red}classical: [RSA, ECDSA P-256/384/521](https://github.com/dehydrated-io/dehydrated/blob/v0.7.2/dehydrated#L335); no issue found | {green}available since 0.7.2 | {red}no issue found |
| [lego](https://go-acme.github.io/lego/) | {green}available since [v5.7.0](https://github.com/go-acme/lego/blob/v5.9.0/CHANGELOG.md): [`MLDSA44`, `MLDSA65`, `MLDSA87`](https://github.com/go-acme/lego/blob/v5.9.0/certcrypto/keytypes_go127.go), only when built with Go 1.27 | {green}available since [v4.22.0](https://github.com/go-acme/lego/blob/v5.9.0/CHANGELOG.md) | {red}no issue found |
| [cert-manager](https://cert-manager.io/) | {orange}in progress: merged to master in [#9469](https://github.com/cert-manager/cert-manager/pull/9469) on 2026-10-27 behind an alpha feature gate, not in a stable release | {green}available since [v1.18.0](https://github.com/cert-manager/cert-manager/blob/v1.18.0/pkg/apis/acme/v1/types_issuer.go#L121) | {red}requested in [#9675](https://github.com/cert-manager/cert-manager/issues/9675), open since 2026-12-03 |
| [simple-acme](https://simple-acme.com/) | {red}requested in [#853](https://github.com/simple-acme/simple-acme/issues/853), open since 2026-12-03 | {green}available since [v2.3.3](https://github.com/simple-acme/simple-acme/releases/tag/v2.3.3) | {red}requested in [#853](https://github.com/simple-acme/simple-acme/issues/853), open since 2026-12-03 |
| [Posh-ACME](https://poshac.me/) | {orange}planned: maintainer says ["plan to add support"](https://github.com/rmbolger/Posh-ACME/issues/722#issuecomment-7433969068) for ML-DSA on 2026-12-05; today [RSA or ECDSA](https://github.com/rmbolger/Posh-ACME/blob/v4.36.0/docs/Guides/Changing-Key-Types-and-Sizes.md) | {green}experimental in [4.28.0](https://github.com/rmbolger/Posh-ACME/blob/v4.36.0/CHANGELOG.md) | {red}no issue found |
| [Certify The Web](https://certifytheweb.com/) | {red}classical: [RS256, ECDSA P-256/384/521](https://github.com/webprofusion/certify/blob/7.5.0/src/Certify.Models/Util/SupportedCSRKeyAlgs.cs); no issue found | {green}[available](https://github.com/webprofusion/certify/blob/7.5.0/src/Certify.Models/Config/CertRequestConfig.cs#L322); first version not checked | {red}no issue found |
| [uacme](https://github.com/ndilieto/uacme) | {red}classical: [RSA 2048 to 8192, ECDSA P-256/384](https://github.com/ndilieto/uacme/blob/v1.8.1/uacme.1.txt); no issue found | {green}available since v1.8.0 | {red}no issue found |
| [getssl](https://github.com/srvrco/getssl) | {red}classical: [RSA, ECDSA P-256/384/521](https://github.com/srvrco/getssl/blob/v2.52/getssl); no issue found | {green}[available](https://github.com/srvrco/getssl/blob/v2.52/getssl); changelog entry 2025-07-02, version not checked | {red}no issue found |

## Proofs

```proof
letsencrypt-acme-https
```
