---
title: XML Signature and XML Encryption
description: Where post-quantum signatures and key encapsulation fit into W3C XML Signature and XML Encryption, and which identifiers are only drafts.
alternate_urls: /xmldsig, /xml-signature, /xml-encryption
---

[XML Signature](https://www.w3.org/TR/xmldsig-core1/) and [XML Encryption](https://www.w3.org/TR/xmlenc-core1/) sign and encrypt parts of XML documents. They sit under [SAML](/saml/) single sign-on and XAdES signed documents. Every algorithm is named by a URI inside the document, so a verifier accepts only the URIs it implements.

No post-quantum URI is registered. The only definition is the individual Internet-Draft [draft-eastlake-rfc9231bis-xmlsec-uris](https://datatracker.ietf.org/doc/draft-eastlake-rfc9231bis-xmlsec-uris/), revision 11 of 2026-11-19, which is not IETF-endorsed. It defines identifiers for [ML-DSA](/ml-dsa/), [SLH-DSA](/slh-dsa/) and [ML-KEM](/ml-kem/) in a W3C namespace, `http://www.w3.org/2026/08/xmldsig-more#`, allocated on [2026-08-19](https://www.w3.org/2026/08/xmldsig-more). Of the libraries, only xmlsec ships code, and its released versions use temporary identifiers of its own.

## Standardisation

| What | Document | State |
|---|---|---|
| ML-DSA-44, -65, -87 | `xmldsig-more#ml-dsa-44`, `#ml-dsa-65`, `#ml-dsa-87` | {orange}Draft, in draft 11 |
| SLH-DSA, all 12 parameter sets | `xmldsig-more#slh-dsa-sha2-128s` and eleven others | {orange}Draft, in draft 11 |
| ML-KEM-512, -768, -1024 | `xmldsig-more#ml-kem-512`, `#ml-kem-768`, `#ml-kem-1024` | {orange}Draft, in draft 11 |
| IANA [XML Security URIs](https://www.iana.org/assignments/xml-security-uris/xml-security-uris.xhtml) | Registry of identifiers | {red}None for these algorithms |
| ETSI XAdES | Profile for signed documents | {grey}Nothing published |

## Implementations

| Library | State | Detail |
|---|---|---|
| [xmlsec](https://www.aleksey.com/xmlsec/) (`xmlsec1`) | {orange}Experimental | ML-DSA and SLH-DSA with OpenSSL since [1.3.10](https://github.com/lsh123/xmlsec/releases/tag/1.3.10) (2026-04-02), ML-KEM since [1.3.12](https://github.com/lsh123/xmlsec/releases/tag/1.3.12) (2026-06-22), under `http://www.aleksey.com/xmlsec/2025/12/xmldsig-more#`; the development branch has moved to the draft's identifiers |
| [Apache Santuario](https://santuario.apache.org/) (Java) | {orange}In progress, not released | Latest release 4.0.4; [SANTUARIO-632](https://issues.apache.org/jira/browse/SANTUARIO-632) and [SANTUARIO-634](https://issues.apache.org/jira/browse/SANTUARIO-634) are open, with pull requests [#651](https://github.com/apache/santuario-xml-security-java/pull/651) and [#652](https://github.com/apache/santuario-xml-security-java/pull/652) |
