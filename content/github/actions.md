---
title: GitHub Actions
description: CI service with OIDC tokens, encrypted secrets, attestations and runners.
vendor: GitHub
website: https://docs.github.com/en/actions
reviewed: 2026-12-05
---

## Summary

- OIDC tokens are signed with RS256 ([RSA](/algorithms/rsa/)), the only algorithm the issuer advertises.[^2]
- Secrets are encrypted by the client with libsodium sealed boxes, which use "X25519 and XSalsa20-Poly1305" ([X25519](/algorithms/x25519/)).[^3][^7]
- Artifact attestations use Sigstore; the algorithms are not documented by GitHub.[^4]
- GitHub has announced no post-quantum option and no commitment for any of these, and there are no settings to change the algorithms (checked 2026-12-05).

## Mitigation

No mitigation is published by GitHub (checked 2026-12-05).

## References

[^2]: GitHub Actions OIDC discovery document. `"id_token_signing_alg_values_supported": ["RS256"]`. https://token.actions.githubusercontent.com/.well-known/openid-configuration (accessed 2026-12-05)
[^3]: GitHub Docs, "Encrypting secrets for the REST API". https://docs.github.com/en/rest/guides/encrypting-secrets-for-the-rest-api (accessed 2026-12-05)
[^4]: GitHub Docs, "Artifact attestations". https://docs.github.com/en/actions/concepts/security/artifact-attestations (accessed 2026-12-05)
[^7]: libsodium documentation, "Sealed boxes". https://doc.libsodium.org/public-key_cryptography/sealed_boxes (accessed 2026-12-05)
