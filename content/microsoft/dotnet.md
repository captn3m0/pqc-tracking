---
title: .NET
description: ML-KEM, ML-DSA, SLH-DSA and composite ML-DSA classes in .NET 10, and how TLS behaves through the operating system.
vendor: Microsoft
website: https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/libraries
purl: pkg:github/dotnet/runtime
reviewed: 2026-12-05
---

.NET exposes post-quantum algorithms in `System.Security.Cryptography` and leaves TLS to the operating system library: Schannel on Windows, OpenSSL on Linux. Windows details are on [Windows and SymCrypt](/microsoft/windows/).

## Summary

- Algorithms in .NET 10: [ML-KEM](/algorithms/ml-kem/) (`MLKem`), [ML-DSA](/algorithms/ml-dsa/) (`MLDsa`), [SLH-DSA](/algorithms/slh-dsa/) (`SlhDsa`) and composite ML-DSA (`CompositeMLDsa`). Key encapsulation and signature; no hybrid TLS API.[^1][^2]
- Availability depends on the OS: OpenSSL 3.5 or newer, or Windows CNG with PQC support. Check `IsSupported`.[^2]
- SLH-DSA and composite ML-DSA are marked `[Experimental]` (diagnostic `SYSLIB5006`).[^1][^2]
- TLS key agreement: `SslStream` and Kestrel use the OS stack. On Windows Schannel the hybrid groups are available and not default.[^3]
- ML-DSA certificates can be used with `SslStream` on TLS 1.3 when the OS and the peer support them; ML-KEM certificates cannot be used for TLS.[^1]
- Disabling classical algorithms is done in the OS group list, not in .NET code (see Configuration).

## Cryptographic operations

### Key encapsulation

`MLKem` is the ML-KEM class from FIPS 203. `MLKem.GenerateKey(MLKemAlgorithm.MLKem768)` creates a key; `Encapsulate` and `Decapsulate` establish a shared secret.[^1][^2] This is pure ML-KEM; nothing in the .NET pages read combines it with a classical exchange.

### Signatures

`MLDsa` (FIPS 204) signs and verifies, including an externally computed mu and HashML-DSA ("PreHash") methods. `SlhDsa` implements FIPS 205. `CompositeMLDsa` follows an IETF draft (draft 8 at .NET 10 GA), implemented first for RSA variants.[^2] They plug into `CertificateRequest`, `SignedCms` and COSE signing.[^1]

### TLS through the OS

The Kestrel post on Schannel says the application code "makes no assertions about TLS protocol version, nor ciphersuites, nor groups" and the groups are configured outside the application.[^3] `CipherSuitesPolicy` works only on Linux; on Windows and macOS cipher suites "are governed by the OS".[^3] The pages read give no .NET API to choose TLS groups (checked 2026-12-05).

- Windows: Schannel groups need enabling, see [Windows](/microsoft/windows/).[^3]
- Linux: system OpenSSL; PQC algorithms need 3.5 or newer.[^1][^2] OpenSSL behaviour is on the [OpenSSL](/software/openssl/) page.
- macOS: .NET 10 adds client-side TLS 1.3 through Apple Network.framework as an opt-in (`System.Net.Security.UseNetworkFramework`); the documentation says nothing about post-quantum groups there (checked 2026-12-05).[^2] See [Apple](/apple/).

## Versions

| Change | Version or date | Package URL | Source |
|---|---|---|---|
| `MLKem`, `MLDsa`, `SlhDsa`, `CompositeMLDsa` | .NET 10, 2025-11 | `pkg:github/dotnet/runtime` |[^2][^4] |
| Windows CNG backing for these classes | Windows Server 2025 and Windows 11 24H2, 25H2, 2025-11 | none |[^4] |
| .NET Standard 2.0 access | reference a 10.0 version of `Microsoft.Bcl.Cryptography` | `pkg:nuget/Microsoft.Bcl.Cryptography` |[^1] |

The two sources disagree on `[Experimental]` for `MLDsa`: the .NET 10 what's-new page says `MLDsa`, `SlhDsa` and `CompositeMLDsa` are Experimental, while the .NET blog says the attribute was removed from the `MLKem` and `MLDsa` classes and remains on some methods.[^1][^2] The blog is not dated in the text read.

## Configuration

### Enabling PQC

Call the classes directly. For TLS, enable groups in the OS: on Windows `Enable-TlsEccCurve -Name "X25519_MLKEM768" -Position 0`.[^3]

### Disabling classical algorithms

Not a .NET setting. The group list belongs to Schannel or OpenSSL; `SslProtocols` can restrict protocol versions across platforms.[^3]

## Vendor commitments

None specific to .NET beyond Microsoft's [company target](/microsoft/) (checked 2026-12-05).

## References

[^1]: .NET Blog, "Post-Quantum Cryptography in .NET". https://devblogs.microsoft.com/dotnet/post-quantum-cryptography-in-dotnet/ (accessed 2026-12-05)
[^2]: Microsoft Learn, ".NET 10 libraries: what's new". https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/libraries (accessed 2026-12-05)
[^3]: Microsoft Community Hub, "ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography", 2026-07-14. https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649 (accessed 2026-12-05)
[^4]: Microsoft Community Hub, "Post-Quantum Cryptography APIs Now Generally Available on Microsoft Platforms", 2025-11-12. https://techcommunity.microsoft.com/blog/microsoft-security-blog/post-quantum-cryptography-apis-now-generally-available-on-microsoft-platforms/4469093 (accessed 2026-12-05)
