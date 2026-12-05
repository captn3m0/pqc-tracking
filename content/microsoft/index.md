---
title: Microsoft
description: Windows, Azure and .NET post-quantum support, and Microsoft's Quantum Safe Program target of 2029.
vendor: Microsoft
website: https://learn.microsoft.com/en-us/security/saf/foundations/post-quantum-cryptography-readiness
---

[Microsoft's post-quantum readiness guidance](https://learn.microsoft.com/en-us/security/saf/foundations/post-quantum-cryptography-readiness) covers its operating system, developer platform and cloud, which are Windows, .NET and Azure.

Windows Schannel has hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/), [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/), but [they are not enabled by default](https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later). Azure Front Door has hybrid groups as the default for client connections, [announced 2026-11-06](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081). [ML-DSA](/algorithms/ml-dsa/) is available in [Windows CNG and .NET 10](https://techcommunity.microsoft.com/blog/microsoft-security-blog/post-quantum-cryptography-apis-now-generally-available-on-microsoft-platforms/4469093) and [Active Directory Certificate Services](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/post-quantum-cryptography-overview). A Windows administrator can disable classical groups by editing the group list, and Azure Front Door customers can do it through a custom key exchange policy. Microsoft's stated goal is ["to transition products and services to PQC by 2029"](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/security/July-2026-SFI-Progress-Report.pdf).

{: .target }
> 2029: Microsoft's goal "is to transition products and services to PQC by 2029".

## Quantum Safe Program

- July 2026 SFI progress report: "Microsoft is bringing its quantum-safe timeline forward"; early capabilities are being integrated in "operating systems, TLS implementations, and key management services", with Azure Key Vault Managed HSM ["underway"](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/security/July-2026-SFI-Progress-Report.pdf).
- The earlier timeline and the 2026-06-30 post that moved it are on microsoft.com pages that refused the request on 2026-12-05; not cited.
- 2025-11-12: PQC in Active Directory Certificate Services ["targeted for early 2026"](https://techcommunity.microsoft.com/blog/microsoft-security-blog/post-quantum-cryptography-apis-now-generally-available-on-microsoft-platforms/4469093); ML-DSA issuance in AD CS was [generally available as of May 2026](https://techcommunity.microsoft.com/blog/microsoft-security-blog/new-windows-features-to-secure-today%E2%80%99s-data-in-a-post-quantum-world/4523370).
- 2026-06-02: progress "this year, with additional advancements planned for 2027", across IPsec, Wi-Fi, Kerberos, Windows Hello, BitLocker and signing.
- 2026-11-17: ["exploring MTC support in Windows"](https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619), see [Merkle Tree Certificates](/algorithms/merkle-tree-certificates/).

- Microsoft posts technical updates on its Post Quantum Crypto Tech Blog, [nine posts from 2026-06-23 to 2026-12-04](https://techcommunity.microsoft.com/category/microsoft-security/blog/post-quantum-crypto-tech-blog). The latest covers browsers: Edge 131 and later has hybrid key agreement default from its own TLS stack, [independent of Schannel](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/browsers-and-post-quantum-cryptography/4579454).

## Map

| Area | Key agreement | Signature | Page |
|---|---|---|---|
| Windows Schannel TLS | hybrid and pure ML-KEM groups, available | {green}ML-DSA authentication, available from the 2026-10 update | [Windows](/microsoft/windows/) |
| Windows CNG, AD CS, SymCrypt | {green}ML-KEM-512/768/1024 | {green}ML-DSA-44/65/87 | [Windows](/microsoft/windows/) |
| Azure Front Door, App Service | hybrid, default | classical certificates | [Azure](/microsoft/azure/) |
| Key Vault | no ML-KEM key type documented | no ML-DSA key type documented | [Azure](/microsoft/azure/) |
| .NET 10 | {green}`MLKem` class | {green}`MLDsa`, `SlhDsa` classes | [.NET](/microsoft/dotnet/) |
| Azure DevOps SSH | none documented | {grey}see page | [Azure DevOps SSH](/microsoft/azure-devops/) |

## Vendor commitments

- 2026-07 (SFI report): [PQC for products and services by 2029](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/security/July-2026-SFI-Progress-Report.pdf).
- 2026-06-02: AD CS ML-KEM and composite support ["planned later this year"](https://techcommunity.microsoft.com/blog/microsoft-security-blog/new-windows-features-to-secure-today%E2%80%99s-data-in-a-post-quantum-world/4523370).
