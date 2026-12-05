---
title: OpenJDK
description: Java platform implementation; JSSE TLS, ML-KEM, ML-DSA and the hybrid TLS 1.3 key exchange.
vendor: OpenJDK
website: https://openjdk.org/
purl: pkg:generic/openjdk
reviewed: 2026-12-05
---

OpenJDK is the open source reference implementation of the Java platform. Its TLS implementation is JSSE (`javax.net.ssl`, provider `SunJSSE`). This page covers the OpenJDK source and the builds made from it; vendor builds such as Temurin and Oracle JDK take the same changes with their own release dates.

## Summary

- Key agreement in TLS 1.3: the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is **default** (most preferred, and a client sends a key share for it) from JDK 27 and from the 25.0.5 update.[^3][^4][^8][^9]
- Backport to 21: the same change is committed to the 21 update branch for 21.0.14, which is not released as of 2026-12-05 (checked).[^13][^14] JDK 21 releases up to 21.0.13 do not have it.
- [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) are **available**, not default.[^3]
- Pure [ML-KEM](/algorithms/ml-kem/) key encapsulation API and [ML-DSA](/algorithms/ml-dsa/) signature API: JDK 24. Both were backported to 21.0.13.[^1][^2][^11]
- ML-DSA authentication in TLS 1.3, pure ML-KEM TLS groups (`MLKEM768` and others): fixed in JDK 28, not released (checked 2026-12-05).[^20][^21][^22]
- [SLH-DSA](/algorithms/slh-dsa/): **requested**; the enhancement is open with target 29 (checked 2026-12-05).[^19]
- Classical groups **can be disabled** by an administrator with the `jdk.tls.namedGroups` system property or by an application with `SSLParameters.setNamedGroups`.[^8]

## Cryptographic operations

### TLS 1.3 key agreement

JSSE is both client and server for [TLS 1.3](/protocols/tls-1.3/). The key exchange establishes session keys. The hybrid groups combine ML-KEM with ECDHE, so they are hybrid, not pure.[^3] The group names are listed in the Java Security Standard Algorithm Names specification.[^16]

