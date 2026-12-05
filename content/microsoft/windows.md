---
title: Windows and SymCrypt
description: SymCrypt, CNG, Schannel TLS hybrid key agreement and Active Directory Certificate Services in Windows 11 and Windows Server 2025.
vendor: Microsoft
website: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
purl: pkg:github/microsoft/symcrypt
reviewed: 2026-12-05
---

Windows is the TLS server and client through Schannel, the issuer through Active Directory Certificate Services (AD CS), and the library host through CNG. SymCrypt is the cryptographic library underneath.[^1] Applications on top, such as [.NET](/microsoft/dotnet/), inherit what is enabled here.

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) in Schannel for [TLS 1.3](/protocols/tls-1.3/). Available, not default.[^2][^3]
- Pure `MLKEM768` and `MLKEM1024` groups and ML-DSA TLS authentication were added in Schannel; Microsoft dates them to the 2026-10 update.[^4][^5]
- CNG and SymCrypt carry [ML-KEM](/algorithms/ml-kem/) and [ML-DSA](/algorithms/ml-dsa/), generally available since 2025-11.[^6]
- AD CS issues ML-DSA certificates on new CAs since 2026-05; ML-KEM and composite certificates are "Planned".[^7]
- Classical groups can be removed from the Schannel group list by an administrator; the setting is system-wide.[^2][^8]

## Cryptographic operations

### Schannel TLS key agreement

Schannel is both client and server. Defaults for Windows 11 24H2 and later: `curve25519`, `nistP256`, `nistP384`, in that order. Supported but not enabled by default: `x25519_mlkem768`, `secp256r1_mlkem768`, `secp384r1_mlkem1024`, `mlkem512`, `mlkem768`, `mlkem1024`, and other classical curves. All six ML-KEM groups are TLS 1.3 only and listed "No" for the legacy FIPS mode column.[^2] Microsoft says: "Earlier versions of TLS, including TLS 1.0, TLS 1.1, and TLS 1.2, do not and will not support post-quantum key establishment."[^3] The first three ML-KEM groups are hybrid; the `mlkem*` groups are pure ML-KEM. The authentication certificate stays classical unless an ML-DSA certificate is deployed.[^3]

If one side lacks support, "the connection may still succeed using another mutually supported TLS 1.3 key establishment group, for example X25519, but it will not use hybrid PQC protection".[^3] Remote Desktop and Kestrel on Schannel use the same setting.[^8][^9]

### Schannel authentication

The protocol profile document records "ML-DSA certificate authentication and signature schemes (MLDSA-44, MLDSA-65, and MLDSA-87)" in TLS 1.3, dated 2026-09-08, and "ML-KEM key exchange and ML-DSA authentication in TLS 1.3 on Windows Server 2025", dated 2026-09-28.[^4] Microsoft wrote on 2026-11-17: "With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication."[^5] Microsoft says a classical server certificate with hybrid key agreement is by design.[^3]

### CNG and SymCrypt

CNG exposes ML-KEM (parameter sets 512, 768, 1024) through `BCRYPT_MLKEM_ALG_HANDLE` and ML-DSA (44, 65, 87).[^6][^10] Composite ML-KEM and composite ML-DSA follow IETF drafts, with ECDSA or ECDHE as the classical part.[^7] SymCrypt also implements stateful hash-based signatures LMS and XMSS.[^11]

### Active Directory Certificate Services

AD CS is the issuer. ML-DSA-44, ML-DSA-65 and ML-DSA-87 are "Available (Phase 1)"; ML-KEM, composite ML-DSA and composite ML-KEM are "Planned (Phase 2)".[^7] Requirements: CNG key storage providers only, Windows Server 2025 with KB5087539 (2026-05) or later, clients on Windows 11 24H2 or 25H2 with KB5067036 or later.[^12] "PQC support requires newly deployed CAs (as existing CAs cannot be upgraded in place)".[^13]

## Versions

| Change | Version or date | Package URL or build | Source |
|---|---|---|---|
| ML-KEM per final FIPS 203 in SymCrypt | 103.5.0 | `pkg:github/microsoft/symcrypt@103.5.0` |[^11] |
| ML-DSA in SymCrypt | 103.7.0 | `pkg:github/microsoft/symcrypt@103.7.0` |[^11] |
| Composite ML-KEM, composite ML-DSA | 103.11.0, 103.12.0 | `pkg:github/microsoft/symcrypt@103.12.0` |[^11] |
| Rust ML-KEM in SymCrypt | 103.13.0 | `pkg:github/microsoft/symcrypt@103.13.0` |[^11] |
| Hybrid TLS on Linux through SymCrypt-OpenSSL | 1.9.0, 2025-05-19 | `pkg:github/microsoft/symcrypt-openssl@1.9.0` |[^14] |
| ML-KEM and ML-DSA in CNG, Windows Insider | 2025-05-19, Canary build 27852 and higher | none |[^14] |
| ML-KEM and ML-DSA in CNG, general availability | 2025-11 | Windows Server 2025, Windows 11 24H2 and 25H2 |[^6] |
| ML-DSA in AD CS | 2026-05 | KB5087539 |[^7][^12] |
| Hybrid TLS groups in Schannel | 2026-07-14 | Windows 11 24H2 and 25H2 KB5089573, 26H1 KB5095091, Server 2025 KB5099536 (build 26100.33158) |[^3] |
| Composite algorithms in CNG | 2026-07-14 | Windows 11 KB5095093, Server 2025 KB5099536 |[^7] |
| Pure ML-KEM and ML-DSA in TLS | 2026-10 update | Windows 11 24H2 and later, Server 2025 |[^5] |

