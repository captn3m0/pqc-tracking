---
title: Merkle Tree Certificates
description: A certificate format that integrates transparency logging, planned by browsers as the route to post-quantum authentication on the web.
alternate_urls: /mtc, /mtcs, /merkle-tree-certs
---

Merkle Tree Certificates (MTCs) are a certificate format that builds transparency logging into the certificate itself. They are defined by [draft-ietf-plants-merkle-tree-certs-09](https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/09/) (2026-12-02, IETF PLANTS working group, intended status Standards Track), which is not yet an RFC.

An MTC is a certificate format, not a signature algorithm. Browser vendors name it as the way post-quantum authentication will reach the public web. [Chrome has said](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/) it will not add traditional X.509 certificates containing post-quantum algorithms to its public root store, and will rely on MTCs instead. [Chrome's test programme](https://googlechrome.github.io/chromerootprogram/cqrp/testing/) accepts only [ML-DSA-44](/ml-dsa/) cosigner keys. See [Chrome's rollout plan](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/) for dates and [Web PKI](/web-pki/) for context.

## What it does

An MTC authenticates a server to a client, as an X.509 certificate chain does today. [The draft](https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/09/) describes it as "a new form of X.509 certificate that integrates logging with certificate issuance":

> Each CA maintains logs of everything it issues, signing views of its logs to assert it has issued the contents. The CA signature is combined with cosignatures from other parties who verify correct operation and optionally mirror the logs. These signatures, together with an inclusion proof for an individual entry, constitute a certificate.

- The draft's stated motivation is size: "ML-DSA-44 uses 1,312 bytes per public key and 2,420 bytes per signature", and today's design with "two SCTs and a leaf certificate signature add 7,260 bytes of authentication overhead with ML-DSA-44".
- Two forms: standalone certificates carry the CA signature and cosignatures; landmark-relative certificates are "an optional size optimization that avoids the need for any signatures, assuming an up-to-date client that has some predistributed log information".
- The key the server holds to sign the TLS handshake is a separate choice; [Chrome's testing page](https://googlechrome.github.io/chromerootprogram/cqrp/testing/) says there is no key restriction on test subscriber certificates.

## Identifiers

MTCs have no single code point comparable to a TLS group. [Chrome's testing page](https://googlechrome.github.io/chromerootprogram/cqrp/testing/) names the signature it expects for a test connection as `ML-DSA-44`, with OID `2.16.840.1.101.3.4.3.17` for cosigner keys.

## Standards

[draft-ietf-plants-merkle-tree-certs-09](https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/09/) expires 2027-06-05. The draft changes between revisions in incompatible ways: [Chrome's test root store](https://googlechrome.github.io/chromerootprogram/cqrp/testing/) requires new CA cosigners to follow at least revision -07, still supports -05 "for some time", and "will not support -06".

## Where it appears in guidance

- [Chrome's February 2026 post](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/): the phases for public MTCs in Chrome, and the Chrome Quantum-resistant Root Store, which supports only MTCs.
- The Chrome post of 2026-12-03 says: "Full migration to PQC for the web will require support for post-quantum authentication via Merkle Tree Certificates (MTCs)."
