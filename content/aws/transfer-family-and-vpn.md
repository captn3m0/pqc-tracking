---
title: AWS Transfer Family and VPN
description: Hybrid ML-KEM key exchange for SFTP on Transfer Family and ML-KEM rounds in Site-to-Site VPN IKEv2 tunnels.
vendor: Amazon Web Services
website: https://docs.aws.amazon.com/transfer/latest/userguide/post-quantum-security-policies.html
reviewed: 2026-12-05
---

## Summary

- Transfer Family SFTP ([SSH](/protocols/ssh/)): hybrid key exchange `mlkem768x25519-sha256`, `mlkem768nistp256-sha256` and `mlkem1024nistp384-sha384`, available through two named security policies.[^1]
- Site-to-Site VPN ([IKEv2](/protocols/ikev2/)): ML-KEM-512, ML-KEM-768 or ML-KEM-1024 as additional key exchange rounds per RFC 9370, announced 2026-11-19, available.[^2][^3]
- A VPN round marked required makes the tunnel fail when the customer gateway device lacks support.[^3]
- Transfer Family host keys and user keys: no post-quantum key type is documented (checked 2026-12-05).[^1]
- AWS Client VPN: nothing published on post-quantum algorithms (checked 2026-12-05).[^4]

{: .guidance }
> Set the Transfer Family server's SSH policy to `TransferSecurityPolicy-2025-03` or `TransferSecurityPolicy-FIPS-2025-03`.[^1]

## Cryptographic operations

- Transfer Family is the SSH server; methods combine ML-KEM-768 or ML-KEM-1024 with ECDH on P-256, P-384 or Curve25519, all hybrid; see [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/). AWS says they "might change as the draft evolves towards standardization".[^1]
- All new Transfer Family policies from 2025 include hybrid key exchange; the FIPS policy uses AWS-LC.[^1][^5] The `PQ-SSH-Experimental-2023-04` and `PQ-SSH-FIPS-Experimental-2023-04` policies are deprecated.[^5]
- New-server default policy: `TransferSecurityPolicy-2024-01` (console, API, CLI), `TransferSecurityPolicy-2018-11` (CloudFormation); the three ML-KEM methods appear under SshKexs for a subset of policies.[^5]
- Site-to-Site VPN: up to seven additional key exchange rounds after the initial Diffie-Hellman exchange (RFC 9370); tunnel keys derive from both, so hybrid. IKE method numbers: 35 (ML-KEM-512), 36 (ML-KEM-768), 37 (ML-KEM-1024).[^3]
- VPN tunnel authentication is not described; a Private CA ML-DSA certificate "can also be used with any standard-compliant mTLS client or IKEv2/IPsec peer".[^6]
- Client VPN administrator guide has no post-quantum mention (checked 2026-12-05).[^4]

## Versions

| Change | Date | Source |
|---|---|---|
| SFTP hybrid policies | 2025 (policy names `2025-03`) |[^1][^5] |
| Site-to-Site VPN ML-KEM rounds | 2026-11-19 |[^2] |

## Configuration

- Transfer Family test, with OpenSSH 9.9 as AWS's example ([OpenSSH](/software/openssh/)):[^1]

```
sftp -o KexAlgorithms=mlkem768x25519-sha256 user@s-xxxx.server.transfer.us-west-2.amazonaws.com
```

- VPN: use IKEv2, add an additional key exchange round for phase 1 and phase 2, permit method 35, 36 or 37 with `CreateVpnConnection` or `ModifyVpnTunnelOptions`; existing tunnels do not change unless configured.[^2][^3]
- Disabling classical: VPN Diffie-Hellman stays first, the ML-KEM round can be marked required;[^3] a Transfer Family policy with only post-quantum methods is not documented (checked 2026-12-05).[^1][^5]

## References

[^1]: AWS Docs, "Using hybrid post-quantum key exchange with AWS Transfer Family". https://docs.aws.amazon.com/transfer/latest/userguide/post-quantum-security-policies.html (accessed 2026-12-05)
[^2]: AWS What's New, "AWS Site-to-Site VPN now supports post-quantum key exchanges", 2026-11-19. https://aws.amazon.com/about-aws/whats-new/2026/11/site-to-site-vpn-post-quantum/ (accessed 2026-12-05)
[^3]: AWS Docs, "Data protection in AWS Site-to-Site VPN". https://docs.aws.amazon.com/vpn/latest/s2svpn/data-protection.html (accessed 2026-12-05)
[^4]: AWS Docs, "What is AWS Client VPN?". https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html (accessed 2026-12-05)
[^5]: AWS Docs, "Security policies for AWS Transfer Family servers". https://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html (accessed 2026-12-05)
[^6]: AWS, "Migrating to quantum-resistant cryptography". https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/ (accessed 2026-12-05)