The FAQ also names the preview KB5120998 (2026-08-27) for an ML-KEM-only Schannel update; the KB page itself could not be fetched.[^3]

## Configuration

### Enabling PQC

From an elevated PowerShell prompt:[^3]

```
Enable-TlsEccCurve -Name "X25519_MLKEM768" -Position 0
```

"Note that -Position 0 is important". Group Policy "ECC Curve Order" under Computer Configuration, Administrative Templates, Network, SSL Configuration Settings, or MDM can set the list instead; "Group Policy will override this setting".[^2][^3] No restart of the service is needed; the order is read at connection time.[^8]

### Disabling classical algorithms

An administrator sets the group list. The RDP post shows a server listing two hybrid groups and three classical ones, and says "You could drop the bottom three, but you may get regressions until more services adopt PQC", and that the ordering "affects all services on the system".[^8] Clients without TLS 1.3 and ML-KEM cannot then connect. No per-application group setting is documented for Schannel (checked 2026-12-05).

## Vendor commitments

- 2025-11-12: "SymCrypt will continue to incorporate additional quantum-resistant algorithms" and PQC for TLS "proceeding in alignment with IETF standards".[^6]
- 2026-06-02: IPsec, Wi-Fi, Kerberos, Windows Hello, BitLocker, firmware and software signing on the roadmap; "additional advancements planned for 2027".[^7]
- Superseded: the 2026-06-02 text said TLS hybrid exchange "will become generally available ... in the coming months"; Microsoft's 2026-07-14 update says it is available.[^7]

## References

[^1]: Microsoft SymCrypt README. https://raw.githubusercontent.com/microsoft/SymCrypt/286762b7730e2b780678f5ab11fef2b1bad639e0/README.md (accessed 2026-12-05)
[^2]: Microsoft Learn, "TLS Supported Groups in Windows 11 versions 24H2, Windows Server 2025, and later", last updated 2026-05-29. https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later (accessed 2026-12-05). The page's banner still describes the groups as Insider Preview.
[^3]: Microsoft Community Hub, "Windows, TLS 1.3 and Post Quantum Crypto FAQ", 2026-09-14. https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/windows-tls-1-3-and-post-quantum-crypto-faq/4556389 (accessed 2026-12-05)
[^4]: Microsoft Learn, "[MS-WINPROTLP]: What's New and Changed", entries for [MS-TLSP]. https://learn.microsoft.com/en-us/openspecs/windows_protocols/MS-WINPROTLP/e168a474-7de2-421c-b460-91adf87692a3 (accessed 2026-12-05)
[^5]: Microsoft Community Hub, "Preparing for a Post-Quantum Future with TLS in Windows", 2026-11-17. https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619 (accessed 2026-12-05)
[^6]: Microsoft Community Hub, "Post-Quantum Cryptography APIs Now Generally Available on Microsoft Platforms", 2025-11-12. https://techcommunity.microsoft.com/blog/microsoft-security-blog/post-quantum-cryptography-apis-now-generally-available-on-microsoft-platforms/4469093 (accessed 2026-12-05)
[^7]: Microsoft Community Hub, "New Windows Features to Secure Today's Data in a Post-Quantum World", 2026-06-02, updated 2026-07-14. https://techcommunity.microsoft.com/blog/microsoft-security-blog/new-windows-features-to-secure-today%E2%80%99s-data-in-a-post-quantum-world/4523370 (accessed 2026-12-05)
[^8]: Microsoft Community Hub, "Remote Desktop Protocol and PQC TLS 1.3 Hybrid", 2026-10-05. https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/remote-desktop-protocol-and-pqc-tls-1-3-hybrid/4562178 (accessed 2026-12-05)
[^9]: Microsoft Community Hub, "ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography", 2026-07-14. https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649 (accessed 2026-12-05)
[^10]: Microsoft Learn, "Using ML-KEM with CNG for Key Exchange". https://learn.microsoft.com/en-us/windows/win32/seccng/cng-mlkem-examples (accessed 2026-12-05)
[^11]: SymCrypt CHANGELOG at commit 286762b (tag v103.13.0). https://github.com/microsoft/SymCrypt/blob/286762b7730e2b780678f5ab11fef2b1bad639e0/CHANGELOG.md (accessed 2026-12-05)
[^12]: Microsoft Learn, "Post-Quantum Cryptography in AD CS overview", last updated 2026-05-20. https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/post-quantum-cryptography-overview (accessed 2026-12-05)
[^13]: Same as [^7], AD CS section.
[^14]: Microsoft Community Hub, "Post-Quantum Cryptography Comes to Windows Insiders and Linux", 2025-05-19. https://techcommunity.microsoft.com/blog/microsoft-security-blog/post-quantum-cryptography-comes-to-windows-insiders-and-linux/4413803 (accessed 2026-12-05)
