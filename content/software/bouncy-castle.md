---
title: Bouncy Castle
description: Java and C# cryptography libraries with ML-KEM, ML-DSA, SLH-DSA and a TLS stack (BCJSSE).
vendor: Legion of the Bouncy Castle
website: https://www.bouncycastle.org/
purl: pkg:maven/org.bouncycastle/bcprov-jdk18on
reviewed: 2026-12-05
---

Bouncy Castle is a cryptography library with a Java edition (`bc-java`, published to Maven Central) and a C# edition (`bc-csharp`, published to NuGet). Each includes a TLS implementation. In Java the TLS stack is exposed through the JSSE API as the `BCJSSE` provider. This page covers both editions; for the JDK's own TLS see [OpenJDK](/software/openjdk/).

## Summary

- Algorithms: [ML-KEM](/algorithms/ml-kem/), [ML-DSA](/algorithms/ml-dsa/) and [SLH-DSA](/algorithms/slh-dsa/) are **available** in the Java library from 1.79 and in the C# library from 2.5.0.[^1][^2][^10]
- TLS 1.3 key agreement in Java: BCJSSE offers the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) first and sends a key share for it. This is **default** from 1.87.[^1][^3]
- Hybrid groups [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) are in BCJSSE's default candidate list from 1.86. Pure ML-KEM groups (`MLKEM512`, `MLKEM768`, `MLKEM1024`) are **available** but off unless configured.[^1][^3]
- TLS authentication with ML-DSA (Java 1.82) and SLH-DSA (Java 1.83) is **available**, off by default.[^1][^3]
- C#: hybrid ECDHE-MLKEM and ML-DSA/SLH-DSA TLS 1.3 support is **available** from 2.7.0; the default group lists in the TLS client and server classes are classical only (checked 2026-12-05).[^10][^11][^12]
- Classical groups **can be disabled** in BCJSSE with `jdk.tls.namedGroups` or `BCSSLParameters.setNamedGroups()`.[^3]

## Cryptographic operations

### TLS 1.3 key agreement (Java, BCJSSE)

BCJSSE is client and server for [TLS 1.3](/protocols/tls-1.3/) and DTLS 1.3. Key agreement establishes session keys. The three hybrid groups are `X25519MLKEM768`, `SecP256r1MLKEM768` and `SecP384r1MLKEM1024`; the pure ML-KEM groups are `MLKEM512`, `MLKEM768` and `MLKEM1024`.[^3]

The project's specifications document says the default group list is `X25519MLKEM768, x25519, x448, secp256r1, secp384r1, secp521r1, ...`, that the client sends key shares for `X25519MLKEM768` and `x25519`, and that "The pure ML-KEM groups are not offered unless named in the list."[^3] The 1.86 notes say the pure groups are deliberately not in the default list "following TLS working group feedback that a key exchange should retain a classical component".[^1]

### TLS authentication (Java, BCJSSE)

ML-DSA and SLH-DSA signature schemes for TLS 1.3 authentication are implemented. The specifications document says they "are off by default in BCJSSE and enabled with the `jdk.tls.client.SignatureSchemes` / `jdk.tls.server.SignatureSchemes` properties or `BCSSLParameters.setSignatureSchemes()`".[^3]

### Provider and low-level API (Java)

ML-KEM (key encapsulation), ML-DSA (signature, including pre-hash) and SLH-DSA (signature, including pre-hash) are in the `BC` provider and the lightweight API.[^1] The specifications document says the `BC` key pair generators use ML-KEM-768 and ML-DSA-65 "when not told otherwise".[^3] It also lists composite ML-DSA (RFC 10073) in the `BC` provider, CMS and X.509 support, and X-Wing, a hybrid of X25519 and ML-KEM-768.[^3]

### C# library

The C# library has ML-KEM, ML-DSA and SLH-DSA from 2.5.0.[^10] Its TLS 1.3 code supports hybrid ECDHE-MLKEM key shares, ML-DSA and SLH-DSA signature schemes, and the `curveSM2MLKEM768` group from 2.7.0.[^10] At commit `f3e3589`, `AbstractTlsClient.GetSupportedGroups` builds its list from `x25519`, `x448`, `secp256r1`, `secp384r1` and the `ffdhe2048`, `ffdhe3072`, `ffdhe4096` groups, and `AbstractTlsServer.GetSupportedGroups` returns the same classical groups. No ML-KEM group appears in either.[^11][^12] The Java specifications document says the same of the Java low-level classes: "DefaultTlsClient and DefaultTlsServer list the classical groups only, so an application overrides them to add the ML-KEM groups."[^3] The C# project has not published a statement on C# default groups beyond its release notes (checked 2026-12-05).

## Versions

