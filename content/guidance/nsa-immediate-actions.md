---
title: NSA advisory, Immediate Actions to Push Toward Post-Quantum
description: What the NSA cybersecurity advisory of December 2026 asks organisations to do.
reviewed: 2026-12-05
---

## Summary

- The US National Security Agency published a cybersecurity advisory, "Immediate Actions to Push Toward Post-Quantum", document PP-26-4956, version 1.0, dated December 2026.[^1]
- It lists six actions, ordered "to emphasize quick wins with the broadest reach first".
- It tells readers to inventory algorithms and check for those "not approved in CNSA 2.0 or CNSA 1.0".
- For TLS it says to enable post-quantum settings where available, and to configure any hybrid key exchange according to [RFC 10024](/guidance/rfc-10024/).
- It names CNSA 1.0 algorithms as an interim option for systems that cannot yet move.
- It does not describe any attack, and it does not name P-256, Curve25519, X25519 or Ed25519.
- It gives no deadlines.

This page reports what the advisory says. It does not interpret it.

## Who issued it and scope

The advisory is issued by the NSA alone. A footnote defines its use of "PQC":[^1]

> The Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) is the suite of post-quantum cryptography (PQC) approved for national security systems (NSS). When noting PQC throughout, CNSA 2.0 is the guidance specific for NSS.

Its purpose statement says it was developed in furtherance of the NSA's missions, "including its responsibilities to identify and disseminate threats to National Security Systems, Department of War, and Defense Industrial Base information systems", and that "this information may be shared broadly to reach all appropriate stakeholders".[^1]

It says the actions "need to be part of the organization's planned, coordinated effort in accelerating PQC transition in line with Executive Order 14412".[^1]

## What it says

### 1. Inventory where cryptography is currently used

- "Enumerate internet-facing and internal systems that use cryptography, including TLS, IPsec, SSH, PKI/certificates, code signing, Wi-Fi, and identity credentials."
- "Record which algorithms each system uses for key establishment, signatures, and certificates, particularly checking for algorithms not approved in CNSA 2.0 or CNSA 1.0 (e.g., DSA, elliptic curves other than P-384 or P-521 for ECDH or ECDSA, EdDSA, deprecated Diffie-Hellman groups, pairing-based cryptography)."
- "Flag systems with data needing long term protection that are mission critical, internet-facing, or widely depended on by others."
- "Produce a simple list of products (make/model/patch level), owners, and where the algorithms are operationally used."

### 2. Move TLS services to TLS 1.3 with approved crypto profiles

- Upgrade and configure TLS servers and load balancers "where possible, to use TLS 1.3".
- "Enabling PQC settings where available; otherwise configure to the strongest approved classical options."
- "If needing a hybrid key exchange, configure according to IETF RFC 10024 specifications."
- "Removing all weaker elliptic-curve and deprecated DH options (e.g., IKE groups 22-24) from cipher suite and key exchange preferences."
- "Where TLS 1.3 is not possible, ensure use of TLS 1.2 and follow CNSA suite 1.0 guidelines."

A footnote adds: "TLS 1.3 selects algorithms differently than TLS 1.2. In particular, the key establishment mechanism must be separately configured."

### 3. Stand up PQC Certificate Authorities and roots of trust

- "For organizations who do not manage their own infrastructure, engage with the relevant provider on updated certificate authorities (CAs) and roots of trust."
- "Verify the use of RSA 3K or P-384 as the base size for roots when updating infrastructure." A footnote adds: "2K may be required for legacy support in certain instances."

### 4. Replace or reconfigure certificates, PKI, and code signing

- "Replace or reissue certificates that rely on deprecated algorithms with approved algorithms and PQC algorithms as new hardware allows."
- "Re-sign software, firmware, and update packages using the new algorithms."
- "Update configurations to remove references to old certificate chains or trust anchors."

### 5. Update and upgrade software and firmware to enable PQC

