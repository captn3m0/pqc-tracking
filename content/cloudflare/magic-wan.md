---
title: Cloudflare WAN and IPsec
description: IKEv2 tunnels from customer routers to Cloudflare, and the Cloudflare One Appliance.
vendor: Cloudflare
website: https://developers.cloudflare.com/cloudflare-wan/
reviewed: 2026-12-05
---

Cloudflare WAN (formerly Magic WAN) connects customer networks to Cloudflare over IPsec tunnels. Cloudflare is the IKEv2 responder; the customer's router or the Cloudflare One Appliance is the initiator.

## Summary

- Key agreement with third-party routers: a hybrid of ML-KEM-768 or ML-KEM-1024 with classical Diffie-Hellman group 20 (P-384) is available in [IKEv2](/protocols/ikev2/). The customer's router must support it and be configured for it.[^1]
- Generally available since 2026-04-30, with Cisco and Fortinet devices validated.[^1][^2]
- Cloudflare One Appliance: hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) key agreement from appliance version 2026.2.0.[^3]
- Authentication is by pre-shared key. Cloudflare lists signatures as "Not yet".[^1][^4]
- Classical key exchange cannot be disabled on the Cloudflare side. A downgrade protection extension is in beta and must be requested per account.[^1]

## Cryptographic operations

### IKEv2 key exchange with third-party devices

The hybrid exchange adds [ML-KEM](/algorithms/ml-kem/) as an additional key exchange to classical Diffie-Hellman, following RFC 9370 and `draft-ietf-ipsecme-ikev2-mlkem`.[^1] Cloudflare supports these key exchange methods for the IKE security association:[^1]

| Method | Kind |
|---|---|
| ML-KEM-768 as an additional key exchange to DH group 20 | hybrid, recommended by Cloudflare |
| ML-KEM-1024 as an additional key exchange to DH group 20 | hybrid |
| DH group 20 (384-bit random ECP group) | classical |
| DH group 14 (2048-bit MODP group) | classical |
| DH group 5 (1536-bit MODP group) | classical |

Third-party devices validated by Cloudflare:[^1]

| Vendor | Product and version | ML-KEM variant |
|---|---|---|
| Cisco | Cisco 8000 Series Secure Routers with IOS XR Release 26.1.1 | ML-KEM-1024 |
| Fortinet | FortiOS 7.6.6+ | ML-KEM-768 and ML-KEM-1024 |

Child security associations that use a classical group for Perfect Forward Secrecy are described by Cloudflare as still protected "if the parent IKE SA was established using a hybrid ML-KEM exchange".[^1]

### IKE authentication

"The IKE authentication method must be Pre-Shared Key (PSK)."[^1] A pre-shared key is symmetric, so this step does not use public-key signatures. Cloudflare's status table lists signatures for IPsec as "Not yet".[^4]

### Cloudflare One Appliance

The appliance does not use IKE. It "uses a non-IKE keying protocol built into the control plane, secured with TLS, that establishes the keys used to encrypt dataplane traffic in the IPsec ESP protocol. From Appliance version 2026.2.0, the control plane establishes keys over TLS 1.3 protected with hybrid ML-KEM."[^5] The status table gives the group as X25519MLKEM768 and signatures as "Not yet".[^4]

## Versions

| Change | Version or date | Source |
|---|---|---|
| Cloudflare One Appliance keys its tunnels over TLS 1.3 with hybrid ML-KEM | appliance 2026.2.0, announced 2026-02-23 |[^3][^5] |
| Hybrid IKEv2 with third-party devices, closed beta | 2026-02-23 |[^3] |
| Hybrid IKEv2 with third-party devices, generally available | 2026-04-30 |[^2] |
| Downgrade protection (`IKE_SA_INIT_FULL_TRANSCRIPT_AUTH`), beta | 2026-09-29 |[^6] |

## Configuration

### Enabling PQC

On the customer's router, configure the IKE proposal with ML-KEM-768 (or ML-KEM-1024) as an additional key exchange to DH group 20. The router "must support the `IKE_INTERMEDIATE` and `IKE_FOLLOWUP_KE` exchange as defined in RFC 9370", and "you must enable IKEv2 fragmentation".[^1]

The appliance needs no configuration beyond running version 2026.2.0 or later.[^5]

`NULL` encryption for IPsec, an opt-in option, "eliminates post-quantum protections".[^1]

### Disabling classical algorithms

**On the Cloudflare side: not possible.** No setting is documented that makes Cloudflare refuse a classical-only proposal (checked 2026-12-05). A customer can configure their own router to propose only the hybrid method.

**Downgrade protection: available in beta, by request.** Cloudflare supports the `IKE_SA_INIT_FULL_TRANSCRIPT_AUTH` extension from `draft-ietf-ipsecme-ikev2-downgrade-prevention`. "This feature is in beta. Contact your account team to turn on the `ipsec_downgrade_protection` flag for your account." Both sides must support the extension: "If the initiator does not support the extension, the handshake proceeds with standard IKEv2 authentication."[^1]

## Vendor commitments

- **Downgrade protection for all accounts, made 2026-09-29.** "We will enable this flag for all customer accounts after sufficient beta testing." No date.[^6]
- **Company-wide, made 2026-12-03.** All products "fully post-quantum" in 2027.[^7] Nothing specific to IPsec authentication has been published.

## References

[^1]: Cloudflare Docs, "GRE and IPsec tunnels". https://developers.cloudflare.com/cloudflare-wan/reference/gre-ipsec-tunnels/ (accessed 2026-12-05).
[^2]: Cloudflare Blog, "Post-quantum encryption for Cloudflare IPsec is generally available", 2026-04-30. https://blog.cloudflare.com/post-quantum-ipsec/ (accessed 2026-12-05).
[^3]: Cloudflare Blog, post-quantum SASE announcement, 2026-02-23. https://blog.cloudflare.com/post-quantum-sase/ (accessed 2026-12-05). "The Cloudflare One Appliance upgrade is generally available as of appliance version 2026.2.0. The Cloudflare IPsec upgrade is in closed beta".
[^4]: Cloudflare Docs, "PQC in Cloudflare products". https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/ (accessed 2026-12-05).
[^5]: Cloudflare Docs, "Post-quantum cryptography in Cloudflare One". https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/ (accessed 2026-12-05).
[^6]: Cloudflare Blog, IPsec downgrade protection announcement, 2026-09-29. https://blog.cloudflare.com/ipsec-downgrade-protection/ (accessed 2026-12-05).
[^7]: Cloudflare Blog, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027", 2026-12-03. https://blog.cloudflare.com/project-quantum-leap/ (accessed 2026-12-05).
