---
title: iMessage PQ3
description: What the PQ3 protocol protects in iMessage, which algorithms it uses, and since which OS version.
vendor: Apple
website: https://security.apple.com/blog/imessage-pq3/
reviewed: 2026-12-05
---

PQ3 is the end-to-end encryption protocol of iMessage. Overview: [Apple](/apple/).

## Summary

- Key agreement: hybrid. PQ3 combines a P-256 elliptic curve key with an ML-KEM key (Apple writes Kyber-1024 for registered keys and Kyber-768 for ratchets), for initial key establishment and for periodic rekeying.[^1]
- Since iOS 17.4, iPadOS 17.4, macOS 14.4 and watchOS 10.4.[^1][^2]
- Authentication is classical: each message is signed with [ECDSA P-256](/algorithms/ecdsa-p256/).[^1]
- Apple said PQ3 "will fully replace the existing protocol within all supported conversations" during 2024. Whether it did is not stated in the sources checked.[^1]
- The classical half is part of the hybrid design. No user-facing setting for PQ3 is documented (checked 2026-12-05).

## Cryptographic operations

### Initial key establishment

Each device registers two public encryption keys with Apple's Identity Directory Service: "A post-quantum Kyber-1024 key encapsulation public key" and "A classical P-256 Elliptic Curve key agreement public key". A sender derives one secret from an ECDH exchange with the P-256 key and one from Kyber encapsulation; both go through HKDF-SHA384, so "an attacker would need to break both algorithms".[^1] This is hybrid key agreement. See [ML-KEM](/algorithms/ml-kem/); Apple's post predates the final ML-KEM name and says Kyber "was selected by NIST as the Module Lattice-based Key Encapsulation Mechanism standard, or ML-KEM".[^1]

### Ongoing rekeying

PQ3 uses three ratchets: a symmetric ratchet, an ECDH ratchet on P-256 and "a conditionally executed Kyber KEM-based ratchet", instantiated with Kyber-768. At launch the post-quantum ratchet ran "approximately every 50 messages" and at least once every 7 days, with later updates able to increase the frequency.[^1]

### Authentication and signatures

"With PQ3, iMessage continues to rely on classical cryptographic algorithms to authenticate the sender and verify the Contact Key Verification account key". Encryption keys are signed with ECDSA using a P-256 key from the Secure Enclave, and each message is individually signed with ECDSA P-256. Apple's reasoning: these attacks "cannot be performed in a Harvest Now, Decrypt Later scenario".[^1] Apple says "we will continue to assess the need for post-quantum authentication".[^1]

### Symmetric parts

The payload is encrypted with AES-CTR using a 256-bit key. Symmetric cryptography is not affected by the change.[^1]

## Versions

| Change | Version | Date | Source |
|---|---|---|---|
| PQ3 begins to roll out | iOS 17.4, iPadOS 17.4, macOS 14.4, watchOS 10.4 | announced 2024-02-21 |[^1][^2] |

The post says rollout "will start" with those public releases. The Platform Security guide says Apple "deployed iMessage PQ3 in iOS 17.4, iPadOS 17.4, macOS 14.4, and watchOS 10.4".[^1][^2]

## Configuration

PQ3 is on between devices that support it: "iMessage conversations between devices that support PQ3 are automatically ramping up to the post-quantum encryption protocol."[^1] No setting to enable or disable it is documented (checked 2026-12-05). Conversations with a device that does not support PQ3 are outside the scope of the post.

## Vendor commitments

- **2024-02-21, target 2024.** PQ3 "will fully replace the existing protocol within all supported conversations this year". Not confirmed in the sources checked; marked unverified.[^1]
- **2024-02-21, no date.** Further assessment of post-quantum authentication.[^1]

## References

[^1]: Apple Security Research, "iMessage with PQ3: The new state of the art in quantum-secure messaging at scale", 2024-02-21. https://security.apple.com/blog/imessage-pq3/ (accessed 2026-12-05)
[^2]: Apple Platform Security, "Quantum-secure cryptography in Apple operating systems", published 2026-01-28. https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web (accessed 2026-12-05)
