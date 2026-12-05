---
title: AWS Transfer Family and VPN
description: Hybrid ML-KEM key exchange for SFTP on Transfer Family and ML-KEM rounds in Site-to-Site VPN IKEv2 tunnels.
vendor: Amazon Web Services
website: https://docs.aws.amazon.com/transfer/latest/userguide/post-quantum-security-policies.html
reviewed: 2026-12-05
---

Two AWS services let customers set key exchange on a connection AWS terminates: Transfer Family (SFTP over [SSH](/protocols/ssh/)) and Site-to-Site VPN ([IKEv2](/protocols/ikev2/)). Both need customer configuration.

## Summary

- Transfer Family SFTP: hybrid SSH key exchange `mlkem768x25519-sha256`, `mlkem768nistp256-sha256` and `mlkem1024nistp384-sha384`, available through two named security policies.[^1]
- Site-to-Site VPN: ML-KEM-512, ML-KEM-768 or ML-KEM-1024 as additional IKEv2 key exchange rounds per RFC 9370, announced 2026-11-19, available.[^2][^3]
- A VPN round marked required makes the tunnel fail when the customer gateway device lacks support.[^3]
- Transfer Family host keys and user keys: the pages read document no post-quantum key type (checked 2026-12-05).[^1]
- AWS Client VPN: nothing published on post-quantum algorithms (checked 2026-12-05).[^4]

## Cryptographic operations

### Transfer Family SFTP key exchange

Transfer Family is the SSH server. Key exchange establishes session keys. AWS lists the methods as combining ML-KEM-768 and ML-KEM-1024 with ECDH over P-256, P-384 or Curve25519: `mlkem768nistp256-sha256`, `mlkem1024nistp384-sha384`, `mlkem768x25519-sha256`.[^1] These are hybrid. See [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/). AWS notes the methods "might change as the draft evolves towards standardization".[^1]

The SSH policies that support them are `TransferSecurityPolicy-2025-03` and `TransferSecurityPolicy-FIPS-2025-03`.[^1] The security policy page adds: "Starting in 2025, all new AWS Transfer Family security policies include post-quantum cryptographic support using hybrid key exchange algorithms."[^5] The FIPS policy is described as using AWS-LC.[^1] The earlier policies `TransferSecurityPolicy-PQ-SSH-Experimental-2023-04` and `TransferSecurityPolicy-PQ-SSH-FIPS-Experimental-2023-04` are deprecated.[^5]

The default policy for new servers from console, API or CLI is `TransferSecurityPolicy-2024-01`, and `TransferSecurityPolicy-2018-11` for CloudFormation defaults.[^5] AWS's policy table lists the three ML-KEM methods under SshKexs for a subset of policies.[^5]

### Site-to-Site VPN

AWS terminates the tunnel. "You can add up to seven additional key exchange rounds after the initial Diffie-Hellman exchange, as defined in RFC 9370. If a round uses ML-KEM ... the tunnel keys are derived from both the Diffie-Hellman exchange and the ML-KEM exchange." This is hybrid key establishment.[^3] IKE method numbers: 35 (ML-KEM-512), 36 (ML-KEM-768), 37 (ML-KEM-1024).[^3]

Tunnel authentication is not described on the pages read. Separately, AWS says a Private CA ML-DSA certificate "can also be used with any standard-compliant mTLS client or IKEv2/IPsec peer".[^6]

### Client VPN

The Client VPN administrator guide page read has no mention of post-quantum algorithms (checked 2026-12-05).[^4]

## Versions

| Change | Date | Source |
|---|---|---|
| SFTP hybrid policies | 2025 (policy names `2025-03`) |[^1][^5] |
| Site-to-Site VPN ML-KEM rounds | 2026-11-19 |[^2] |

## Configuration

### Enabling PQC

Transfer Family: set the server's SSH policy to one of the two names above, then test with a client that supports one method, for example:

```
sftp -o KexAlgorithms=mlkem768x25519-sha256 user@s-xxxx.server.transfer.us-west-2.amazonaws.com
```

AWS gives OpenSSH 9.9 as an example client; see [OpenSSH](/software/openssh/).[^1]

Site-to-Site VPN: use IKEv2, add an additional key exchange round for phase 1 and phase 2, and permit method 35, 36 or 37, with `CreateVpnConnection` or `ModifyVpnTunnelOptions`. "Existing tunnels don't change unless you configure these options."[^2][^3]

### Disabling classical algorithms

- VPN: the classical Diffie-Hellman exchange remains first; the additional ML-KEM round can be marked required.[^3]
- Transfer Family: a policy that lists only post-quantum methods is not documented (checked 2026-12-05); the 2025-03 policies are described as hybrid.[^1][^5]

## References

[^1]: AWS Docs, "Using hybrid post-quantum key exchange with AWS Transfer Family". https://docs.aws.amazon.com/transfer/latest/userguide/post-quantum-security-policies.html (accessed 2026-12-05)
[^2]: AWS What's New, "AWS Site-to-Site VPN now supports post-quantum key exchanges", 2026-11-19. https://aws.amazon.com/about-aws/whats-new/2026/11/site-to-site-vpn-post-quantum/ (accessed 2026-12-05)
[^3]: AWS Docs, "Data protection in AWS Site-to-Site VPN". https://docs.aws.amazon.com/vpn/latest/s2svpn/data-protection.html (accessed 2026-12-05)
[^4]: AWS Docs, "What is AWS Client VPN?". https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html (accessed 2026-12-05)
[^5]: AWS Docs, "Security policies for AWS Transfer Family servers". https://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html (accessed 2026-12-05)
[^6]: AWS, "Migrating to quantum-resistant cryptography". https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/ (accessed 2026-12-05)
