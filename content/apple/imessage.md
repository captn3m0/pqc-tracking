---
title: iMessage PQ3
description: What the PQ3 protocol protects in iMessage, which algorithms it uses, and since which OS version.
vendor: Apple
website: https://security.apple.com/blog/imessage-pq3/
---

[iMessage](https://security.apple.com/blog/imessage-pq3/) is Apple's messaging service, and PQ3 is the protocol that encrypts its conversations between Apple devices.

PQ3 uses a hybrid of a P-256 key and an [ML-KEM](/algorithms/ml-kem/) key (Apple writes Kyber-1024 for registered keys and Kyber-768 for ratchets) to set up and periodically renew keys, since iOS 17.4, iPadOS 17.4, macOS 14.4 and watchOS 10.4.[^1][^2] Messages are still signed with classical [ECDSA P-256](/algorithms/ecdsa-p256/).[^1] Apple said PQ3 "will fully replace the existing protocol within all supported conversations" during 2024, but the sources checked do not say whether it did.[^1] No user-facing setting for PQ3 is documented (checked 2026-12-05).

## Cryptographic operations

- Initial key establishment: each device registers "A post-quantum Kyber-1024 key encapsulation public key" and "A classical P-256 Elliptic Curve key agreement public key" with Apple's Identity Directory Service; the sender derives one secret from ECDH and one from Kyber, both through HKDF-SHA384, so "an attacker would need to break both algorithms".[^1] See [ML-KEM](/algorithms/ml-kem/); Apple's post says Kyber "was selected by NIST as the Module Lattice-based Key Encapsulation Mechanism standard, or ML-KEM".[^1]
- Rekeying: three ratchets: symmetric, ECDH on P-256 and "a conditionally executed Kyber KEM-based ratchet" with Kyber-768; at launch "approximately every 50 messages" and at least every 7 days, with later updates able to raise the frequency.[^1]
- Authentication: "iMessage continues to rely on classical cryptographic algorithms to authenticate the sender and verify the Contact Key Verification account key"; encryption keys are signed with ECDSA using a Secure Enclave P-256 key and each message is signed with ECDSA P-256, because these attacks "cannot be performed in a Harvest Now, Decrypt Later scenario".[^1] "we will continue to assess the need for post-quantum authentication".[^1]
- Symmetric: payload uses AES-CTR with a 256-bit key; not affected.[^1]
- Configuration: "iMessage conversations between devices that support PQ3 are automatically ramping up to the post-quantum encryption protocol."[^1] Conversations with devices lacking PQ3 are outside the post.

## Versions

| Change | Version | Date | Source |
|---|---|---|---|
| PQ3 begins to roll out | iOS 17.4, iPadOS 17.4, macOS 14.4, watchOS 10.4 | announced 2024-02-21 |[^1][^2] |

- The post says rollout "will start" with those releases; the Platform Security guide says Apple "deployed iMessage PQ3 in iOS 17.4, iPadOS 17.4, macOS 14.4, and watchOS 10.4".[^1][^2]

## Vendor commitments

- 2024-02-21, target 2024: PQ3 "will fully replace the existing protocol within all supported conversations this year"; not confirmed in the sources checked.[^1]
- 2024-02-21, no date: further assessment of post-quantum authentication.[^1]

## References

[^1]: Apple Security Research, "iMessage with PQ3: The new state of the art in quantum-secure messaging at scale", 2024-02-21. https://security.apple.com/blog/imessage-pq3/ (accessed 2026-12-05)
[^2]: Apple Platform Security, "Quantum-secure cryptography in Apple operating systems", published 2026-01-28. https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web (accessed 2026-12-05)
