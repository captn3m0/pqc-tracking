---
title: Windows and SymCrypt
description: SymCrypt, CNG, Schannel TLS hybrid key agreement and Active Directory Certificate Services in Windows 11 and Windows Server 2025.
vendor: Microsoft
website: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
purl: pkg:github/microsoft/symcrypt
---

[Windows](https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later) provides TLS to applications through Schannel and cryptographic primitives through CNG and SymCrypt, and issues certificates through Active Directory Certificate Services (AD CS).

Schannel offers hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) for [TLS 1.3](/protocols/tls-1.3/), [available but not default](https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later). Pure `MLKEM768` and `MLKEM1024` groups and ML-DSA TLS authentication were added to Schannel, [dated to the 2026-10 update](https://learn.microsoft.com/en-us/openspecs/windows_protocols/MS-WINPROTLP/e168a474-7de2-421c-b460-91adf87692a3). CNG and SymCrypt carry [ML-KEM](/algorithms/ml-kem/) and [ML-DSA](/algorithms/ml-dsa/), [generally available since 2025-11](https://techcommunity.microsoft.com/blog/microsoft-security-blog/post-quantum-cryptography-apis-now-generally-available-on-microsoft-platforms/4469093). AD CS issues ML-DSA certificates on new CAs since 2026-05, and ML-KEM and composite certificates are ["Planned"](https://techcommunity.microsoft.com/blog/microsoft-security-blog/new-windows-features-to-secure-today%E2%80%99s-data-in-a-post-quantum-world/4523370). An administrator can remove classical [groups from the system-wide Schannel group list](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/remote-desktop-protocol-and-pqc-tls-1-3-hybrid/4562178).

{: .guidance }
> Run `Enable-TlsEccCurve -Name "X25519_MLKEM768" -Position 0` from an elevated [PowerShell prompt to enable hybrid key agreement](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/windows-tls-1-3-and-post-quantum-crypto-faq/4556389).

## Cryptographic operations

- Schannel is client and server. Defaults on Windows 11 24H2 and later: `curve25519`, `nistP256`, `nistP384`. Supported, not default: `x25519_mlkem768`, `secp256r1_mlkem768`, `secp384r1_mlkem1024`, `mlkem512`, `mlkem768`, `mlkem1024`, and other classical curves. All [six ML-KEM groups are TLS 1.3 only](https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later). The first three are hybrid; [`mlkem*` are pure](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/windows-tls-1-3-and-post-quantum-crypto-faq/4556389).
- "Earlier versions of TLS, including TLS 1.0, TLS 1.1, and TLS 1.2, do not and will not support post-quantum key establishment."
- If one side lacks support, "the connection may still succeed using another mutually supported TLS 1.3 key establishment group, for example X25519, but it will not use hybrid PQC protection". [Remote Desktop and Kestrel on Schannel use the same setting](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/remote-desktop-protocol-and-pqc-tls-1-3-hybrid/4562178).
- Browsers do not depend on Schannel: Microsoft Edge 131 and later uses "Chromium networking and browser-shipped cryptography" and has hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) key agreement default, while PowerShell on a default Windows 11 install negotiated `X25519` until `x25519_mlkem768` was enabled ([2026-12-04](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/browsers-and-post-quantum-cryptography/4579454)).
- Authentication stays classical unless an ML-DSA certificate is deployed; a classical server certificate with hybrid key agreement is by design.
- MS-TLSP records "ML-DSA certificate authentication and signature schemes (MLDSA-44, MLDSA-65, and MLDSA-87)" in TLS 1.3 (2026-09-08) and "ML-KEM key exchange and ML-DSA authentication in TLS 1.3 on Windows Server 2025" ([2026-09-28](https://learn.microsoft.com/en-us/openspecs/windows_protocols/MS-WINPROTLP/e168a474-7de2-421c-b460-91adf87692a3)). 2026-11-17: ["With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication."](https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619)
- [SymCrypt is the cryptographic library underneath CNG](https://raw.githubusercontent.com/microsoft/SymCrypt/286762b7730e2b780678f5ab11fef2b1bad639e0/README.md). CNG exposes ML-KEM (512, 768, 1024) through `BCRYPT_MLKEM_ALG_HANDLE` and ML-DSA ([44, 65, 87](https://techcommunity.microsoft.com/blog/microsoft-security-blog/post-quantum-cryptography-apis-now-generally-available-on-microsoft-platforms/4469093)). Composite ML-KEM and ML-DSA follow IETF drafts, with [ECDSA or ECDHE as the classical part](https://techcommunity.microsoft.com/blog/microsoft-security-blog/new-windows-features-to-secure-today%E2%80%99s-data-in-a-post-quantum-world/4523370). [SymCrypt also implements LMS and XMSS](https://github.com/microsoft/SymCrypt/blob/286762b7730e2b780678f5ab11fef2b1bad639e0/CHANGELOG.md).
- AD CS is the issuer: ML-DSA-44/65/87 "Available (Phase 1)"; ML-KEM, composite ML-DSA, composite ML-KEM "Planned (Phase 2)". Needs CNG key storage providers, Server 2025 with KB5087539 (2026-05) or later, clients on Windows 11 [24H2 or 25H2 with KB5067036 or later](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/post-quantum-cryptography-overview). "PQC support requires newly deployed CAs (as existing CAs cannot be upgraded in place)".

## Versions

| Change | Version or date | Package URL or build | Source |
|---|---|---|---|
| ML-KEM per final FIPS 203 in SymCrypt | 103.5.0 | `pkg:github/microsoft/symcrypt@103.5.0` | [release notes](https://github.com/microsoft/SymCrypt/blob/286762b7730e2b780678f5ab11fef2b1bad639e0/CHANGELOG.md) |
| ML-DSA in SymCrypt | 103.7.0 | `pkg:github/microsoft/symcrypt@103.7.0` | [release notes](https://github.com/microsoft/SymCrypt/blob/286762b7730e2b780678f5ab11fef2b1bad639e0/CHANGELOG.md) |
| Composite ML-KEM, composite ML-DSA | 103.11.0, 103.12.0 | `pkg:github/microsoft/symcrypt@103.12.0` | [release notes](https://github.com/microsoft/SymCrypt/blob/286762b7730e2b780678f5ab11fef2b1bad639e0/CHANGELOG.md) |
| Rust ML-KEM in SymCrypt | 103.13.0 | `pkg:github/microsoft/symcrypt@103.13.0` | [release notes](https://github.com/microsoft/SymCrypt/blob/286762b7730e2b780678f5ab11fef2b1bad639e0/CHANGELOG.md) |
| Hybrid TLS on Linux through SymCrypt-OpenSSL | 1.9.0, 2025-05-19 | `pkg:github/microsoft/symcrypt-openssl@1.9.0` | [announcement](https://techcommunity.microsoft.com/blog/microsoft-security-blog/post-quantum-cryptography-comes-to-windows-insiders-and-linux/4413803) |
| ML-KEM and ML-DSA in CNG, Windows Insider | 2025-05-19, Canary build 27852 and higher | n/a | [announcement](https://techcommunity.microsoft.com/blog/microsoft-security-blog/post-quantum-cryptography-comes-to-windows-insiders-and-linux/4413803) |
| ML-KEM and ML-DSA in CNG, general availability | 2025-11 | Windows Server 2025, Windows 11 24H2 and 25H2 | [announcement](https://techcommunity.microsoft.com/blog/microsoft-security-blog/post-quantum-cryptography-apis-now-generally-available-on-microsoft-platforms/4469093) |
| ML-DSA in AD CS | 2026-05 | KB5087539 | [announcement](https://techcommunity.microsoft.com/blog/microsoft-security-blog/new-windows-features-to-secure-today%E2%80%99s-data-in-a-post-quantum-world/4523370) |
| Hybrid TLS groups in Schannel | 2026-07-14 | Windows 11 24H2 and 25H2 KB5089573, 26H1 KB5095091, Server 2025 KB5099536 (build 26100.33158) | [announcement](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/windows-tls-1-3-and-post-quantum-crypto-faq/4556389) |
| Composite algorithms in CNG | 2026-07-14 | Windows 11 KB5095093, Server 2025 KB5099536 | [announcement](https://techcommunity.microsoft.com/blog/microsoft-security-blog/new-windows-features-to-secure-today%E2%80%99s-data-in-a-post-quantum-world/4523370) |
| Pure ML-KEM and ML-DSA in TLS | 2026-10 update | Windows 11 24H2 and later, Server 2025 | [announcement](https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619) |

- The FAQ also names preview KB5120998 (2026-08-27) for an ML-KEM-only Schannel update; the [KB page could not be fetched](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/windows-tls-1-3-and-post-quantum-crypto-faq/4556389).

## Configuration

- Note "-Position 0 is important". Group Policy "ECC Curve Order" (Computer Configuration, Administrative Templates, Network, SSL Configuration Settings) or MDM can set the list instead; ["Group Policy will override this setting"](https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later). [No service restart is needed](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/remote-desktop-protocol-and-pqc-tls-1-3-hybrid/4562178).
- Disabling classical: the RDP post shows a server with two hybrid and three classical groups: "You could drop the bottom three, but you may get regressions until more services adopt PQC"; ordering "affects all services on the system". Clients without TLS 1.3 and ML-KEM then cannot connect. No per-application group setting is documented for Schannel.

## Vendor commitments

- 2025-11-12: "SymCrypt will continue to incorporate additional quantum-resistant algorithms"; PQC for TLS ["proceeding in alignment with IETF standards"](https://techcommunity.microsoft.com/blog/microsoft-security-blog/post-quantum-cryptography-apis-now-generally-available-on-microsoft-platforms/4469093).
- 2026-06-02: IPsec, Wi-Fi, Kerberos, Windows Hello, BitLocker, firmware and software signing on the roadmap; ["additional advancements planned for 2027"](https://techcommunity.microsoft.com/blog/microsoft-security-blog/new-windows-features-to-secure-today%E2%80%99s-data-in-a-post-quantum-world/4523370).
- Superseded: the 2026-06-02 text said TLS hybrid exchange "will become generally available ... in the coming months"; the 2026-07-14 update says it is available.