[JEP 527](https://openjdk.org/jeps/527) defines three groups: `X25519MLKEM768`, `SecP256r1MLKEM768` and `SecP384r1MLKEM1024`.[^3] Its default list is `X25519MLKEM768`, `x25519`, `secp256r1`, `secp384r1`, `secp521r1`, `x448`, `ffdhe2048`, `ffdhe3072` and `ffdhe4096`, and a client offers key shares for `X25519MLKEM768` and `x25519`.[^3] The JDK 27 reference guide shows a handshake debug listing that also includes `ffdhe6144` and `ffdhe8192` after `ffdhe4096`; the JEP and the guide differ by those two entries.[^8]

The JEP says the other two hybrid groups "are not enabled by default".[^3] Pure ML-KEM groups are not offered by JDK 27: the JEP states "It is not a goal to implement non-hybrid key exchange schemes for TLS that use ML-KEM".[^3] See [Open work](#open-work) for JDK 28.

### TLS authentication and certificates

TLS 1.3 authentication with ML-DSA is not in any release (checked 2026-12-05). The ML-DSA JEP lists TLS as out of scope: "It is not a goal to add support for ML-DSA to components of the Java Platform for which the necessary standards do not yet exist. That is the case for, in particular, JAR-file signing as well as the implementation of Transport Layer Security (TLS)".[^2] JAR signing with ML-DSA was fixed in JDK 26.[^17] TLS signature schemes `mldsa44`, `mldsa65` and `mldsa87` are fixed in JDK 28.[^20][^21]

### Signing and key encapsulation APIs

JDK 24 adds `KeyPairGenerator`, `KEM` and `KeyFactory` implementations for ML-KEM-512, ML-KEM-768 and ML-KEM-1024 (key encapsulation)[^1], and `KeyPairGenerator`, `Signature` and `KeyFactory` implementations for ML-DSA-44, ML-DSA-65 and ML-DSA-87 (signature)[^2]. These are used by applications; they do not by themselves change what TLS negotiates. The ML-DSA JEP excludes Pre-Hash ML-DSA and context strings from the first release.[^2]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| ML-KEM `KeyPairGenerator`, `KEM`, `KeyFactory` (JEP 496) | 24 | 2025-03-18 | `pkg:generic/openjdk@24` |[^1][^5] |
| ML-DSA `KeyPairGenerator`, `Signature`, `KeyFactory` (JEP 497) | 24 | 2025-03-18 | `pkg:generic/openjdk@24` |[^2][^5] |
| JAR files signed with ML-DSA | 26 | 2026-03-17 | `pkg:generic/openjdk@26` |[^17][^7] |
| ML-KEM and ML-DSA backported (JEP 496, JEP 497) | 21.0.13 | 2026-10-20 | `pkg:generic/openjdk@21.0.13` |[^11] |
| Hybrid TLS 1.3 key exchange, `X25519MLKEM768` default (JEP 527) | 25.0.5 | 2026-10-20 | `pkg:generic/openjdk@25.0.5` |[^9][^12] |
| Hybrid TLS 1.3 key exchange, `X25519MLKEM768` default (JEP 527) | 27 | 2026-09-15 | `pkg:generic/openjdk@27` |[^3][^4][^8] |
| Hybrid TLS 1.3 key exchange backport | 21.0.14 | not released | `pkg:generic/openjdk@21.0.14` |[^13][^14] |
| ML-DSA in TLS 1.3; pure ML-KEM TLS groups | 28 | due 2027-03-09 | `pkg:generic/openjdk@28` |[^20][^22][^23] |

JDK 25 reached general availability on 2025-09-16[^6]; it has ML-KEM and ML-DSA from 24, and hybrid TLS from update 25.0.5. The Oracle 25.0.5 release note reads "The X25519MLKEM768 group is enabled by default and is the most preferred group. This feature works out of the box."[^9] Temurin published 25.0.5+8 on 2026-10-22.[^10]

The JDK 25 reference guide mentions `X25519MLKEM768` only as an example value of `jdk.tls.namedGroups`; that is not a statement about support.[^24]

## Configuration

### Enabling PQC

Nothing is needed on JDK 27 and 25.0.5 or later; `X25519MLKEM768` is the first entry of the default list.[^8][^9] To enable another hybrid group in addition, name it in the list. The JDK 27 guide gives this application example, which prefers two classical groups over the default hybrid and adds `SecP256r1MLKEM768`:[^8]

```
params.setNamedGroups(new String[] {
    "secp256r1", "x25519", "X25519MLKEM768", "SecP256r1MLKEM768" });
```

To check what was negotiated, run with `-Djavax.net.debug=ssl:handshake` and look for `"named group": X25519MLKEM768` in the ServerHello `key_share`.[^8][^9]

### Disabling classical algorithms

There is a system property for key exchange groups, `jdk.tls.namedGroups`. It "contains a comma-separated list within quotation marks of enabled named groups in preference order", and "If this system property is not defined or the value is empty, then the implementation default groups and preferences will be used".[^8] An administrator can set it for a process:

```
-Djdk.tls.namedGroups="X25519MLKEM768,SecP256r1MLKEM768,SecP384r1MLKEM1024"
```

An application can set the same list per connection with `SSLParameters.setNamedGroups(String[])`.[^8] The guide describes both as selecting the key exchange named groups for TLS/DTLS. A peer that supports none of the listed groups cannot complete a TLS 1.3 key exchange with the process. The documentation fetched does not say what happens to TLS 1.2 connections under such a list (not confirmed 2026-12-05).

The property is documented in the JDK 21 and 25 guides too[^18][^24], but groups it names that the build does not implement are not documented to produce an error. A JBS report titled "SSLParameters.setNamedGroups() silently ignores unsupported named groups; no error, no detection API" was closed as a duplicate.[^25] On a build without the hybrid groups, the effect of a list of only hybrid names is not documented there.

The security property `jdk.tls.disabledAlgorithms` in `java.security` also applies to "named groups selection": "Disabled algorithms will not be negotiated for SSL/TLS connections, even if they are enabled explicitly in an application."[^15] An entry from `jdk.disabled.namedCurves` can be included in it to disable elliptic curves by name.[^15] Entries there are algorithm names; the file does not list ML-KEM group names as examples (checked in the 25.0.5 source).

## Vendor commitments

None found. The JEP says "We may implement pure ML-KEM schemes in future work" and "We may, however, do that in the future", which are not commitments.[^3] The JDK 28 pure ML-KEM change is recorded under Open work.

## Open work

All checked 2026-12-05 in the OpenJDK issue tracker (JBS).

- Pure ML-KEM TLS 1.3 groups `MLKEM512`, `MLKEM768`, `MLKEM1024` (non-hybrid, key agreement): fixed in JDK 28 and not released. The release note says "The groups are not enabled by default."[^22] A backport CSR for 17, 21 and 25 is approved.[^23]
- ML-DSA authentication in TLS 1.3 (`mldsa44`, `mldsa65`, `mldsa87`): fixed in JDK 28.[^20][^21]
- SLH-DSA: enhancement "SLH-DSA post-quantum signature algorithm" is open, target 29.[^19]
- Composite ML-DSA: "Support Composite ML-DSA signatures in CMS (RFC 10082)" and "Composite ML-DSA for X509 PKI RFC 10073" are open, target 29.[^26]
- ML-DSA pre-hash mode, context string and external-mu public API: in progress, target 29.[^27]
- JDK 28 is in rampdown phase one, with general availability scheduled 2027-03-09.[^7]

## Proofs

```proof
java-temurin-25
java-temurin-21
```

## References

[^1]: JEP 496: Quantum-Resistant Module-Lattice-Based Key Encapsulation Mechanism (Release 24, Closed / Delivered). https://openjdk.org/jeps/496 (accessed 2026-12-05)
[^2]: JEP 497: Quantum-Resistant Module-Lattice-Based Digital Signature Algorithm (Release 24, Closed / Delivered). https://openjdk.org/jeps/497 (accessed 2026-12-05)
[^3]: JEP 527: Post-Quantum Hybrid Key Exchange for TLS 1.3 (Release 27, Closed / Delivered). https://openjdk.org/jeps/527 (accessed 2026-12-05)
[^4]: JDK 27 project page: "JDK 27 reached General Availability on 15 September 2026"; lists JEP 527. https://openjdk.org/projects/jdk/27/ (accessed 2026-12-05)
[^5]: JDK 24 project page, general availability 2025/03/18, lists JEP 496 and JEP 497. https://openjdk.org/projects/jdk/24/ (accessed 2026-12-05)
[^6]: JDK 25 project page, general availability 2025/09/16. https://openjdk.org/projects/jdk/25/ (accessed 2026-12-05)
[^7]: JDK 26 project page, general availability 2026/03/17; JDK 28 project page, rampdown phase one, general availability 2027/03/09. https://openjdk.org/projects/jdk/26/ and https://openjdk.org/projects/jdk/28/ (accessed 2026-12-05)
[^8]: Java SE 27 JSSE Reference Guide, "Customizing the Supported Named Groups for TLS/DTLS Key Exchange". https://docs.oracle.com/en/java/javase/27/security/java-secure-socket-extension-jsse-reference-guide.html (accessed 2026-12-05)
[^9]: Oracle JDK 25.0.5 release notes, 2026-10-20, "Post-Quantum Hybrid Key Exchange for TLS 1.3". https://www.oracle.com/java/technologies/javase/25-0-5-relnotes.html (accessed 2026-12-05)
[^10]: Adoptium Temurin 25 binaries releases, jdk-25.0.5+8 published 2026-10-22. https://github.com/adoptium/temurin25-binaries/releases (accessed 2026-12-05)
[^11]: Oracle JDK 21.0.13 release notes, 2026-10-20; bug list includes JDK-8298390 (JEP 496) and JDK-8298387 (JEP 497). https://www.oracle.com/java/technologies/javase/21-0-13-relnotes.html (accessed 2026-12-05)
[^12]: openjdk/jdk25u commit 83e90e7, "8314323: Implement JEP 527: TLS 1.3 Hybrid Key Exchange", 2026-08-03, contained in tag jdk-25.0.5-ga. https://github.com/openjdk/jdk25u/commit/83e90e7d76e9ca804384d47a4d529e91f79d8981 (accessed 2026-12-05)
[^13]: openjdk/jdk21u commit 198fb99, "8314323: Implement JEP 527: TLS 1.3 Hybrid Key Exchange", 2026-11-13. https://github.com/openjdk/jdk21u/commit/198fb990321e2ab8be9c4f3715812f805cf44556 (accessed 2026-12-05)
[^14]: JBS JDK-8397354, backport, fix version 21.0.14. https://bugs.openjdk.org/browse/JDK-8397354 (accessed 2026-12-05); Oracle 21 update release notes index, latest listed 21.0.13.1. https://www.oracle.com/java/technologies/javase/21u-relnotes.html (accessed 2026-12-05)
[^15]: `java.security` at openjdk/jdk25u commit fda2314 (tag jdk-25.0.5-ga), `jdk.tls.disabledAlgorithms` and `jdk.disabled.namedCurves`. https://github.com/openjdk/jdk25u/blob/fda231468e56663992785ec199a6efb8eca3cc7a/src/java.base/share/conf/security/java.security (accessed 2026-12-05)
[^16]: Java Security Standard Algorithm Names, JDK 27, "Named Groups". https://docs.oracle.com/en/java/javase/27/docs/specs/security/standard-names.html (accessed 2026-12-05)
[^17]: JBS JDK-8349732, "Add support for JARs signed with ML-DSA", fix version 26. https://bugs.openjdk.org/browse/JDK-8349732 (accessed 2026-12-05)
[^18]: Java SE 21 JSSE Reference Guide, `jdk.tls.namedGroups`. https://docs.oracle.com/en/java/javase/21/security/java-secure-socket-extension-jsse-reference-guide.html (accessed 2026-12-05)
[^19]: JBS JDK-8298389, "SLH-DSA post-quantum signature algorithm", open, fix version 29. https://bugs.openjdk.org/browse/JDK-8298389 (accessed 2026-12-05)
[^20]: JBS JDK-8381641, "ML-DSA in TLS 1.3", resolved, fix version 28. https://bugs.openjdk.org/browse/JDK-8381641 (accessed 2026-12-05)
[^21]: JBS JDK-8391166, CSR "ML-DSA in TLS 1.3", approved. https://bugs.openjdk.org/browse/JDK-8391166 (accessed 2026-12-05)
[^22]: JBS JDK-8398874, release note "Post-Quantum ML-KEM Key Exchange for TLS 1.3"; JDK-8371736, "Implement ML-KEM Named Groups for TLS 1.3", fix version 28. https://bugs.openjdk.org/browse/JDK-8398874 (accessed 2026-12-05)
[^23]: JBS JDK-8396111, CSR "Implement ML-KEM Named Groups for TLS 1.3", approved for 8, 11, 17, 21, 25 pools and 28. https://bugs.openjdk.org/browse/JDK-8396111 (accessed 2026-12-05)
[^24]: Java SE 25 JSSE Reference Guide, `jdk.tls.namedGroups`. https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html (accessed 2026-12-05)
[^25]: JBS JDK-8389911, "SSLParameters.setNamedGroups() silently ignores unsupported named groups; no error, no detection API; persists in JDK 27-ea after JEP 527", closed as duplicate. https://bugs.openjdk.org/browse/JDK-8389911 (accessed 2026-12-05)
[^26]: JBS JDK-8396905 (composite ML-DSA in CMS) and JDK-8371797 (composite ML-DSA for X.509), open, fix version 29. https://bugs.openjdk.org/browse/JDK-8396905 (accessed 2026-12-05)
[^27]: JBS JDK-8351351 and JDK-8381859, ML-DSA pre-hash mode, context string and external-mu API, in progress, fix version 29. https://bugs.openjdk.org/browse/JDK-8351351 (accessed 2026-12-05)
