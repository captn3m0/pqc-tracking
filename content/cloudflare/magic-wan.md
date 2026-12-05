---
title: Cloudflare WAN and IPsec
description: IKEv2 tunnels from customer routers to Cloudflare, and the Cloudflare One Appliance.
vendor: Cloudflare
website: https://developers.cloudflare.com/cloudflare-wan/
---

[Cloudflare Magic WAN](https://developers.cloudflare.com/cloudflare-wan/) joins a company's offices, data centres and devices into one network over IPsec and other tunnels that end at Cloudflare.

For third-party routers it offers a hybrid of ML-KEM-768 or ML-KEM-1024 with classical Diffie-Hellman group 20 (P-384) in [IKEv2](/protocols/ikev2/), generally available since 2026-04-30 with Cisco and Fortinet devices validated. The customer's router must support it and be configured for it.[^1][^2] The Cloudflare One Appliance uses hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) from appliance version 2026.2.0.[^3] Authentication is by pre-shared key, and Cloudflare lists signatures as "Not yet".[^1][^4] Classical key exchange cannot be disabled on the Cloudflare side, though a downgrade protection extension is in beta and must be requested per account.[^1]

{: .guidance }
> Configure the router's IKE proposal with ML-KEM-768 (or ML-KEM-1024) as an additional key exchange to DH group 20, with IKEv2 fragmentation enabled.[^1]

{: .progress }
> Downgrade protection will be enabled for all accounts "after sufficient beta testing" (2026-09-29, no date).[^6]

## Cryptographic operations

- **IKEv2 with third-party devices:** Cloudflare is the responder. [ML-KEM](/algorithms/ml-kem/) is an additional key exchange per RFC 9370 and `draft-ietf-ipsecme-ikev2-mlkem`.[^1]
- Child SAs with a classical PFS group stay protected "if the parent IKE SA was established using a hybrid ML-KEM exchange".[^1]
- **IKE authentication:** "must be Pre-Shared Key (PSK)"; IPsec signatures "Not yet".[^1][^4]
- **Appliance:** no IKE; the control plane keys ESP "over TLS 1.3 protected with hybrid ML-KEM" from 2026.2.0.[^5]

| Method | Kind |
|---|---|
| ML-KEM-768 additional to DH group 20 | hybrid, recommended |
| ML-KEM-1024 additional to DH group 20 | hybrid |
| DH group 20, 14 (2048-bit MODP), 5 (1536-bit MODP) | classical |

| Validated device | ML-KEM variant |
|---|---|
| Cisco 8000 Series Secure Routers, IOS XR 26.1.1 | ML-KEM-1024 |
| Fortinet FortiOS 7.6.6+ | ML-KEM-768 and ML-KEM-1024 |

## Versions

| Change | Version or date | Source |
|---|---|---|
| Appliance keys tunnels over TLS 1.3 with hybrid ML-KEM | 2026.2.0, 2026-02-23 |[^3][^5] |
| Hybrid IKEv2, closed beta | 2026-02-23 |[^3] |
| Hybrid IKEv2, generally available | 2026-04-30 |[^2] |
| Downgrade protection (`IKE_SA_INIT_FULL_TRANSCRIPT_AUTH`), beta | 2026-09-29 |[^6] |

## Configuration

- Router must support `IKE_INTERMEDIATE` and `IKE_FOLLOWUP_KE` (RFC 9370) and "enable IKEv2 fragmentation".[^1] The appliance needs only 2026.2.0 or later.[^5] `NULL` encryption "eliminates post-quantum protections".[^1]
- Disabling classical on Cloudflare's side: no setting (checked 2026-12-05); a customer can propose only the hybrid method from their router.
- Downgrade protection (beta, `draft-ietf-ipsecme-ikev2-downgrade-prevention`): ask the account team to enable `ipsec_downgrade_protection`; if the initiator lacks the extension "the handshake proceeds with standard IKEv2 authentication."[^1]

## Vendor commitments

- 2026-09-29: downgrade protection for all accounts after beta, no date.[^6]
- 2026-12-03: all products "fully post-quantum" in 2027;[^7] nothing specific to IPsec authentication.

## References

[^1]: Cloudflare Docs, "GRE and IPsec tunnels". https://developers.cloudflare.com/cloudflare-wan/reference/gre-ipsec-tunnels/ (accessed 2026-12-05).
[^2]: Cloudflare Blog, "Post-quantum encryption for Cloudflare IPsec is generally available", 2026-04-30. https://blog.cloudflare.com/post-quantum-ipsec/ (accessed 2026-12-05).
[^3]: Cloudflare Blog, post-quantum SASE announcement, 2026-02-23. https://blog.cloudflare.com/post-quantum-sase/ (accessed 2026-12-05). "The Cloudflare One Appliance upgrade is generally available as of appliance version 2026.2.0. The Cloudflare IPsec upgrade is in closed beta".
[^4]: Cloudflare Docs, "PQC in Cloudflare products". https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/ (accessed 2026-12-05).
[^5]: Cloudflare Docs, "Post-quantum cryptography in Cloudflare One". https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/ (accessed 2026-12-05).
[^6]: Cloudflare Blog, IPsec downgrade protection announcement, 2026-09-29. https://blog.cloudflare.com/ipsec-downgrade-protection/ (accessed 2026-12-05).
[^7]: Cloudflare Blog, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027", 2026-12-03. https://blog.cloudflare.com/project-quantum-leap/ (accessed 2026-12-05).
