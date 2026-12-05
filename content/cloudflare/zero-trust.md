---
title: Cloudflare One
description: The device client, Gateway, Access tokens and the SSH proxy in Cloudflare's Zero Trust platform.
vendor: Cloudflare
website: https://developers.cloudflare.com/cloudflare-one/
reviewed: 2026-12-05
---

Cloudflare One is Cloudflare's Zero Trust and SASE platform. This page covers the Cloudflare One Client (formerly WARP), Gateway, Access and Access for Infrastructure SSH. Site-to-site IPsec is on the [Cloudflare WAN](/cloudflare/magic-wan/) page, and the `cloudflared` connector is on the [Tunnel](/cloudflare/tunnel/) page.

## Summary

- Device client: hybrid key agreement ([X25519MLKEM768](/algorithms/x25519mlkem768/)) is the default on devices using the MASQUE tunnel protocol, which is itself the default.[^1][^2]
- The WireGuard tunnel protocol remains selectable. The documentation says post-quantum cryptography "requires the MASQUE protocol".[^2]
- Gateway: hybrid key agreement towards a third-party site when that site supports it.[^3]
- SSH proxy: hybrid key exchange [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) by default. Host keys and short-lived certificates are classical.[^1][^4]
- Access tokens are signed with RS256, which is classical.[^5]
- Authentication is classical throughout. Cloudflare lists signatures as "Not yet" for the client and has a company-wide target of 2027.[^1][^6]

## Cryptographic operations

### Device client tunnel

The Cloudflare One Client is the TLS client; Cloudflare is the server. With the MASQUE protocol the client "uses the MASQUE protocol to connect from the device to Cloudflare's global network, using TLS 1.3 with hybrid ML-KEM".[^7] Cloudflare's status table gives the group as X25519MLKEM768 and signatures as "Not yet".[^1] See [TLS 1.3](/protocols/tls-1.3/).

The device tunnel protocol setting has two values: **MASQUE** (default), which "Establishes an HTTP/3 connection to Cloudflare", and **WireGuard**.[^8] The documentation does not describe any post-quantum key agreement for the WireGuard option (checked 2026-12-05).

Cloudflare Mesh "inherits its post-quantum protection from the Cloudflare One Client connection".[^1]

In a 2025 post Cloudflare said that inside its FIPS boundary the client used `P256Kyber768Draft00`, a hybrid of P-256 and a pre-standard version of ML-KEM-768.[^9] The current documentation names only X25519MLKEM768 and does not mention a FIPS variant.[^1] The two sources differ; the documentation is newer.

### Gateway

Gateway inspects HTTPS traffic leaving for the public Internet, so it is a TLS client towards third-party sites. "Gateway supports post-quantum cryptography using a hybrid key exchange with X25519 and MLKEM768 over TLS 1.3."[^3] This applies "as long as the third-party website that is being inspected supports post-quantum key agreement".[^7]

Gateway's FIPS mode is different: "FIPS compliance currently requires TLS version 1.2."[^3] Gateway's hybrid key exchange is described only for TLS 1.3. The documentation does not say what key agreement Gateway uses in FIPS mode (checked 2026-12-05).

### Access application tokens

After a user signs in, Access issues a JSON Web Token ([JOSE](/protocols/jose/)) that the protected application verifies. Access is the signer. The published keys carry `"alg": "RS256"`, and the validation guide tells the application to "Select the RS256 algorithm".[^5] This is classical ([RSA](/algorithms/rsa/)); no other algorithm is documented (checked 2026-12-05).

"By default, Access rotates the signing key every 6 weeks", and "Previous keys remain valid for 7 days after rotation".[^5]

### Access for Infrastructure SSH

Cloudflare runs an [SSH](/protocols/ssh/) proxy between the user and the target server. "Cloudflare's SSH proxy defaults to post-quantum encryption across both ingress and egress SSH connections using the `mlkem768x25519-sha256` key exchange algorithm."[^4]

Authentication is classical. Cloudflare's status table lists host keys and short-lived certificates as "Not yet".[^1] The example certificate authority key in the setup guide is of type `ecdsa-sha2-nistp256`.[^4] See [ECDSA P-256](/algorithms/ecdsa-p256/).

### Browser access to applications

A browser reaching an Access-protected application connects through Cloudflare's edge, covered on [Visitor connections](/cloudflare/visitor-connections/). The onward leg to a self-hosted application usually runs through [Tunnel](/cloudflare/tunnel/).[^7]

## Versions

| Change | Version or date | Source |
|---|---|---|
| Client support for hybrid key agreement over MASQUE | desktop 2025.5.893.0, iOS 1.11, Android 2.4.2 |[^9] |
| `enable_post_quantum` MDM parameter | Windows, macOS, Linux 2025.5.735.1; iOS 1.10; Android and ChromeOS 2.4 |[^2] |
| Gateway, client and WAN on-ramps all offer hybrid key agreement | 2026-02-23 |[^10] |

## Configuration

### Enabling PQC

Nothing to enable when the device uses MASQUE: post-quantum cryptography "is enabled by default on all devices using MASQUE".[^2]

The MDM parameter `enable_post_quantum` controls it per device:[^2]

- `false`: "Disables post-quantum key agreement."
- `true`: "Enables post-quantum key agreement for all traffic through the WARP tunnel."

### Disabling classical algorithms

**Device client: possible, by the administrator.** In 2025 Cloudflare described the `enable_post_quantum` MDM flag as one that "will activate PQC without downgrades", and a separate service-side flag with three states: no PQC, "PQC downgrades allowed" and "PQC only".[^9] Cloudflare said then that it planned to move all clients to "PQC only" by mid-2026.[^9] Whether that happened is not stated in the current documentation, whose description of `enable_post_quantum` no longer mentions downgrades (checked 2026-12-05).[^2]

**Gateway: not possible.** No setting is documented that makes Gateway refuse sites without post-quantum key agreement.

**Access tokens and SSH authentication: not possible.** No post-quantum option exists yet.

## Vendor commitments

- **Made 2026-12-03.** "We are in the process of adding support for post-quantum certificates in Cloudflare One." On Access for Infrastructure SSH: "This product is also being upgraded to support post-quantum client certificates." The timeline in the same post gives 2027 Q2 for "post-quantum JWT tokens and post-quantum encrypted and authenticated TLS and SSH".[^6]
- **Superseded, made 2026-04-07.** The earlier roadmap gave early 2028 for Cloudflare One authentication.[^11]
- **Made 2025-09-24, outcome not published.** "We plan to enter Phase 2 — where the API flag is set to 'PQC only' in order to provide security against downgrade attacks — by summer of mid 2026."[^9]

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
