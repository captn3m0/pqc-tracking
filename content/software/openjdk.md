---
title: OpenJDK
description: Java platform implementation; JSSE TLS, ML-KEM, ML-DSA and the hybrid TLS 1.3 key exchange.
vendor: OpenJDK
website: https://openjdk.org/
purl: pkg:generic/openjdk
---

[OpenJDK](https://openjdk.org/) is the open source implementation of the Java platform. It includes the JSSE TLS stack and the ML-KEM and ML-DSA APIs.

The hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is the default in TLS 1.3, most preferred and with a client key share, from JDK 27 and from the [25.0.5 update](https://openjdk.org/jeps/527). The same change is committed for 21.0.14, which was not released as of 2026-12-05, and 21.0.13 and earlier do not have it. [SecP256r1MLKEM768](/algorithms/secp256r1mlkem768/) and [SecP384r1MLKEM1024](/algorithms/secp384r1mlkem1024/) can be enabled but are not default. The [ML-KEM](/algorithms/ml-kem/) and [ML-DSA](/algorithms/ml-dsa/) APIs arrived in JDK 24 and were backported to 21.0.13. ML-DSA in TLS 1.3 and pure ML-KEM TLS groups are fixed in JDK 28, which is not released. [SLH-DSA](/algorithms/slh-dsa/) has been requested, with an open [issue targeting 29](https://bugs.openjdk.org/browse/JDK-8298389). The `jdk.tls.namedGroups` system property or `SSLParameters.setNamedGroups` [drops classical groups](https://docs.oracle.com/en/java/javase/27/security/java-secure-socket-extension-jsse-reference-guide.html).

{: .guidance }
> To restrict key exchange groups, set `-Djdk.tls.namedGroups="X25519MLKEM768,SecP256r1MLKEM768,SecP384r1MLKEM1024"`.

{: .target }
> JDK 28 general availability is scheduled for 2027-03-09, with ML-DSA in TLS 1.3 and pure [ML-KEM TLS groups](https://bugs.openjdk.org/browse/JDK-8381641).

## Cryptographic operations

- **TLS 1.3 key agreement** (JSSE, client and server; hybrid, not pure): [JEP 527](https://openjdk.org/jeps/527) defines `X25519MLKEM768`, `SecP256r1MLKEM768` and [`SecP384r1MLKEM1024`](https://openjdk.org/jeps/527). Group names are in the Standard [Algorithm Names spec](https://docs.oracle.com/en/java/javase/27/docs/specs/security/standard-names.html).
- Default list: `X25519MLKEM768`, `x25519`, `secp256r1`, `secp384r1`, `secp521r1`, `x448`, `ffdhe2048`, `ffdhe3072`, `ffdhe4096`; key shares for `X25519MLKEM768` and `x25519`. The JDK 27 guide's handshake listing also has `ffdhe6144` and `ffdhe8192`.
- The other two hybrid groups "are not enabled by default". JEP 527: "It is not a goal to implement non-hybrid key exchange schemes for TLS that use ML-KEM".
- **TLS authentication**: ML-DSA in TLS 1.3 is in no release; the ML-DSA JEP lists TLS as [out of scope](https://openjdk.org/jeps/497). Signature schemes `mldsa44`, `mldsa65`, `mldsa87` are fixed in JDK 28; JAR signing with ML-DSA in [JDK 26](https://bugs.openjdk.org/browse/JDK-8349732).
- **Signing and KEM APIs** (JDK 24): `KeyPairGenerator`, `KEM`, `KeyFactory` for ML-KEM-512, -768, -[1024](https://openjdk.org/jeps/496); `KeyPairGenerator`, `Signature`, `KeyFactory` for ML-DSA-44, -65, -87. They do not change what TLS negotiates. Pre-Hash ML-DSA and context strings are excluded from the first release.

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| ML-KEM `KeyPairGenerator`, `KEM`, `KeyFactory` (JEP 496) | 24 | 2025-03-18 | `pkg:generic/openjdk@24` | [release notes](https://openjdk.org/jeps/496) |
| ML-DSA `KeyPairGenerator`, `Signature`, `KeyFactory` (JEP 497) | 24 | 2025-03-18 | `pkg:generic/openjdk@24` | [release notes](https://openjdk.org/jeps/497) |
| JAR files signed with ML-DSA | 26 | 2026-03-17 | `pkg:generic/openjdk@26` | [tracker](https://bugs.openjdk.org/browse/JDK-8349732) |
| ML-KEM and ML-DSA backported (JEP 496, JEP 497) | 21.0.13 | 2026-10-20 | `pkg:generic/openjdk@21.0.13` | [release notes](https://www.oracle.com/java/technologies/javase/21-0-13-relnotes.html) |
| Hybrid TLS 1.3 key exchange, `X25519MLKEM768` default (JEP 527) | 25.0.5 | 2026-10-20 | `pkg:generic/openjdk@25.0.5` | [release notes](https://www.oracle.com/java/technologies/javase/25-0-5-relnotes.html) |
| Hybrid TLS 1.3 key exchange, `X25519MLKEM768` default (JEP 527) | 27 | 2026-09-15 | `pkg:generic/openjdk@27` | [release notes](https://openjdk.org/jeps/527) |
| Hybrid TLS 1.3 key exchange backport | 21.0.14 | not released | `pkg:generic/openjdk@21.0.14` | [docs](https://github.com/openjdk/jdk21u/commit/198fb990321e2ab8be9c4f3715812f805cf44556) |
| ML-DSA in TLS 1.3; pure ML-KEM TLS groups | 28 | due 2027-03-09 | `pkg:generic/openjdk@28` | [tracker](https://bugs.openjdk.org/browse/JDK-8381641) |

- JDK 25 reached general [availability on 2025-09-16](https://openjdk.org/projects/jdk/25/). Oracle's 25.0.5 [note](https://www.oracle.com/java/technologies/javase/25-0-5-relnotes.html): "The X25519MLKEM768 group is enabled by default and is the most preferred group. This feature works out of the box." Temurin published [25.0.5+8 on 2026-10-22](https://github.com/adoptium/temurin25-binaries/releases).
- The JDK 25 guide mentions `X25519MLKEM768` only as an example value of [`jdk.tls.namedGroups`](https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html).

## Configuration

### Enabling PQC

Nothing needed on JDK 27 and 25.0.5 or later; `X25519MLKEM768` is first in the [default list](https://docs.oracle.com/en/java/javase/27/security/java-secure-socket-extension-jsse-reference-guide.html). The JDK 27 guide's example prefers two classical groups and adds `SecP256r1MLKEM768`:

```
params.setNamedGroups(new String[] {
    "secp256r1", "x25519", "X25519MLKEM768", "SecP256r1MLKEM768" });
```

Check the negotiated group with `-Djavax.net.debug=ssl:handshake` and look for `"named group": X25519MLKEM768` in the ServerHello `key_share`.

### Disabling classical algorithms

- `jdk.tls.namedGroups` "contains a comma-separated list within quotation marks of enabled named groups in preference order"; if undefined or empty, the [defaults apply](https://docs.oracle.com/en/java/javase/27/security/java-secure-socket-extension-jsse-reference-guide.html).

```
-Djdk.tls.namedGroups="X25519MLKEM768,SecP256r1MLKEM768,SecP384r1MLKEM1024"
```

- An application sets the same list per connection with `SSLParameters.setNamedGroups(String[])`.
- A peer supporting none of the listed groups cannot complete a TLS 1.3 key exchange; the effect on TLS 1.2 is not documented in the pages fetched (2026-12-05).
- The property is also documented in the JDK 21 and [25 guides](https://docs.oracle.com/en/java/javase/21/security/java-secure-socket-extension-jsse-reference-guide.html). Unsupported names are not documented to raise an error; JBS "SSLParameters.setNamedGroups() silently ignores unsupported named groups; no error, no detection API" was closed as a duplicate.
- [`jdk.tls.disabledAlgorithms`](https://github.com/openjdk/jdk25u/blob/fda231468e56663992785ec199a6efb8eca3cc7a/src/java.base/share/conf/security/java.security) in `java.security` also applies to "named groups selection", and "Disabled algorithms will not be negotiated for SSL/TLS connections, even if they are enabled explicitly in an application." `jdk.disabled.namedCurves` entries can be included; the 25.0.5 file lists no ML-KEM group names.

## Vendor commitments

None found. JEP 527 says "We may implement pure ML-KEM schemes in future work", which is not a commitment.

## Open work

All from JBS.

- [Pure ML-KEM TLS 1.3 groups](https://bugs.openjdk.org/browse/JDK-8398874) `MLKEM512`, `MLKEM768`, `MLKEM1024`: fixed in JDK 28, not released; "The groups are not enabled by default." Backport CSR for 17, 21 and [25 approved](https://bugs.openjdk.org/browse/JDK-8396111).
- ML-DSA in TLS 1.3 (`mldsa44`, `mldsa65`, `mldsa87`): fixed in [JDK 28](https://bugs.openjdk.org/browse/JDK-8381641).
- SLH-DSA: "SLH-DSA post-quantum signature algorithm" open, target 29.
- [Composite ML-DSA in CMS](https://bugs.openjdk.org/browse/JDK-8396905) (RFC 10082) and for X509 PKI (RFC 10073): open, target 29.
- [ML-DSA pre-hash mode](https://bugs.openjdk.org/browse/JDK-8351351), context string and external-mu API: in progress, target 29.

## Proofs

```proof
java-temurin-25
java-temurin-21
```
