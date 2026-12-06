---
title: SAML
description: Where post-quantum algorithms fit into SAML 2.0 single sign-on, and why nothing is standardised yet.
alternate_urls: /saml2, /saml-2.0
---

SAML 2.0 lets an identity provider sign in a user to other services by sending a signed XML assertion. The signature, and optional encryption of the assertion, use [XML Signature and XML Encryption](/xml-dsig/), with [RSA](/rsa/) or [ECDSA](/ecdsa-p256/) keys published in the provider's metadata. The browser's connection to each party is protected separately by [TLS](/tls-1.3/).

No post-quantum algorithm is defined for SAML. The OASIS SAML technical committee was [closed on 2023-07-08](https://www.oasis-open.org/committees/tc_home.php?wg_abbrev=security) and has published nothing on the subject. The algorithm identifiers come from [XML Signature](/xml-dsig/), where [ML-DSA](/ml-dsa/) and [ML-KEM](/ml-kem/) identifiers exist only in an Internet-Draft. A [2024 research paper](https://www.petsymposium.org/popets/2024/popets-2024-0128.php) built post-quantum and hybrid XML signatures and encryption for SAML in OpenSAML, Apache Santuario and Bouncy Castle, as a prototype.

## Open work

| Project | State | What it adds |
|---|---|---|
| SimpleSAMLphp | Requested, [xml-security #100](https://github.com/simplesamlphp/xml-security/issues/100) | ML-DSA and SLH-DSA validation, asked for by a federation that publishes metadata signed with four algorithms |
| Shibboleth metadata aggregator | Requested, [MDA-316](https://shibboleth.atlassian.net/browse/MDA-316) | ML-DSA signing, opened 2026-12-03 |
| Apache Santuario | {orange}In progress, see [XML Signature](/xml-dsig/) | ML-DSA and ML-KEM pull requests, not released |

Okta, Microsoft Entra ID and Ping Identity have published no SAML post-quantum plan.

## Mitigation

Nothing has to be changed for now, because no post-quantum SAML signature exists to switch to. Ask your identity provider and service providers which XML libraries they use, and keep signing certificates in metadata easy to rotate.
