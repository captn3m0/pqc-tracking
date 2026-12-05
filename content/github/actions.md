---
title: GitHub Actions
description: CI service with OIDC tokens, encrypted secrets, attestations and runners.
vendor: GitHub
website: https://docs.github.com/en/actions
reviewed: 2026-12-05
---

GitHub Actions runs workflows on hosted or self-hosted runners. It issues signed identity tokens to jobs, stores secrets that clients encrypt to a public key, and produces signed attestations for build outputs.

## Summary

- Every operation on this page is classical. GitHub has announced no post-quantum option for any of them (checked 2026-12-05).
- OIDC tokens are signed with RS256, the only algorithm the issuer advertises.[^2]
- Secrets are encrypted by the client with libsodium to a public key that GitHub publishes.[^3]
- Artifact attestations use Sigstore; the algorithms are not documented by GitHub.[^4]
- No commitments have been published, and there are no settings to change the algorithms.

## Cryptographic operations

### OIDC tokens

GitHub is the issuer and signer. A job can request a JSON Web Token ([JOSE](/protocols/jose/)) from `https://token.actions.githubusercontent.com` and present it to a cloud provider, which verifies the signature.[^1]

GitHub's documentation describes the `alg` header only as "The algorithm used by the OIDC provider".[^1] The issuer's discovery document, which the documentation points to, lists one value for `id_token_signing_alg_values_supported`: `RS256` ([RSA](/algorithms/rsa/)).[^2] The key size is not documented. State: classical.

Tokens are short-lived, so this is authentication at the time of use. The party relying on the token decides which algorithms it accepts; it cannot ask GitHub for a different one.

### Secrets

GitHub publishes a public key per repository, organization or environment. A client encrypts each secret before sending it: "To use these endpoints, you must encrypt the secret value using libsodium."[^3] The Node.js example on that page calls `crypto_box_seal`, libsodium's sealed box.[^3] The libsodium documentation says "Sealed boxes leverage the `crypto_box` construction, which uses X25519 and XSalsa20-Poly1305".[^7] That is [X25519](/algorithms/x25519/) key agreement. State: classical.

This is encryption to a stored ciphertext, not a signature. It applies to secrets set through the REST API.

### Artifact attestations

GitHub signs and verifies attestations with Sigstore. "Public repositories that generate artifact attestations use the Sigstore Public Good Instance." Private repositories "use GitHub's Sigstore instance", which "does not have a transparency log and only federates with GitHub Actions".[^4] GitHub does not document the signature algorithms (checked 2026-12-05).

Creating an immutable release "automatically generates a release attestation".[^5] Attestations are verified with the [GitHub CLI](/github/cli/).

Attestations are stored and checked later, so these are signatures at rest.

### Runners

A self-hosted runner is a TLS client. "The host machine must be able to make outbound HTTPS connections over port 443", to hosts including `github.com`, `api.github.com` and `*.actions.githubusercontent.com`.[^6] What those endpoints negotiate is covered on the [HTTPS](/github/https/) page. What the runner offers is not documented.

## Configuration

### Enabling PQC

Not possible. No post-quantum algorithm is offered for tokens, secrets or attestations.

### Disabling classical algorithms

Not possible. There is no alternative to switch to.

## Vendor commitments

None published (checked 2026-12-05).

## References

[^1]: GitHub Docs, "OpenID Connect reference". https://docs.github.com/en/actions/reference/security/oidc (accessed 2026-12-05)
[^2]: GitHub Actions OIDC discovery document. `"id_token_signing_alg_values_supported": ["RS256"]`. https://token.actions.githubusercontent.com/.well-known/openid-configuration (accessed 2026-12-05)
[^3]: GitHub Docs, "Encrypting secrets for the REST API". https://docs.github.com/en/rest/guides/encrypting-secrets-for-the-rest-api (accessed 2026-12-05)
[^4]: GitHub Docs, "Artifact attestations". https://docs.github.com/en/actions/concepts/security/artifact-attestations (accessed 2026-12-05)
[^5]: GitHub Docs, "Immutable releases". https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases (accessed 2026-12-05)
[^6]: GitHub Docs, "Self-hosted runners reference". https://docs.github.com/en/actions/reference/runners/self-hosted-runners (accessed 2026-12-05)
[^7]: libsodium documentation, "Sealed boxes". https://doc.libsodium.org/public-key_cryptography/sealed_boxes (accessed 2026-12-05)
