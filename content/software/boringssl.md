---
title: BoringSSL
description: Google's fork of OpenSSL, used in Chrome, Android and other software that bundles it.
vendor: Google
website: https://boringssl.googlesource.com/boringssl/
purl: pkg:github/google/boringssl
---

[BoringSSL](https://boringssl.googlesource.com/boringssl/) is Google's fork of OpenSSL. It is used in Chrome, Android and other software that bundles it.

BoringSSL has no numbered releases, so each program embedding it has whichever commit it was built with. At commit `28b35f3` (main head on 2026-12-04) the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is first in the default [TLS 1.3](/protocols/tls-1.3/) group list.[^1][^3] The pure group `MLKEM1024` can be enabled but is not in the default list.[^2] The header defines TLS signature identifiers for [ML-DSA](/algorithms/ml-dsa/)-44, -65 and -87, and how they are switched on was not checked (2026-12-05).[^4] The embedding program can drop the classical groups through the group list API, and an end user can do so only if the program exposes a setting.[^2]

{: .guidance }
> To drop classical groups, the embedding program passes only `SSL_GROUP_X25519_MLKEM768` (and optionally `SSL_GROUP_MLKEM1024`) to `SSL_CTX_set1_group_ids`.[^2]

## Cryptographic operations

- **TLS key agreement**: client or server inside the embedding program. Groups defined:[^2]

```
#define SSL_GROUP_SECP256R1 23
#define SSL_GROUP_SECP384R1 24
#define SSL_GROUP_SECP521R1 25
#define SSL_GROUP_X25519 29
#define SSL_GROUP_X25519_MLKEM768 0x11ec
#define SSL_GROUP_MLKEM1024 0x0202
```

- Default list: `X25519MLKEM768`, `X25519`, `P-256`, `P-384`.[^3]
- [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) are not defined at this commit.[^2]
- **TLS authentication**: `SSL_SIGN_ML_DSA_44` (0x0904), `SSL_SIGN_ML_DSA_65` (0x0905), `SSL_SIGN_ML_DSA_87` (0x0906); acceptance of ML-DSA certificates is the program's decision.[^4]

## Versions

No release versions; which commit first added each group was not traced.

## Configuration

### Enabling PQC

None at library level; a program that sets its own list must include the hybrid group.

### Disabling classical algorithms

- `SSL_CTX_set1_group_ids` or `SSL_set1_group_ids`: "Each element of group_ids should be a unique one of the SSL_GROUP_* constants. If group_ids is empty, a default list will be set instead."[^2]
- Peers that support neither group fail the handshake. There is no configuration file or environment variable.

## References

[^1]: BoringSSL README at commit 28b35f3. https://github.com/google/boringssl/blob/28b35f3b3e55ea27a855a513bfe68bace2d56d66/README.md (accessed 2026-12-05)
[^2]: BoringSSL, `include/openssl/ssl.h`, group constants and `SSL_CTX_set1_group_ids`, at commit 28b35f3. https://github.com/google/boringssl/blob/28b35f3b3e55ea27a855a513bfe68bace2d56d66/include/openssl/ssl.h#L2717-L2738 (accessed 2026-12-05)
[^3]: BoringSSL, `ssl/ssl_key_share.cc`, `DefaultSupportedGroupIds`, at commit 28b35f3. https://github.com/google/boringssl/blob/28b35f3b3e55ea27a855a513bfe68bace2d56d66/ssl/ssl_key_share.cc#L364-L372 (accessed 2026-12-05)
[^4]: BoringSSL, `include/openssl/ssl.h`, signature algorithm constants, at commit 28b35f3. https://github.com/google/boringssl/blob/28b35f3b3e55ea27a855a513bfe68bace2d56d66/include/openssl/ssl.h#L1228-L1230 (accessed 2026-12-05)
