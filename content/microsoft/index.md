---
title: Microsoft
description: Windows, Azure and .NET post-quantum support, and Microsoft's Quantum Safe Program target of 2029.
vendor: Microsoft
website: https://learn.microsoft.com/en-us/security/saf/foundations/post-quantum-cryptography-readiness
reviewed: 2026-12-05
---

Microsoft ships post-quantum algorithms in its core crypto library SymCrypt, exposes them in Windows CNG and .NET, and has added hybrid TLS key agreement to Windows Schannel and to some Azure services. This page holds the company programme and a map. Each area has its own page at the end.

## Summary

- Key agreement: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) are available in Windows Schannel but not enabled by default.[^1][^2]
- Azure Front Door has hybrid groups default for client connections, announced 2026-11-06.[^3]
- Signature: [ML-DSA](/algorithms/ml-dsa/) is available in Windows CNG, .NET 10 and Active Directory Certificate Services.[^4][^5]
- Microsoft's stated goal is "to transition products and services to PQC by 2029".[^6]
- Classical groups can be disabled by a Windows administrator by editing the group list, and by Azure Front Door customers through a custom key exchange policy.[^1][^3]

## Quantum Safe Program

The July 2026 progress report of Microsoft's Secure Future Initiative says: "Microsoft is bringing its quantum-safe timeline forward", and "The goal is to transition products and services to PQC by 2029." It also lists "operating systems, TLS implementations, and key management services" as platforms where early capabilities are being integrated, naming Azure Key Vault Managed HSM as "underway".[^6]

The program's earlier timeline, and the 2026-06-30 post that moved it, are on microsoft.com pages that refused the request on 2026-12-05; they are not cited here.

On 2025-11-12 Microsoft wrote that PQC in Active Directory Certificate Services was "targeted for early 2026".[^4] A later post says ML-DSA issuance in AD CS was generally available as of May 2026.[^7]

The 2026-06-02 post says progress will come "this year, with additional advancements planned for 2027", across IPsec, Wi-Fi, Kerberos, Windows Hello, BitLocker and signing.[^7] On 2026-11-17 Microsoft wrote it is "exploring MTC support in Windows", see [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/).[^8]

## Map

| Area | Key agreement | Signature | Page |
|---|---|---|---|
| Windows Schannel TLS | hybrid and pure ML-KEM groups, available | ML-DSA authentication, available from the 2026-10 update | [Windows](/microsoft/windows/) |
| Windows CNG, AD CS, SymCrypt | ML-KEM-512/768/1024 | ML-DSA-44/65/87 | [Windows](/microsoft/windows/) |
| Azure Front Door, App Service | hybrid, default | classical certificates | [Azure](/microsoft/azure/) |
| Key Vault | no ML-KEM key type documented | no ML-DSA key type documented | [Azure](/microsoft/azure/) |
| .NET 10 | `MLKem` class | `MLDsa`, `SlhDsa` classes | [.NET](/microsoft/dotnet/) |

## Vendor commitments

- 2026-07 (SFI report): PQC for products and services by 2029.[^6]
- 2026-06-02: AD CS ML-KEM and composite support "planned later this year".[^7]

## References

[^1]: Microsoft Learn, "TLS Supported Groups in Windows 11 versions 24H2, Windows Server 2025, and later", last updated 2026-05-29. https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later (accessed 2026-12-05)
[^2]: Microsoft Community Hub, "Windows, TLS 1.3 and Post Quantum Crypto FAQ", 2026-09-14. https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/windows-tls-1-3-and-post-quantum-crypto-faq/4556389 (accessed 2026-12-05)
[^3]: Microsoft Community Hub, "Azure Front Door now Supports Post-Quantum Resilient Hybrid TLS 1.3", 2026-11-06. https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081 (accessed 2026-12-05)
[^4]: Microsoft Community Hub, "Post-Quantum Cryptography APIs Now Generally Available on Microsoft Platforms", 2025-11-12. https://techcommunity.microsoft.com/blog/microsoft-security-blog/post-quantum-cryptography-apis-now-generally-available-on-microsoft-platforms/4469093 (accessed 2026-12-05)
[^5]: Microsoft Learn, "Post-Quantum Cryptography in AD CS overview", last updated 2026-05-20. https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/post-quantum-cryptography-overview (accessed 2026-12-05)
[^6]: Microsoft, "Secure Future Initiative July 2026 progress report" (PDF). https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/security/July-2026-SFI-Progress-Report.pdf (accessed 2026-12-05)
[^7]: Microsoft Community Hub, "New Windows Features to Secure Today's Data in a Post-Quantum World", 2026-06-02, updated 2026-07-14. https://techcommunity.microsoft.com/blog/microsoft-security-blog/new-windows-features-to-secure-today%E2%80%99s-data-in-a-post-quantum-world/4523370 (accessed 2026-12-05)
[^8]: Microsoft Community Hub, "Preparing for a Post-Quantum Future with TLS in Windows", 2026-11-17. https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619 (accessed 2026-12-05)