Java, from the project's release notes. Package URLs use the `jdk18on` artifacts; BCJSSE is in `bctls-jdk18on`.[^1][^5]

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| Initial (draft) ML-KEM in TLS; X-Wing hybrid KEM (X25519 and ML-KEM-768) | 1.78 | 2024-04-07 | `pkg:maven/org.bouncycastle/bcprov-jdk18on@1.78` |[^1] |
| ML-KEM, ML-DSA, SLH-DSA (incl. pre-hash) added to the `BC` provider and lightweight API | 1.79 | 2024-10-30 | `pkg:maven/org.bouncycastle/bcprov-jdk18on@1.79` |[^1] |
| BCJSSE: draft hybrid ECDHE-MLKEM (`draft-ietf-tls-ecdhe-mlkem-00`) and updated draft ML-KEM groups; CMS signed-data with ML-DSA | 1.81 | 2025-06-04 | `pkg:maven/org.bouncycastle/bctls-jdk18on@1.81` |[^1] |
| BCJSSE: ML-DSA signature schemes in TLS 1.3 (`draft-ietf-tls-mldsa-00`) | 1.82 | 2025-09-17 | `pkg:maven/org.bouncycastle/bctls-jdk18on@1.82` |[^1] |
| BCJSSE: SLH-DSA signature schemes in TLS 1.3 (`draft-reddy-tls-slhdsa-01`) | 1.83 | 2025-11-27 | `pkg:maven/org.bouncycastle/bctls-jdk18on@1.83` |[^1] |
| BCJSSE: `curveSM2MLKEM768` hybrid group; TLS uses the `javax.crypto.KEM` API when available | 1.84 | 2026-04-14 | `pkg:maven/org.bouncycastle/bctls-jdk18on@1.84` |[^1] |
| BCJSSE: `SecP256r1MLKEM768` and `SecP384r1MLKEM1024` appended to the default candidate list; ML-KEM groups treated as FIPS approved | 1.86 | 2026-09-11 | `pkg:maven/org.bouncycastle/bctls-jdk18on@1.86` |[^1] |
| BCJSSE: `X25519MLKEM768` listed first among default named groups, with a key share in the first ClientHello | 1.87 | 2026-11-11 | `pkg:maven/org.bouncycastle/bctls-jdk18on@1.87` |[^1][^5] |

C#, from `crypto/ReleaseNotes.md`.[^10]

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| ML-DSA, ML-KEM, SLH-DSA (incl. pre-hash); draft ML-KEM in TLS; Kyber removed | 2.5.0 | 2024-12-01 | `pkg:nuget/BouncyCastle.Cryptography@2.5.0` |[^10] |
| CMS draft support for ML-DSA and SLH-DSA signed-data | 2.6.0 | 2025-05-15 | `pkg:nuget/BouncyCastle.Cryptography@2.6.0` |[^10] |
| TLS 1.3 hybrid ECDHE-MLKEM key shares; ML-DSA and SLH-DSA in TLS 1.3; `curveSM2MLKEM768` | 2.7.0 | 2026-07-30 | `pkg:nuget/BouncyCastle.Cryptography@2.7.0` |[^10] |

Dates are as written in the release notes. Version 1.88 (Java) is listed with the date "2026, TBD" and is not on Maven Central as of 2026-12-05; 1.87 is the latest release there.[^1][^4][^5] C# 2.8.0 is listed as "TBD".[^10]

The 1.81 notes read: "BCJSSE: Draft support for hybrid ECDHE-MLKEM (draft-ietf-tls-ecdhe-mlkem-00)."[^1] The release notes do not say whether the group was in the default list before 1.86 or 1.87 (checked 2026-12-05). The specifications document says the hybrid groups of RFC 10024 are supported.[^3]

## Configuration

### Enabling PQC

Java BCJSSE with 1.87 or later needs no setting for `X25519MLKEM768`.[^1][^3] To add the pure ML-KEM groups, name them in `jdk.tls.namedGroups` or call `BCSSLParameters.setNamedGroups()`, because "The pure ML-KEM groups are not offered unless named in the list."[^3] Example, hybrid first with the pure group `MLKEM1024` added:

```
-Djdk.tls.namedGroups="X25519MLKEM768,SecP384r1MLKEM1024,MLKEM1024"
```

To make the client send a key share for a different group in the first ClientHello, set `org.bouncycastle.jsse.client.earlyKeyShares` or call `BCSSLParameters.setEarlyKeyShares()`.[^3] To make a TLS 1.3 server choose by its own order, set `org.bouncycastle.jsse.useNamedGroupsOrder` or `BCSSLParameters.setUseNamedGroupsOrder(true)`.[^3]

To enable ML-DSA or SLH-DSA TLS authentication, set `jdk.tls.client.SignatureSchemes` and `jdk.tls.server.SignatureSchemes`, or call `BCSSLParameters.setSignatureSchemes()`.[^3] The scheme names are not shown in the specifications text fetched (not verified).

### Disabling classical algorithms

In BCJSSE the group list is replaced, not edited. The application or administrator sets it, as in OpenJDK:

```
-Djdk.tls.namedGroups="X25519MLKEM768,SecP256r1MLKEM768,SecP384r1MLKEM1024"
```

or `BCSSLParameters.setNamedGroups()` per connection.[^3] BCJSSE has supported the `jdk.tls.namedGroups` property since 1.59[^1] and the `namedGroups` and `signatureSchemes` SSLParameters properties since 1.74.[^1] The notes do not say what a client or server does when its peer offers none of the listed groups (not verified).

