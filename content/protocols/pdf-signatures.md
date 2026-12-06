---
title: PDF signatures
description: Where post-quantum signatures fit into digitally signed PDF documents and PAdES.
alternate_urls: /pdf, /pades
---

A signed PDF carries a [CMS](/smime/) signature inside the file, certified by an [X.509](/x509/) certificate and usually backed by an RFC 3161 timestamp. [PAdES](https://www.etsi.org/deliver/etsi_ts/119300_119399/119312/02.01.01_60/ts_119312v020101p.pdf) is the ETSI profile of it. The file is verified years after signing, so the signer's algorithm, such as [RSA](/rsa/) or ECDSA, and the timestamp both have to hold up that long.

The CMS building blocks for [ML-DSA](/ml-dsa/) and [SLH-DSA](/slh-dsa/) are RFCs, but PDF itself has no standard way to carry them yet. At PDF Days 2025 vendors [agreed](https://bfo.com/blog/2025/09/30/post_quantum_cryptography_is_coming_to_pdf/) to add both algorithms to the PDF specification, which is not published. Acrobat does not support them, and no trust list has stated a requirement.

## Standardisation

| Document | Status | What it adds |
|---|---|---|
| [RFC 9882](https://www.rfc-editor.org/rfc/rfc9882.html) | {green}RFC, 2025-10 | ML-DSA-44, -65 and -87 in CMS |
| [RFC 9814](https://www.rfc-editor.org/rfc/rfc9814.html) | {green}RFC, 2025-07 | SLH-DSA in CMS |
| [ETSI TS 119 312](https://www.etsi.org/deliver/etsi_ts/119300_119399/119312/02.01.01_60/ts_119312v020101p.pdf) V2.1.1 | {green}Available, 2026-06 | PAdES signers should support ML-DSA or SLH-DSA and verifiers shall; pure ML-DSA only, no HashML-DSA; migration dates are left to a separate document under development |
| ETSI TS 119 312, timestamps | {green}Available, 2026-06 | Timestamp issuers should support SLH-DSA, XMSS or LMS; ML-DSA is not listed |
| PDF specification | {orange}In progress | ML-DSA and SLH-DSA agreed for addition, no document published |
| Adobe Approved Trust List | {grey}Nothing published | The [AATL page](https://www.adobe.com/security/approved-trust-list.html) states no algorithm requirements |
| EU Trusted Lists | {grey}Nothing published | No post-quantum requirement for qualified signatures |

## Implementations

| Software | State | Detail |
|---|---|---|
| [pyHanko](https://github.com/MatthiasValvekens/pyHanko) | {green}Available | Signing and validating ML-DSA since [0.35.1](https://docs.pyhanko.eu/en/latest/changelog.html) (2026-05-06); SLH-DSA [waits on its crypto library](https://github.com/MatthiasValvekens/pyHanko/issues/421) |
| [iText Core](https://kb.itextpdf.com/itext/post-quantum-cryptography-pqc-support-in-itext) | {orange}Experimental | Proof of concept since [9.5.0](https://github.com/itext/itext-java/releases/tag/9.5.0) (2026-01-08), on [Bouncy Castle](/bouncy-castle/); output is not standards-compliant and other viewers cannot validate it |
| BFO PDF library | {grey}Not stated | An ML-DSA signed PDF was exchanged with Adobe in 2025-05, SLH-DSA after; no release is named |
| Adobe Acrobat | {red}None | "Currently, Acrobat does not support it", and on 2026-03-30 "We still do not have any information on this" ([forum](https://community.adobe.com/t5/acrobat-discussions/post-quantum-cryptography-pqc-in-pdf-signatures/m-p/15526984)) |
| Docusign | {orange}Planned | Signs downloaded PDFs with RSA 4096-bit; [has started](https://www.docusign.com/en-gb/blog/post-quantum-cryptography-how-docusign-is-securing-digital-agreements-for) ML-DSA support and says it will announce dates in 2026 |
| Entrust Timestamping Authority | {green}Available | ML-DSA-44, -65 and -87 [timestamp signing keys](https://api.managed.entrust.com/pki/1.2/Timestamping-Authority-integration-report.html) |
| Apache PDFBox | {grey}Nothing published | No post-quantum mention on the [project site](https://pdfbox.apache.org/) |
| LibreOffice, poppler | {grey}Nothing published | No post-quantum issue in either bug tracker |
