---
title: AWS CodeCommit SSH
description: SSH access to Git repositories on AWS CodeCommit.
vendor: Amazon Web Services
website: https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html
reviewed: 2026-12-05
---

## Summary

- CodeCommit accepts SSH public keys "encoded in ssh-rsa format or PEM format", 2048 to 16384 bits ([RSA](/algorithms/rsa/)); no other key type is documented.[^1]
- AWS lists post-quantum key exchange for the CodeCommit control plane only; nothing is published for the Git connection endpoints or for Git over HTTPS (checked 2026-12-05).[^3]
- No commitment for CodeCommit SSH is published (checked 2026-12-05); the proof records what the server offers.

## Mitigation

No mitigation is published by AWS (checked 2026-12-05). AWS lists hybrid key exchange on the CodeCommit control plane, which is covered on [AWS](/aws/).

## Proofs

```proof
aws-codecommit-ssh
```

## References

[^1]: AWS IAM User Guide, "Use SSH keys and SSH with CodeCommit". https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_ssh-keys.html (accessed 2026-12-05)
[^3]: AWS, "Post-Quantum Confidentiality Readiness on AWS". https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/ (accessed 2026-12-05)
