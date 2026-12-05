---
title: BoringSSL
description: Google's fork of OpenSSL, used in Chrome, Android and other software that bundles it.
vendor: Google
website: https://boringssl.googlesource.com/boringssl/
purl: pkg:github/google/boringssl
reviewed: 2026-12-05
---

BoringSSL is the TLS library in Chrome, Chromium and Android. Its README says it "is not intended for general use, as OpenSSL is", and that "programs ship their own copies of BoringSSL when they use it".[^1] There are no numbered releases to track: each program that embeds BoringSSL has whichever commit it was built with.

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is first in the **default** group list at the commit checked.
- The pure post-quantum group `MLKEM1024` is **available** and not in the default list.
- Authentication: the header defines TLS signature algorithm identifiers for [ML-DSA](/algorithms/ml-dsa/)-44, -65 and -87. This page has not checked how they are enabled (2026-12-05).
- Classical groups **can be disabled** by the embedding program through the group list API. An end user can only do so if that program exposes a setting.
- Because there are no versions, the page describes one commit: `28b35f3`, the head of the main branch on 2026-12-04.

## Cryptographic operations

### TLS key agreement

BoringSSL acts as client or server inside the program that embeds it. The groups it knows are defined as [2]:

```
#define SSL_GROUP_SECP256R1 23
#define SSL_GROUP_SECP384R1 24
#define SSL_GROUP_SECP521R1 25
#define SSL_GROUP_X25519 29
#define SSL_GROUP_X25519_MLKEM768 0x11ec
#define SSL_GROUP_MLKEM1024 0x0202
```

The default list, used when the program sets none, is `X25519MLKEM768`, `X25519`, `P-256`, `P-384`, in that order.[^3]

The hybrid NIST-curve groups [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) are not among the defined groups at this commit.[^2]

### TLS authentication

The header defines `SSL_SIGN_ML_DSA_44` (0x0904), `SSL_SIGN_ML_DSA_65` (0x0905) and `SSL_SIGN_ML_DSA_87` (0x0906).[^4] Whether a given program accepts or presents ML-DSA certificates is decided by that program.

## Versions

BoringSSL has no release versions. To find out what a program supports, find the BoringSSL commit it bundles. This page has not traced which commit first added each group.

## Configuration

### Enabling PQC

None at the library level: the default list starts with the hybrid group. A program that sets its own list must include it.

### Disabling classical algorithms

The embedding program sets the group list with `SSL_CTX_set1_group_ids` or `SSL_set1_group_ids`. "Each element of group_ids should be a unique one of the SSL_GROUP_* constants. If group_ids is empty, a default list will be set instead."[^2] Passing only `SSL_GROUP_X25519_MLKEM768` (and optionally `SSL_GROUP_MLKEM1024`) removes the classical groups. Peers that support neither fail the handshake.

There is no configuration file or environment variable.

## References

[^1]: BoringSSL README at commit 28b35f3. https://github.com/google/boringssl/blob/28b35f3b3e55ea27a855a513bfe68bace2d56d66/README.md (accessed 2026-12-05)
[^2]: BoringSSL, `include/openssl/ssl.h`, group constants and `SSL_CTX_set1_group_ids`, at commit 28b35f3. https://github.com/google/boringssl/blob/28b35f3b3e55ea27a855a513bfe68bace2d56d66/include/openssl/ssl.h#L2717-L2738 (accessed 2026-12-05)
[^3]: BoringSSL, `ssl/ssl_key_share.cc`, `DefaultSupportedGroupIds`, at commit 28b35f3. https://github.com/google/boringssl/blob/28b35f3b3e55ea27a855a513bfe68bace2d56d66/ssl/ssl_key_share.cc#L364-L372 (accessed 2026-12-05)
[^4]: BoringSSL, `include/openssl/ssl.h`, signature algorithm constants, at commit 28b35f3. https://github.com/google/boringssl/blob/28b35f3b3e55ea27a855a513bfe68bace2d56d66/include/openssl/ssl.h#L1228-L1230 (accessed 2026-12-05)
