---
title: GitHub Actions
description: CI service with OIDC tokens, encrypted secrets, attestations and runners.
vendor: GitHub
website: https://docs.github.com/en/actions
---

[GitHub Actions](https://docs.github.com/en/actions) is GitHub's workflow automation, which runs jobs on repository events and gives them OIDC tokens, encrypted secrets and artifact attestations.

OIDC tokens are signed with RS256 ([RSA](/algorithms/rsa/)), the only [algorithm the issuer advertises](https://token.actions.githubusercontent.com/.well-known/openid-configuration). Secrets are encrypted by the client with libsodium sealed boxes, which use ["X25519 and XSalsa20-Poly1305"](https://docs.github.com/en/rest/guides/encrypting-secrets-for-the-rest-api) ([X25519](/algorithms/x25519/)). Artifact attestations use Sigstore, and [GitHub does not document the algorithms](https://docs.github.com/en/actions/concepts/security/artifact-attestations). GitHub has announced no post-quantum option and no commitment for any of these, and there are no settings to change the algorithms.

## Mitigation

There is nothing to configure on the user's side: the OIDC signing algorithm, the secret encryption and the attestation algorithms cannot be changed.
