---
title: Mbed TLS
description: TLS and X.509 library for embedded systems, with its cryptography in the TF-PSA-Crypto project.
vendor: Mbed TLS project
website: https://github.com/Mbed-TLS/mbedtls
purl: pkg:github/Mbed-TLS/mbedtls
reviewed: 2026-12-05
---

## Summary

- [TLS 1.3](/protocols/tls-1.3/) key agreement is **classical**: the header's group table lists X25519, secp256r1, secp256k1, secp384r1, X448, secp521r1, brainpool and finite-field groups, no ML-KEM or hybrid; no [ML-KEM](/algorithms/ml-kem/) implementation was found in the repository (checked 2026-12-05).[^3][^4]
- TLS and X.509 authentication is **classical**; a limited [ML-DSA](/algorithms/ml-dsa/) implementation exists below the application API and "is not yet exposed to applications".[^2][^5]
- Pure ML-DSA-87 is **available** at the PSA driver dispatch layer in TF-PSA-Crypto, off by default and experimental; LMS verification is built by default, LMS signing is experimental.[^2][^5]
- [SLH-DSA](/algorithms/slh-dsa/): nothing found (checked 2026-12-05); ML-KEM is **requested**.[^6]
- Applications can restrict TLS groups with `mbedtls_ssl_conf_groups()`, but there is no post-quantum group to restrict to.[^3]

{: .blocked }
> ML-KEM waits on mlkem-native integration, which a maintainer said on 2026-05-25 will follow mldsa-native, with no date.[^6]

{: .target }
> The roadmap lists "ML-DSA - Initial support" under 2026 CQ2 and "ML-KEM Support" under "Future", on "very rough estimates".[^8]

## Cryptographic operations

- Since Mbed TLS 4.0 cryptography lives in TF-PSA-Crypto; the latest releases are Mbed TLS 4.3.0 and TF-PSA-Crypto 1.3.0, both 2026-11-16.[^1][^2]
- **TLS key agreement**: client or server; the default group list "consist[s] of all supported curves at 255 bits and above, and all supported finite fields at 2048 bits and above."; the known-group list has no post-quantum entries, and the 4.2.0 and 4.3.0 notes list none.[^1][^3]
- **Signatures, PSA driver layer**: TF-PSA-Crypto integrates mldsa-native from the PQ Code Package; `TF_PSA_CRYPTO_PQCP_MLDSA_ENABLED` and `TF_PSA_CRYPTO_PQCP_MLDSA_87_ENABLED` ([ML-DSA](/algorithms/ml-dsa/)-87) are marked "experimental. It may change or be removed without notice."[^5] The layer supports transparent keys with key generation, public key export, one-shot and multipart sign and verify.[^2][^5] Notes: "Only pureML-DSA-87 is supported for now. This interface is experimental and may change without notice. ... ML-DSA is not yet exposed to applications."[^2]
- A maintainer wrote on 2026-07-20 it is "workable for low-level firmware such as bootloaders, and we are putting it into production" and "not yet suitable for general use".[^7]
- **LMS**: verification and public key operations are on by default (`MBEDTLS_LMS_C`); private key operations need `MBEDTLS_LMS_PRIVATE`, experimental. LMS is a stateful hash-based signature, not ML-DSA or SLH-DSA.[^5]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Limited ML-DSA-87 at the driver dispatch layer; the 1.3.0 notes list it, a maintainer comment says "As of TF-PSA-Crypto 1.2.0", the 1.2.0 notes do not mention it | 1.2.0 or 1.3.0 | 2026-07-07 or 2026-11-16 | `pkg:github/Mbed-TLS/TF-PSA-Crypto@tf-psa-crypto-1.3.0` |[^2][^7] |
| Latest Mbed TLS release; no post-quantum entry in the notes | 4.3.0 | 2026-11-16 | `pkg:generic/mbedtls@4.3.0` |[^1] |

No release has ML-KEM, a post-quantum TLS group or an ML-DSA certificate in TLS or X.509.

## Configuration

- Enable (only driver-layer ML-DSA-87, compile time in TF-PSA-Crypto configuration; not reachable through the PSA API or TLS; no post-quantum key agreement setting):[^2][^5]

