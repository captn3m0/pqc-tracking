---
title: Secretive
description: macOS SSH agent that keeps keys in the Secure Enclave; pure ML-DSA-65 and ML-DSA-87 keys since 3.0.0, no hybrid key type yet.
vendor: Max Goedjen
website: https://github.com/maxgoedjen/secretive
purl: pkg:github/maxgoedjen/secretive
---

[Secretive](https://github.com/maxgoedjen/secretive) is a macOS SSH agent that keeps its keys in the Secure Enclave. Key exchange is [left to the SSH client and server](https://man.openbsd.org/ssh-agent.1); see [OpenSSH](/software/openssh/).

Secretive 3.0.0 (2025-09-14) added pure [ML-DSA](/algorithms/ml-dsa/) keys, ML-DSA-65 and ML-DSA-87, created in the Secure Enclave, and they work on macOS 26 or later only. ECDSA P-256 remains the main Secure Enclave key type, and [the maintainer wrote](https://github.com/maxgoedjen/secretive/discussions/891) on 2026-12-05 that it "will no longer be a good default going forward". The hybrid [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/) has been requested ([issue 816](https://github.com/maxgoedjen/secretive/issues/816), open) and is not supported, since the maintainer says the Secure Enclave has no ML-DSA-44 and no Ed25519. The latest release is 4.0.1 (2026-12-04), which needs macOS 15.0.0 or later and changes no key type.

{: .progress }
> 2026-12-05: "Starting with Secretive 4.1 ... `ssh-mldsa87-p384` ... will be the new default secret type"; no release date is published.

## Cryptographic operations

### SSH user authentication

- Role: SSH agent; signs authentication challenges with a private key that stays in the Secure Enclave or on a smart card. It [establishes no keys](https://github.com/maxgoedjen/secretive/blob/v4.0.1/README.md).
- Key types defined in source at 4.0.1: `ecdsa256`, `ecdsa384`, `mldsa65`, `mldsa87` and [`rsa2048`](https://github.com/maxgoedjen/secretive/blob/5acd1b6fba316f131e8e5f0244d4e370e5626a6f/Sources/Packages/Sources/SecretKit/Types/Secret.swift#L36-L40).
- The Secure Enclave store offers `ecdsa256` always, and `mldsa65` and `mldsa87` only when running macOS [26 or later](https://github.com/maxgoedjen/secretive/blob/5acd1b6fba316f131e8e5f0244d4e370e5626a6f/Sources/Packages/Sources/SecureEnclaveSecretKit/SecureEnclaveStore.swift#L171-L186).
- The ML-DSA keys are pure. Their SSH names are `ssh-mldsa-65` and `ssh-mldsa-87`, written to the [draft-sfluhrer-ssh-mldsa-05 layout](https://github.com/maxgoedjen/secretive/blob/5acd1b6fba316f131e8e5f0244d4e370e5626a6f/Sources/Packages/Sources/SSHProtocolKit/OpenSSHPublicKeyWriter.swift#L78-L87).
- [OpenSSH](/software/openssh/) offers only hybrid post-quantum signature algorithms and lists no `ssh-mldsa-65` or `ssh-mldsa-87`; [the maintainer says](https://github.com/maxgoedjen/secretive/issues/816) OpenSSH "does not appear to have implemented the MLDSA65 variant".
- Smart card keys are read from the card, whatever type it holds.

### How this relates to the Secure Enclave

Secretive's ML-DSA keys use CryptoKit's `SecureEnclave.MLDSA65` and `SecureEnclave.MLDSA87`, which Apple documents as available from 26.0. See [Apple Secure Enclave](/apple/secure-enclave/), which lists no ML-DSA-44, no hybrid type and, in CryptoKit, no P-384.

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| "On macOS Tahoe, MLDSA-65 and MLDSA-87 keys are now supported"; signing moves to CryptoKit; minimum macOS 14.0.0 | 3.0.0 | 2025-09-14 | `pkg:github/maxgoedjen/secretive@v3.0.0` | [release notes](https://github.com/maxgoedjen/secretive/releases/tag/v3.0.0) |
| macOS 27 support; minimum macOS 15.0.0; no key type change listed | 4.0.0 | 2026-09-21 | `pkg:github/maxgoedjen/secretive@v4.0.0` | [release notes](https://github.com/maxgoedjen/secretive/releases/tag/v4.0.0) |
| Latest release; minimum macOS 15.0.0; no key type change listed | 4.0.1 | 2026-12-04 | `pkg:github/maxgoedjen/secretive@v4.0.1` | [release notes](https://github.com/maxgoedjen/secretive/releases/tag/v4.0.1) |

- The FAQ still says "The Mac's Secure Enclave only supports 256-bit EC keys"; it does not mention ML-DSA, and the release notes and source above disagree with it for [macOS 26](https://github.com/maxgoedjen/secretive/blob/v4.0.1/FAQ.md).
- Hardware: the README says a Mac with a Secure Enclave is needed, or a smart card otherwise. No hardware requirement specific to ML-DSA keys is [stated by Secretive](https://github.com/maxgoedjen/secretive/blob/v4.0.1/README.md).

## Configuration

### Enabling PQC

- Create a new secret in the app on macOS 26 or later and choose ML-DSA-65 or ML-DSA-87; on earlier macOS [the source marks these types unavailable](https://github.com/maxgoedjen/secretive/blob/5acd1b6fba316f131e8e5f0244d4e370e5626a6f/Sources/Packages/Sources/SecureEnclaveSecretKit/SecureEnclaveStore.swift#L171-L186) with the reason "macOS update required".
- Servers must accept the key type; see the callout under Open work.

### Disabling classical algorithms

No setting to stop creating or offering ECDSA P-256 keys is documented in the README or FAQ. The maintainer plans to keep P-256 creation with a warning.

## Vendor commitments

- 2026-12-05, discussion 891: "My current plan is this: Starting with Secretive 4.1 ... `ssh-mldsa87-p384` ... will be the new default secret type", with the minimum macOS rising to 26. Pure ML-DSA-65 and ML-DSA-87 are to be "de-emphasized", and P-256, ML-DSA-65 and ML-DSA-87 "will possibly be removed entirely in a future version". No [date is given](https://github.com/maxgoedjen/secretive/discussions/891).
- The same post says that if the Secure Enclave supports P-384 the maintainer will add it, and otherwise will add P-384 keys outside the Secure Enclave for hybrid keys only.

## Open work

- Issue 816, "Support ssh-mldsa44-ed25519@openssh.com": open, created 2026-08-03. On 2026-12-03 [the maintainer listed options](https://github.com/maxgoedjen/secretive/issues/816) and wrote OpenSSH "does not appear to have implemented the MLDSA65 variant specified in the RFC, and the Secure Enclave doesn't support MLDSA44".
- Issue 889, "Post-quantum SSH authentication support": closed 2026-12-05 as completed; the maintainer moved the discussion to [discussion 891](https://github.com/maxgoedjen/secretive/issues/889) (open).

{: .blocked }
> A pure `ssh-mldsa-65` or `ssh-mldsa-87` key cannot authenticate to a server until its OpenSSH accepts that key type; the OpenSSH 10.6 release lists only the hybrid `ssh-mldsa44-ed25519`.
