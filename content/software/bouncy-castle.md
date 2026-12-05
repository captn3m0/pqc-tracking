---
title: Bouncy Castle
description: Java and C# cryptography libraries with ML-KEM, ML-DSA, SLH-DSA and a TLS stack (BCJSSE).
vendor: Legion of the Bouncy Castle
website: https://www.bouncycastle.org/
purl: pkg:maven/org.bouncycastle/bcprov-jdk18on
---

[Bouncy Castle](https://www.bouncycastle.org/) is a pair of cryptography libraries for Java and C#. It includes its own TLS stack for Java, called BCJSSE.

The Java library has [ML-KEM](/algorithms/ml-kem/), [ML-DSA](/algorithms/ml-dsa/) and [SLH-DSA](/algorithms/slh-dsa/) from [1.79](https://github.com/bcgit/bc-java/blob/118a29d930da975e9c7e72126dfbd92c10fdd26f/docs/releasenotes.md) (2024-10-30), and the C# library from [2.5.0](https://github.com/bcgit/bc-csharp/blob/f3e358902233c538bf62d522254ecd93d7a20694/crypto/ReleaseNotes.md) (2024-12-01). BCJSSE got draft hybrid ECDHE-MLKEM in 1.81 (2025-06-04), ML-DSA in TLS in 1.82 (2025-09-17) and SLH-DSA in TLS in 1.83 (2025-11-27); C# has all three in TLS 1.3 from 2.7.0 (2026-07-30).

BCJSSE has offered [X25519MLKEM768](/algorithms/x25519mlkem768/) first, with a key share, by default since 1.87 (2026-11-11); [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) joined the default candidates in 1.86 (2026-09-11). The pure ML-KEM groups, and ML-DSA and SLH-DSA in TLS, are off unless configured, and the C# default group lists are classical only.

To drop classical groups in BCJSSE, set `-Djdk.tls.namedGroups="X25519MLKEM768,SecP256r1MLKEM768,SecP384r1MLKEM1024"` or call `BCSSLParameters.setNamedGroups()`.
