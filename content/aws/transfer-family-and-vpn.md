---
title: AWS Transfer Family and VPN
description: Hybrid ML-KEM key exchange for SFTP on Transfer Family and ML-KEM rounds in Site-to-Site VPN IKEv2 tunnels.
vendor: Amazon Web Services
website: https://docs.aws.amazon.com/transfer/latest/userguide/post-quantum-security-policies.html
---

[AWS Transfer Family](https://docs.aws.amazon.com/transfer/latest/userguide/post-quantum-security-policies.html) runs managed SFTP servers, and AWS Site-to-Site VPN connects a customer's network to AWS over IPsec tunnels.

Transfer Family SFTP offers the hybrid [SSH](/protocols/ssh/) key exchanges `mlkem768x25519-sha256`, `mlkem768nistp256-sha256` and [`mlkem1024nistp384-sha384` through two named security policies](https://docs.aws.amazon.com/transfer/latest/userguide/post-quantum-security-policies.html). Site-to-Site VPN supports ML-KEM-512, ML-KEM-768 or ML-KEM-1024 as additional key exchange rounds in [IKEv2](/protocols/ikev2/) per RFC 9370, announced 2026-11-19. A round marked required makes the tunnel fail [when the customer gateway device lacks support](https://aws.amazon.com/about-aws/whats-new/2026/11/site-to-site-vpn-post-quantum/). No post-quantum key type is documented for Transfer Family host keys or user keys, and AWS has published [nothing on post-quantum algorithms for Client VPN](https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html).

{: .guidance }
> Set the Transfer Family server's SSH policy to `TransferSecurityPolicy-2025-03` or `TransferSecurityPolicy-FIPS-2025-03`.

## Cryptographic operations

- Transfer Family is the SSH server; methods combine ML-KEM-768 or ML-KEM-1024 with ECDH on P-256, P-384 or Curve25519, all hybrid; see [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/). AWS says they ["might change as the draft evolves towards standardization"](https://docs.aws.amazon.com/transfer/latest/userguide/post-quantum-security-policies.html).
- All new Transfer Family policies from 2025 include hybrid key exchange; the [FIPS policy uses AWS-LC](https://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html). The `PQ-SSH-Experimental-2023-04` and `PQ-SSH-FIPS-Experimental-2023-04` policies are deprecated.
- New-server default policy: `TransferSecurityPolicy-2024-01` (console, API, CLI), `TransferSecurityPolicy-2018-11` (CloudFormation); the three ML-KEM methods appear under SshKexs for a subset of policies.
- Site-to-Site VPN: up to seven additional key exchange rounds after the initial Diffie-Hellman exchange (RFC 9370); tunnel keys derive from both, so hybrid. IKE method numbers: 35 (ML-KEM-512), 36 (ML-KEM-768), 37 ([ML-KEM-1024](https://docs.aws.amazon.com/vpn/latest/s2svpn/data-protection.html)).
- VPN tunnel authentication is not described; a Private CA ML-DSA certificate ["can also be used with any standard-compliant mTLS client or IKEv2/IPsec peer"](https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/).
- Client [VPN administrator guide has no post-quantum mention](https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html).

## Versions

| Change | Date | Source |
|---|---|---|
| SFTP hybrid policies | 2025 (policy names `2025-03`) | [docs](https://docs.aws.amazon.com/transfer/latest/userguide/post-quantum-security-policies.html) |
| Site-to-Site VPN ML-KEM rounds | 2026-11-19 | [announcement](https://aws.amazon.com/about-aws/whats-new/2026/11/site-to-site-vpn-post-quantum/) |

## Configuration

- [Transfer Family test](https://docs.aws.amazon.com/transfer/latest/userguide/post-quantum-security-policies.html), with OpenSSH 9.9 as AWS's example ([OpenSSH](/software/openssh/)):

```
sftp -o KexAlgorithms=mlkem768x25519-sha256 user@s-xxxx.server.transfer.us-west-2.amazonaws.com
```

- VPN: use IKEv2, add an additional key exchange round for phase 1 and phase 2, permit method 35, 36 or 37 with `CreateVpnConnection` or `ModifyVpnTunnelOptions`; [existing tunnels do not change unless configured](https://aws.amazon.com/about-aws/whats-new/2026/11/site-to-site-vpn-post-quantum/).
- Disabling classical: VPN Diffie-Hellman stays first, the [ML-KEM round can be marked required](https://docs.aws.amazon.com/vpn/latest/s2svpn/data-protection.html); a Transfer Family policy with only [post-quantum methods is not documented](https://docs.aws.amazon.com/transfer/latest/userguide/post-quantum-security-policies.html).