In the C# library and in the Java low-level API, the application overrides `GetSupportedGroups()` in its client or server class.[^3][^11][^12]

## Vendor commitments

No dated commitment or roadmap for post-quantum features was found in the release notes or specifications document (checked 2026-12-05). The Java 1.72 notes, dated earlier, said the PQC algorithms "are still under development" and told readers not to use them "for anything long term"; later releases added the standardised algorithms.[^1]

## Open work

Checked 2026-12-05 on GitHub.

- Java: pull request "TLS: Initial work on draft-kwiatkowski-tls-ecdhe-mlkem-03" (hybrid `X25519MLKEM768`, `SecP256r1MLKEM768`, `SecP384r1MLKEM1024`) is open from 2025-02-14. The groups are in releases from 1.81 (see Versions).[^6]
- Java: pull request adding six SLH-DSA parameter sets from NIST SP 800-230 (initial public draft) is open, and a request for the same is open.[^7][^8]
- C#: pull request "PQC hybrid key support" for hybrid PQC and elliptic curve KEMs and signatures, "(preliminary)", is open from 2024-09-11.[^9]
- C#: issue and pull request for RFC 9980 post-quantum OpenPGP are open.[^13][^14]
- The specifications document says "FN-DSA (FIPS 206) is in development; both are provided in pre-standard form" along with HQC.[^3]

## References

[^1]: Bouncy Castle Java release notes, `docs/releasenotes.md`, at bcgit/bc-java commit 118a29d. https://github.com/bcgit/bc-java/blob/118a29d930da975e9c7e72126dfbd92c10fdd26f/docs/releasenotes.md (accessed 2026-12-05)
[^2]: Bouncy Castle Java release notes, Version 1.79 (2024-10-30): "The PQC algorithms, ML-KEM, ML-DSA (including pre-hash), and SLH-DSA (including pre-hash) have been added to the BC provider and the lightweight API." Same document as [^1]. (accessed 2026-12-05)
[^3]: Bouncy Castle Java specifications, `docs/specifications.md`, sections on post-quantum key exchange in TLS and BCJSSE properties, at commit 118a29d. https://github.com/bcgit/bc-java/blob/118a29d930da975e9c7e72126dfbd92c10fdd26f/docs/specifications.md (accessed 2026-12-05)
[^4]: Maven Central metadata for `bctls-jdk18on` and `bcpkix-jdk18on`, latest and release 1.87, updated 2026-11-11. https://repo1.maven.org/maven2/org/bouncycastle/bctls-jdk18on/maven-metadata.xml (accessed 2026-12-05)
[^5]: Maven Central metadata for `bcprov-jdk18on`, latest and release 1.87, updated 2026-11-11. https://repo1.maven.org/maven2/org/bouncycastle/bcprov-jdk18on/maven-metadata.xml (accessed 2026-12-05)
[^6]: bc-java pull request 1996, "TLS: Initial work on draft-kwiatkowski-tls-ecdhe-mlkem-03", open. https://github.com/bcgit/bc-java/pull/1996 (accessed 2026-12-05)
[^7]: bc-java pull request 2292, "add six new SLH-DSA parameter sets from NIST SP 800-230", open. https://github.com/bcgit/bc-java/pull/2292 (accessed 2026-12-05)
[^8]: bc-java issue 2402, "Support additional SLH-DSA parameter sets from NIST FIPS 800-230", open. https://github.com/bcgit/bc-java/issues/2402 (accessed 2026-12-05)
[^9]: bc-csharp pull request 565, "PQC hybrid key support", open. https://github.com/bcgit/bc-csharp/pull/565 (accessed 2026-12-05)
[^10]: Bouncy Castle C# release notes, `crypto/ReleaseNotes.md`, at bcgit/bc-csharp commit f3e3589. https://github.com/bcgit/bc-csharp/blob/f3e358902233c538bf62d522254ecd93d7a20694/crypto/ReleaseNotes.md (accessed 2026-12-05)
[^11]: bc-csharp `crypto/src/tls/AbstractTlsClient.cs` lines 159-180 at commit f3e3589. https://github.com/bcgit/bc-csharp/blob/f3e358902233c538bf62d522254ecd93d7a20694/crypto/src/tls/AbstractTlsClient.cs#L159-L180 (accessed 2026-12-05)
[^12]: bc-csharp `crypto/src/tls/AbstractTlsServer.cs` lines 495-499 at commit f3e3589. https://github.com/bcgit/bc-csharp/blob/f3e358902233c538bf62d522254ecd93d7a20694/crypto/src/tls/AbstractTlsServer.cs#L495-L499 (accessed 2026-12-05)
[^13]: bc-csharp issue 714, "Support for RFC 9980 - Post-Quantum Cryptography in OpenPGP", open. https://github.com/bcgit/bc-csharp/issues/714 (accessed 2026-12-05)
[^14]: bc-csharp pull request 715, "Add RFC 9580 version 6 and RFC 9980 post-quantum OpenPGP", open. https://github.com/bcgit/bc-csharp/pull/715 (accessed 2026-12-05)
