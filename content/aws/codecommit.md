---
title: AWS CodeCommit SSH
description: SSH access to Git repositories on AWS CodeCommit.
vendor: Amazon Web Services
website: https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html
reviewed: 2026-12-05
---

## Summary

- CodeCommit accepts SSH public keys "encoded in ssh-rsa format or PEM format", 2048 to 16384 bits, associated with an IAM user; no other key type is documented.[^1]
- AWS publishes SHA256 and MD5 fingerprints of the server per Region, without naming the host key type.[^2]
- AWS lists post-quantum key exchange for the CodeCommit control plane only; nothing is published for the Git connection endpoints (checked 2026-12-05).[^3]
- The SSH server software is not documented (checked 2026-12-05).
- CodeCommit reopened to new customers on 2025-11-24.[^4]

## Cryptographic operations

CodeCommit is the [SSH](/protocols/ssh/) server on `git-codecommit.<region>.amazonaws.com`, one endpoint per Region.[^2]

### User keys

- RSA ([RSA](/algorithms/rsa/)) only: the public key must be in `ssh-rsa` or PEM format, minimum 2048 bits, maximum 16384 bits; classical.[^1]
- "If you provide your public key in another format or size, you will see an error message stating that the key format is not valid."[^1]
- The guide's examples generate `ssh-keygen` RSA keys.[^5]

### Host keys and key exchange

- Host key type and key exchange algorithms: not documented (checked 2026-12-05); the proof records what the server offers.
- Fingerprints are "unique for every AWS Region".[^5]

### Control plane

- AWS's readiness table says, for CodeCommit and CodeDeploy together: "On the control plane, hybrid PQ key exchange launched in endpoints in commercial and US GovCloud regions". That row covers API endpoints, not the Git SSH endpoints.[^3]
- See [AWS](/aws/) and [Transfer Family and VPN](/aws/transfer-family-and-vpn/), where AWS does document hybrid SSH key exchange for a different service.

## Service status

- 2024-07: AWS "announced plans to de-emphasize AWS CodeCommit".[^4]
- 2025-11-24: "CodeCommit is returning to full General Availability, effective immediately"; "New customer sign-ups are open as of today."[^4][^6]
- The roadmap in that post lists Git LFS (Q1 2026) and two new Regions (from Q3 2026); no SSH or post-quantum item (checked 2026-12-05).[^4]

## HTTPS

- Nothing published on post-quantum algorithms for Git over HTTPS (checked 2026-12-05).[^3]

## Vendor commitments

- Nothing published for CodeCommit SSH (checked 2026-12-05).

## Proofs

The proof below records what the server offers.

```proof
aws-codecommit-ssh
```

## References

[^1]: AWS IAM User Guide, "Use SSH keys and SSH with CodeCommit". https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_ssh-keys.html (accessed 2026-12-05)
[^2]: AWS CodeCommit User Guide, "Regions and Git connection endpoints". https://docs.aws.amazon.com/codecommit/latest/userguide/regions.html (accessed 2026-12-05)
[^3]: AWS, "Post-Quantum Confidentiality Readiness on AWS". https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/ (accessed 2026-12-05)
[^4]: AWS DevOps Blog, "The Future of AWS CodeCommit". https://aws.amazon.com/blogs/devops/aws-codecommit-returns-to-general-availability/ (accessed 2026-12-05)
[^5]: AWS CodeCommit User Guide, "Setup steps for SSH connections to AWS CodeCommit repositories on Linux, macOS, or Unix". https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-ssh-unixes.html (accessed 2026-12-05)
[^6]: AWS DevOps Blog, "How to migrate your AWS CodeCommit repository to another Git provider". https://aws.amazon.com/blogs/devops/how-to-migrate-your-aws-codecommit-repository-to-another-git-provider/ (accessed 2026-12-05)