```
#define TF_PSA_CRYPTO_PQCP_MLDSA_ENABLED
#define TF_PSA_CRYPTO_PQCP_MLDSA_87_ENABLED
```

- Disable classical: `mbedtls_ssl_conf_groups()` takes "a list of allowed groups ordered by preference", all classical; build-time options not checked.[^3]

## Vendor commitments

Roadmap "very rough estimates ... and therefore can change"; maintainer statements:[^8]

- 2024-11-26: "Adding post quantum crypto is on our roadmap but we don't have any timelines yet."[^6]
- 2026-05-25: "We're currently integrating mldsa-native and then we'll integrate mlkem-native ... I hope we can get MLDSA at the PSA API layer in Q3, but that's only a hope, not a commitment."[^6]
- 2026-07-20: "We don't know yet in what order we'll do things (ML-DSA API vs ML-KEM, general-purpose API vs optimizations of embedded use cases), and we don't know when."[^7]
- 2026-08-04: "So we won't be working on the MLDSA API layer this quarter."[^6]

## Open work

Checked 2026-12-05.

- Mbed TLS issue 9803 (2024-11-26, open): "Any plans to support ML-DSA and ML-KEM?".[^6]
- Mbed TLS issue 11041 (2026-11-02): "Wire the PSA ML DSA driver into TLS 1.3 and X.509 signature verification".[^9]
- TF-PSA-Crypto issues, all open: 637 (pure ML-DSA-87 in the PSA API), 631 (ML-DSA-44 and ML-DSA-65), 632 (provide them without ML-DSA-87).[^10]
- TF-PSA-Crypto pull requests, open, not drafts: 912 (ML-DSA-87 public key support, 2026-09-21), 979 (key pair support, 2026-11-13), 1009 (key generation and derivation, 2026-11-27).[^11]

## References

[^1]: Mbed TLS releases, mbedtls-4.3.0 and mbedtls-4.2.0 (release notes). https://github.com/Mbed-TLS/mbedtls/releases (accessed 2026-12-05)
[^2]: TF-PSA-Crypto release tf-psa-crypto-1.3.0, 2026-11-16. https://github.com/Mbed-TLS/TF-PSA-Crypto/releases/tag/tf-psa-crypto-1.3.0 (accessed 2026-12-05)
[^3]: Mbed TLS `include/mbedtls/ssl.h` at commit ae4c2b2 (`MBEDTLS_SSL_IANA_TLS_GROUPS_INFO`, `mbedtls_ssl_conf_groups`). https://github.com/Mbed-TLS/mbedtls/blob/ae4c2b2532fee699f4b2d24011b87fc275e5f2de/include/mbedtls/ssl.h (accessed 2026-12-05)
[^4]: Mbed TLS repository code search for "mlkem", zero results, run through the GitHub search API. https://github.com/Mbed-TLS/mbedtls (accessed 2026-12-05)
[^5]: TF-PSA-Crypto `include/psa/crypto_config.h` at commit 4f3a7b3. https://github.com/Mbed-TLS/TF-PSA-Crypto/blob/4f3a7b3d8585eae8b56cecaea39e6aa5bdfd95a6/include/psa/crypto_config.h (accessed 2026-12-05)
[^6]: Mbed TLS issue 9803, "Any plans to support ML-DSA and ML-KEM?". https://github.com/Mbed-TLS/mbedtls/issues/9803 (accessed 2026-12-05)
[^7]: Mbed TLS issue 10834, "Support for ML-DSA ML-KEM Post-Quantum Crypto", comment of 2026-07-20, closed. https://github.com/Mbed-TLS/mbedtls/issues/10834 (accessed 2026-12-05)
[^8]: Mbed TLS roadmap. https://mbed-tls.readthedocs.io/en/latest/project/roadmap/ (accessed 2026-12-05)
[^9]: Mbed TLS issue 11041. https://github.com/Mbed-TLS/mbedtls/issues/11041 (accessed 2026-12-05)
[^10]: TF-PSA-Crypto issues 631, 632 and 637. https://github.com/Mbed-TLS/TF-PSA-Crypto/issues/637 (accessed 2026-12-05)
[^11]: TF-PSA-Crypto pull requests 912, 979 and 1009. https://github.com/Mbed-TLS/TF-PSA-Crypto/pull/912 (accessed 2026-12-05)
