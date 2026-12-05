---
title: Cloudflare One
description: The device client, Gateway, Access tokens and the SSH proxy in Cloudflare's Zero Trust platform.
vendor: Cloudflare
website: https://developers.cloudflare.com/cloudflare-one/
reviewed: 2026-12-05
---

## Summary

- Device client: hybrid key agreement ([X25519MLKEM768](/algorithms/x25519mlkem768/)) is the default on devices using the MASQUE tunnel protocol, which is itself the default; WireGuard remains selectable and post-quantum cryptography "requires the MASQUE protocol".[^1][^2]
- Gateway: hybrid key agreement towards a third-party site when that site supports it.[^3]
- SSH proxy: hybrid key exchange [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) by default; host keys and short-lived certificates are classical.[^1][^4]
- Access tokens are signed with RS256, which is classical.[^5]
- Authentication is classical throughout; Cloudflare lists signatures as "Not yet" for the client and has a company-wide target of 2027.[^1][^6]

{: .target }
> 2027 Q2: "post-quantum JWT tokens and post-quantum encrypted and authenticated TLS and SSH."[^6]

{: .guidance }
> Set the MDM parameter `enable_post_quantum` to `true` to enable post-quantum key agreement for all traffic through the tunnel; `false` disables it.[^2]

## Cryptographic operations

- **Device client:** TLS client over MASQUE, "TLS 1.3 with hybrid ML-KEM";[^7] X25519MLKEM768, signatures "Not yet".[^1] See [TLS 1.3](/protocols/tls-1.3/). Protocol setting: **MASQUE** (default) or **WireGuard**; no post-quantum key agreement documented for WireGuard (checked 2026-12-05).[^8] Cloudflare Mesh "inherits its post-quantum protection from the Cloudflare One Client connection".[^1]
- **FIPS variant:** a 2025 post said the client used `P256Kyber768Draft00` inside its FIPS boundary;[^9] the newer documentation names only X25519MLKEM768.[^1]
- **Gateway:** TLS client towards third-party sites using "a hybrid key exchange with X25519 and MLKEM768 over TLS 1.3".[^3][^7] FIPS mode "requires TLS version 1.2"; its key agreement is not stated (checked 2026-12-05).[^3]
- **Access tokens:** Access signs JWTs ([JOSE](/protocols/jose/)) with `RS256` ([RSA](/algorithms/rsa/)); no other algorithm documented (checked 2026-12-05). Keys rotate every 6 weeks; previous keys valid 7 days.[^5]
- **Access for Infrastructure SSH:** [SSH](/protocols/ssh/) proxy "defaults to post-quantum encryption" with `mlkem768x25519-sha256`; host keys and short-lived certificates "Not yet"; example CA key `ecdsa-sha2-nistp256` ([ECDSA P-256](/algorithms/ecdsa-p256/)).[^1][^4]
- **Browser access:** via the edge ([Visitor connections](/cloudflare/visitor-connections/)), usually onward through [Tunnel](/cloudflare/tunnel/).[^7]

## Versions

| Change | Version or date | Source |
|---|---|---|
| Client hybrid key agreement over MASQUE | desktop 2025.5.893.0, iOS 1.11, Android 2.4.2 |[^9] |
| `enable_post_quantum` MDM parameter | Windows, macOS, Linux 2025.5.735.1; iOS 1.10; Android and ChromeOS 2.4 |[^2] |
| Gateway, client and WAN on-ramps all offer hybrid key agreement | 2026-02-23 |[^10] |

## Configuration

- Enabling: nothing on MASQUE; "enabled by default on all devices using MASQUE".[^2] `enable_post_quantum` `false`: "Disables post-quantum key agreement."; `true`: "Enables post-quantum key agreement for all traffic through the WARP tunnel."[^2]
- Disabling classical, device client: in 2025 Cloudflare described `enable_post_quantum` as activating PQC "without downgrades", plus a service-side flag (no PQC, "PQC downgrades allowed", "PQC only") with "PQC only" planned for all clients by mid-2026.[^9] The current documentation no longer mentions downgrades and does not say whether that happened (checked 2026-12-05).[^2]
- Gateway, Access tokens and SSH authentication: no way to disable classical; no post-quantum option yet.

## Vendor commitments

- 2026-12-03: "We are in the process of adding support for post-quantum certificates in Cloudflare One"; SSH "being upgraded to support post-quantum client certificates"; 2027 Q2 as above.[^6]
- Superseded, 2026-04-07: Cloudflare One authentication early 2028.[^11]

## References

[^1]: Cloudflare Docs, "PQC in Cloudflare products". https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/ (accessed 2026-12-05).
[^2]: Cloudflare Docs, device client MDM "Parameters", `enable_post_quantum`. https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/parameters/ (accessed 2026-12-05).
[^3]: Cloudflare Docs, "TLS decryption", Post-quantum support. https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/tls-decryption/#post-quantum-support (accessed 2026-12-05).
[^4]: Cloudflare Docs, "SSH with Access for Infrastructure". https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-infrastructure-access/ (accessed 2026-12-05).
[^5]: Cloudflare Docs, "Validate JWTs". https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/ (accessed 2026-12-05).
[^6]: Cloudflare Blog, "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027", 2026-12-03. https://blog.cloudflare.com/project-quantum-leap/ (accessed 2026-12-05).
[^7]: Cloudflare Docs, "Post-quantum cryptography in Cloudflare One". https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/ (accessed 2026-12-05).
[^8]: Cloudflare Docs, "Device client settings", Device tunnel protocol. https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/ (accessed 2026-12-05).
[^9]: Cloudflare Blog, post-quantum WARP client announcement, 2025-09-24. https://blog.cloudflare.com/post-quantum-warp/ (accessed 2026-12-05).
[^10]: Cloudflare Blog, post-quantum SASE announcement, 2026-02-23. https://blog.cloudflare.com/post-quantum-sase/ (accessed 2026-12-05).
[^11]: Cloudflare Blog, "Cloudflare targets 2029 for full post-quantum security", 2026-04-07. https://blog.cloudflare.com/post-quantum-roadmap/ (accessed 2026-12-05).
