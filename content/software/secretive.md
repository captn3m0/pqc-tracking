---
title: Secretive
description: macOS SSH agent that keeps keys in the Secure Enclave; pure ML-DSA-65 and ML-DSA-87 keys since 3.0.0, no hybrid key type yet.
vendor: Max Goedjen
website: https://github.com/maxgoedjen/secretive
purl: pkg:github/maxgoedjen/secretive
reviewed: 2026-12-05
---

## Summary

- An SSH agent holds private keys and signs for user authentication; key exchange is done by the SSH client and server, so the question here is only which signature key types Secretive can hold.[^12] See [OpenSSH](/software/openssh/) for key exchange.
- Secretive 3.0.0 (2025-09-14) added pure [ML-DSA](/algorithms/ml-dsa/) keys, ML-DSA-65 and ML-DSA-87, created in the Secure Enclave; they are **available** on macOS 26 or later only.[^3][^5]
- ECDSA P-256 remains the primary Secure Enclave key type; the maintainer wrote on 2026-12-05 that it "will no longer be a good default going forward".[^8]
- The hybrid [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) is **requested** (issue 816, open) and not supported; the maintainer says the Secure Enclave has no ML-DSA-44 and no Ed25519.[^7]
- Latest release is 4.0.1 (2026-12-04), which needs macOS 15.0.0 or later and changes no key type.[^2]

{: .progress }
> 2026-12-05: "Starting with Secretive 4.1 ... `ssh-mldsa87-p384` ... will be the new default secret type"; no release date is published.[^8]

## Cryptographic operations

### SSH user authentication

- Role: SSH agent; signs authentication challenges with a private key that stays in the Secure Enclave or on a smart card. It establishes no keys.[^1][^12]
- Key types defined in source at 4.0.1: `ecdsa256`, `ecdsa384`, `mldsa65`, `mldsa87` and `rsa2048`.[^5]
- The Secure Enclave store offers `ecdsa256` always, and `mldsa65` and `mldsa87` only when running macOS 26 or later.[^6]
- The ML-DSA keys are pure. Their SSH names are `ssh-mldsa-65` and `ssh-mldsa-87`, written to the draft-sfluhrer-ssh-mldsa-05 layout.[^9]
- [OpenSSH](/software/openssh/) offers only hybrid post-quantum signature algorithms and lists no `ssh-mldsa-65` or `ssh-mldsa-87` (checked 2026-12-05); the maintainer says OpenSSH "does not appear to have implemented the MLDSA65 variant".[^7]
- Smart card keys are read from the card, whatever type it holds.[^1][^10]

### How this relates to the Secure Enclave

Secretive's ML-DSA keys use CryptoKit's `SecureEnclave.MLDSA65` and `SecureEnclave.MLDSA87`, which Apple documents as available from 26.0. See [Apple Secure Enclave](/apple/secure-enclave/), which lists no ML-DSA-44, no hybrid type and, in CryptoKit, no P-384.

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| "On macOS Tahoe, MLDSA-65 and MLDSA-87 keys are now supported"; signing moves to CryptoKit; minimum macOS 14.0.0 | 3.0.0 | 2025-09-14 | `pkg:github/maxgoedjen/secretive@v3.0.0` |[^3] |
| macOS 27 support; minimum macOS 15.0.0; no key type change listed | 4.0.0 | 2026-09-21 | `pkg:github/maxgoedjen/secretive@v4.0.0` |[^4] |
| Latest release; minimum macOS 15.0.0; no key type change listed | 4.0.1 | 2026-12-04 | `pkg:github/maxgoedjen/secretive@v4.0.1` |[^2] |

- The FAQ still says "The Mac's Secure Enclave only supports 256-bit EC keys"; it does not mention ML-DSA, and the release notes and source above disagree with it for macOS 26 (checked 2026-12-05).[^11]
- Hardware: the README says a Mac with a Secure Enclave is needed, or a smart card otherwise. No hardware requirement specific to ML-DSA keys is stated by Secretive (checked 2026-12-05).[^1]

## Configuration

### Enabling PQC

- Create a new secret in the app on macOS 26 or later and choose ML-DSA-65 or ML-DSA-87; on earlier macOS the source marks these types unavailable with the reason "macOS update required".[^6]
- Servers must accept the key type; see the callout under Open work.

### Disabling classical algorithms

No setting to stop creating or offering ECDSA P-256 keys is documented in the README or FAQ (checked 2026-12-05). The maintainer plans to keep P-256 creation with a warning.[^8]

## Vendor commitments

