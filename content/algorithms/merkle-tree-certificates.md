---
title: Merkle Tree Certificates
description: A certificate format that integrates transparency logging, planned by browsers as the route to post-quantum authentication on the web.
reviewed: 2026-12-05
---

## Summary

- Merkle Tree Certificates (MTCs) are a certificate format, not a signature algorithm. They are listed here because browser vendors name them as the way post-quantum authentication will reach the public web.
- They are defined by an Internet-Draft in the IETF PLANTS working group: draft-ietf-plants-merkle-tree-certs-09, dated 2026-12-02, intended status Standards Track. It is not yet an RFC.[^1]
- The signatures inside an MTC deployment are made with a post-quantum algorithm. Chrome's test programme accepts only [ML-DSA-44](/algorithms/ml-dsa/) cosigner keys.[^2]
- Chrome has said it will not add traditional X.509 certificates containing post-quantum algorithms to its public root store, and will rely on MTCs instead.[^2][^3]
- See [Chrome Root Program](/guidance/chrome-root-program/) for dates and [Web PKI](/protocols/web-pki/) for context.

## What it does

An MTC authenticates a server to a client, as an X.509 certificate chain does today. The draft describes it as "a new form of X.509 certificate that integrates logging with certificate issuance":[^1]

> Each CA maintains logs of everything it issues, signing views of its logs to assert it has issued the contents. The CA signature is combined with cosignatures from other parties who verify correct operation and optionally mirror the logs. These signatures, together with an inclusion proof for an individual entry, constitute a certificate.

The motivation given is size. The draft notes that "ML-DSA-44 uses 1,312 bytes per public key and 2,420 bytes per signature", and that with today's design "two SCTs and a leaf certificate signature add 7,260 bytes of authentication overhead with ML-DSA-44".[^1]

The draft defines two forms:[^1]

- **Standalone certificates** carry the CA signature and cosignatures.
- **Landmark-relative certificates** are "an optional size optimization that avoids the need for any signatures, assuming an up-to-date client that has some predistributed log information".

An MTC covers the certificate. The key the server itself holds, and uses to sign the TLS handshake, is a separate choice; Chrome's testing page says there is no key restriction on test subscriber certificates.[^2]

## Identifiers

MTCs do not have a single code point comparable to a TLS group. Chrome's testing page names the signature it expects to show for a test connection as `ML-DSA-44`, with OID `2.16.840.1.101.3.4.3.17` for cosigner keys.[^2]

## Standards

- draft-ietf-plants-merkle-tree-certs-09, 2026-12-02, expires 2027-06-05.[^1]
- The draft changes between revisions in incompatible ways. Chrome's test root store requires new CA cosigners to follow at least revision -07, still supports -05 "for some time", and "will not support -06".[^2]

## Where it appears in guidance

- [Chrome Root Program](/guidance/chrome-root-program/): the phases for public MTCs in Chrome, and the Chrome Quantum-resistant Root Store, which supports only MTCs.
- The Chrome post of 2026-12-03 says: "Full migration to PQC for the web will require support for post-quantum authentication via Merkle Tree Certificates (MTCs)."[^4]

## References

[^1]: [draft-ietf-plants-merkle-tree-certs-09](https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/09/), Merkle Tree Certificates, 2026-12-02, section 1. Accessed 2026-12-05.
[^2]: Chrome Root Program, [Chrome Quantum-resistant Root Program: Testing Instructions](https://googlechrome.github.io/chromerootprogram/cqrp/testing/), last updated 2026-12-04. Accessed 2026-12-05.
[^3]: Google, [Cultivating a robust and efficient quantum-safe HTTPS](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/), 2026-02-27. Accessed 2026-12-05.
[^4]: Google, [Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/), 2026-12-03. Accessed 2026-12-05.
