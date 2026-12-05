---
title: Cloudflare One
description: The device client, Gateway, Access tokens and the SSH proxy in Cloudflare's Zero Trust platform.
vendor: Cloudflare
website: https://developers.cloudflare.com/cloudflare-one/
---

[Cloudflare One](https://developers.cloudflare.com/cloudflare-one/) is Cloudflare's zero trust service, made of a device client, a secure web gateway, an SSH proxy and an access service that issues tokens.

The device client uses hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) by default on the MASQUE tunnel protocol, which is itself the default. WireGuard remains selectable, and post-quantum cryptography ["requires the MASQUE protocol"](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/). The Gateway uses hybrid key agreement towards a [third-party site when that site supports it](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/tls-decryption/#post-quantum-support). The SSH proxy uses hybrid [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) by default, with [classical host keys and short-lived certificates](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-infrastructure-access/). Access tokens are signed with RS256, and Cloudflare lists signatures as "Not yet" for the client, so authentication is classical throughout, [against a company-wide target of 2027](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/).

{: .target }
> 2027 Q2: ["post-quantum JWT tokens and post-quantum encrypted and authenticated TLS and SSH."](https://blog.cloudflare.com/project-quantum-leap/)

{: .guidance }
> Set the MDM parameter `enable_post_quantum` to `true` to enable post-quantum key agreement for all traffic through the tunnel; [`false` disables it](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/parameters/).

## Cryptographic operations

- **Device client:** TLS client over MASQUE, ["TLS 1.3 with hybrid ML-KEM"](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/); X25519MLKEM768, signatures ["Not yet"](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/). See [TLS 1.3](/protocols/tls-1.3/). Protocol setting: **MASQUE** (default) or **WireGuard**; no [post-quantum key agreement documented for WireGuard](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/). Cloudflare Mesh "inherits its post-quantum protection from the Cloudflare One Client connection".
- **FIPS variant:** a 2025 post said the [client used `P256Kyber768Draft00` inside its FIPS boundary](https://blog.cloudflare.com/post-quantum-warp/); the newer documentation names only X25519MLKEM768.
- **Gateway:** TLS client towards third-party sites using ["a hybrid key exchange with X25519 and MLKEM768 over TLS 1.3"](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/tls-decryption/#post-quantum-support). FIPS mode "requires TLS version 1.2"; its key agreement is not stated.
- **Access tokens:** Access signs JWTs ([JOSE](/protocols/jose/)) with `RS256` ([RSA](/algorithms/rsa/)); no other algorithm documented. Keys rotate every 6 weeks; [previous keys valid 7 days](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/).
- **Access for Infrastructure SSH:** [SSH](/protocols/ssh/) proxy ["defaults to post-quantum encryption"](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-infrastructure-access/) with `mlkem768x25519-sha256`; host keys and short-lived certificates "Not yet"; example CA key `ecdsa-sha2-nistp256` ([ECDSA P-256](/algorithms/ecdsa-p256/)).
- **Browser access:** via the edge ([Visitor connections](/cloudflare/visitor-connections/)), usually onward through [Tunnel](/cloudflare/tunnel/).

## Versions

| Change | Version or date | Source |
|---|---|---|
| Client hybrid key agreement over MASQUE | desktop 2025.5.893.0, iOS 1.11, Android 2.4.2 | [announcement](https://blog.cloudflare.com/post-quantum-warp/) |
| `enable_post_quantum` MDM parameter | Windows, macOS, Linux 2025.5.735.1; iOS 1.10; Android and ChromeOS 2.4 | [docs](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/parameters/) |
| Gateway, client and WAN on-ramps all offer hybrid key agreement | 2026-02-23 | [announcement](https://blog.cloudflare.com/post-quantum-sase/) |

## Configuration

- Enabling: nothing on MASQUE; ["enabled by default on all devices using MASQUE"](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/parameters/). `enable_post_quantum` `false`: "Disables post-quantum key agreement."; `true`: "Enables post-quantum key agreement for all traffic through the WARP tunnel."
- Disabling classical, device client: in 2025 Cloudflare described `enable_post_quantum` as activating PQC "without downgrades", plus a service-side flag (no PQC, "PQC downgrades allowed", "PQC only") with "PQC only" [planned for all clients by mid-2026](https://blog.cloudflare.com/post-quantum-warp/). The current documentation no longer mentions downgrades and does not say whether that happened.
- Gateway, Access tokens and SSH authentication: no way to disable classical; no post-quantum option yet.

## Vendor commitments

- 2026-12-03: "We are in the process of adding support for post-quantum certificates in Cloudflare One"; SSH "being upgraded to support post-quantum client certificates"; [2027 Q2 as above](https://blog.cloudflare.com/project-quantum-leap/).
- Superseded, 2026-04-07: [Cloudflare One authentication early 2028](https://blog.cloudflare.com/post-quantum-roadmap/).