- 2026-12-05, discussion 891: "My current plan is this: Starting with Secretive 4.1 ... `ssh-mldsa87-p384` ... will be the new default secret type", with the minimum macOS rising to 26. Pure ML-DSA-65 and ML-DSA-87 are to be "de-emphasized", and P-256, ML-DSA-65 and ML-DSA-87 "will possibly be removed entirely in a future version". No date is given.[^8]
- The same post says that if the Secure Enclave supports P-384 the maintainer will add it, and otherwise will add P-384 keys outside the Secure Enclave for hybrid keys only.[^8]

## Open work

- Issue 816, "Support ssh-mldsa44-ed25519@openssh.com": open, created 2026-08-03. On 2026-12-03 the maintainer listed options and wrote OpenSSH "does not appear to have implemented the MLDSA65 variant specified in the RFC, and the Secure Enclave doesn't support MLDSA44".[^7]
- Issue 889, "Post-quantum SSH authentication support": closed 2026-12-05 as completed; the maintainer moved the discussion to discussion 891 (open).[^8][^13]

{: .blocked }
> A pure `ssh-mldsa-65` or `ssh-mldsa-87` key cannot authenticate to a server until its OpenSSH accepts that key type; the OpenSSH 10.6 release lists only the hybrid `ssh-mldsa44-ed25519` (checked 2026-12-05).[^7][^14]

## References

[^1]: Secretive, README, tag v4.0.1. https://github.com/maxgoedjen/secretive/blob/v4.0.1/README.md (accessed 2026-12-05)
[^2]: Secretive, release v4.0.1, 2026-12-04. https://github.com/maxgoedjen/secretive/releases/tag/v4.0.1 (accessed 2026-12-05)
[^3]: Secretive, release v3.0.0, 2025-09-14. https://github.com/maxgoedjen/secretive/releases/tag/v3.0.0 (accessed 2026-12-05)
[^4]: Secretive, release v4.0.0, 2026-09-21. https://github.com/maxgoedjen/secretive/releases/tag/v4.0.0 (accessed 2026-12-05)
[^5]: Secretive source, `Secret.swift`, lines 36-40, commit 5acd1b6fba316f131e8e5f0244d4e370e5626a6f (v4.0.1). https://github.com/maxgoedjen/secretive/blob/5acd1b6fba316f131e8e5f0244d4e370e5626a6f/Sources/Packages/Sources/SecretKit/Types/Secret.swift#L36-L40 (accessed 2026-12-05)
[^6]: Secretive source, `SecureEnclaveStore.swift`, lines 171-186 and 119-126, commit 5acd1b6fba316f131e8e5f0244d4e370e5626a6f. https://github.com/maxgoedjen/secretive/blob/5acd1b6fba316f131e8e5f0244d4e370e5626a6f/Sources/Packages/Sources/SecureEnclaveSecretKit/SecureEnclaveStore.swift#L171-L186 (accessed 2026-12-05)
[^7]: Secretive, issue 816, "Support ssh-mldsa44-ed25519@openssh.com", comments of 2026-11-17 and 2026-12-03 by the maintainer. https://github.com/maxgoedjen/secretive/issues/816 (accessed 2026-12-05)
[^8]: Secretive, discussion 891, "Announcement: Recent Developments around Possible P256 Vulnerabilities + Future Plans", 2026-12-05. https://github.com/maxgoedjen/secretive/discussions/891 (accessed 2026-12-05)
[^9]: Secretive source, `OpenSSHPublicKeyWriter.swift`, lines 21-22 and 78-87, commit 5acd1b6fba316f131e8e5f0244d4e370e5626a6f. https://github.com/maxgoedjen/secretive/blob/5acd1b6fba316f131e8e5f0244d4e370e5626a6f/Sources/Packages/Sources/SSHProtocolKit/OpenSSHPublicKeyWriter.swift#L78-L87 (accessed 2026-12-05)
[^10]: Secretive source, `SmartCardStore.swift`, lines 153-159, commit 5acd1b6fba316f131e8e5f0244d4e370e5626a6f. https://github.com/maxgoedjen/secretive/blob/5acd1b6fba316f131e8e5f0244d4e370e5626a6f/Sources/Packages/Sources/SmartCardSecretKit/SmartCardStore.swift#L153-L159 (accessed 2026-12-05)
[^11]: Secretive, FAQ, tag v4.0.1. https://github.com/maxgoedjen/secretive/blob/v4.0.1/FAQ.md (accessed 2026-12-05)
[^12]: OpenBSD manual pages, ssh-agent(1): "ssh-agent is a program to hold private keys used for public key authentication." https://man.openbsd.org/ssh-agent.1 (accessed 2026-12-05)
[^13]: Secretive, issue 889, "Post-quantum SSH authentication support", 2026-12-05. https://github.com/maxgoedjen/secretive/issues/889 (accessed 2026-12-05)
[^14]: OpenSSH release notes, 10.6 (2026-10-06). https://www.openssh.org/releasenotes.html#10.6 (accessed 2026-12-05)