- "For each product, update software or firmware to enable PQC if available."
- "For products with no available updates, contact vendors to assess products' PQC readiness to assist in procurement and other decisions within mitigation plans."
- "After upgrading, configure the product to exclusively use the approved cryptography profile. Do not leave non-PQC defaults in place."

### 6. Triage non-upgradable systems and add live detection for residual weak cryptography

- Create a mitigation plan for systems that cannot be configured or upgraded. "An interim solution may be to update to use CNSA 1.0 algorithms."
- "Apply isolation measures everywhere practical, such as segmenting the system or restricting the traffic path."
- "Deploy live traffic detection tuned to identify weak, legacy cryptography still in use."

### Appendix: the algorithm tables

Table I, "CNSA 2.0 algorithms from CNSS Policy 15 (March 2025)":[^1]

| Algorithm | Function | Specification | Parameters |
|---|---|---|---|
| AES | Symmetric block cipher for information protection | FIPS PUB 197 | Use 256-bit keys for all classification levels. |
| [ML-KEM](/algorithms/ml-kem/) | Asymmetric algorithm for key establishment | FIPS PUB 203 | ML-KEM-1024 for all classification levels. |
| [ML-DSA](/algorithms/ml-dsa/) | Asymmetric algorithm for digital signatures in any use case, including signing firmware and software | FIPS PUB 204 | ML-DSA-87 for all classification levels. |
| SHA | Computing a condensed representation of information | FIPS PUB 180-4 | Use SHA-384 or SHA-512 for all classification levels. |
| LMS and XMSS (specific applications) | Digitally signing firmware and software | NIST SP 800-208 | All parameters approved for all classification levels. LMS SHA-256/192 is recommended. |
| SHA-3 (specific applications) | Hardware integrity | FIPS PUB 202 | SHA3-384 or SHA3-512 allowed for internal hardware functionality only (e.g., boot-up integrity checks). |

Table II, "CNSA 1.0 algorithms from CNSS Policy 15 (October 2016)":[^1]

| Algorithm | Function | Specification | Parameters |
|---|---|---|---|
| AES | Symmetric block cipher for information protection | FIPS PUB 197 | Use 256-bit keys for all classification levels. |
| ECDH | Key establishment | NIST SP 800-56A | Use Curve P-384 for all classification levels. |
| ECDSA | Digital signatures | FIPS PUB 186-4 | Use Curve P-384 for all classification levels. |
| SHA | Computing a condensed representation of information | FIPS PUB 180-4 | Use SHA-384 for all classification levels. |
| Diffie-Hellman | Key establishment | IETF RFC 3526 | Minimum 3072-bit modulus for all classification levels. |
| [RSA](/algorithms/rsa/) | Key establishment | FIPS SP 800-56B | Minimum 3072-bit modulus for all classification levels. |
| RSA | Digital signatures | FIPS PUB 186-4 | Minimum 3072-bit modulus for all classification levels. |

### What the advisory does not say

These are observations about the text, checked against the full document on 2026-12-05:

- The strings "P-256", "25519" and "secp256r1" do not appear. The only elliptic curves named are P-384 and P-521.
- No attack, vulnerability or research result is described or cited.
- No date or deadline is given for any action.
- No specific RFC 10024 group is named.
- The inventory example mentions P-521, which is not in either appendix table.

## Dates

| Date | Event |
|---|---|
| 2016-10 | CNSS Policy 15 version from which the advisory takes its CNSA 1.0 table. |
| 2025-03 | CNSS Policy 15 version from which the advisory takes its CNSA 2.0 table. |
| 2026-12 | Advisory published, version 1.0. The download path is dated 2026-12-01. |

## Related

- [CNSA 2.0](/guidance/cnsa-2.0/)
- [US joint statement of 2026-12-02](/guidance/us-joint-statement-2026-12/)
- [NIST statement of 2026-12-03](/guidance/nist-statement-2026-12/)

## References

[^1]: National Security Agency, [Immediate Actions to Push Toward Post-Quantum](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF), Cybersecurity Advisory PP-26-4956, version 1.0, December 2026. Accessed 2026-12-05.
