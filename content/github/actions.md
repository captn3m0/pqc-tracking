---
title: GitHub Actions
description: CI service with OIDC tokens, encrypted secrets, attestations and runners.
vendor: GitHub
website: https://docs.github.com/en/actions
reviewed: 2026-12-05
---

## Summary

- Every operation on this page is classical. GitHub has announced no post-quantum option for any of them (checked 2026-12-05).
- OIDC tokens are signed with RS256, the only algorithm the issuer advertises.[^2]
- Secrets are encrypted by the client with libsodium to a public key that GitHub publishes.[^3]
- Artifact attestations use Sigstore; the algorithms are not documented by GitHub.[^4]
- No commitments have been published, and there are no settings to change the algorithms.

## Cryptographic operations

- **OIDC tokens:** GitHub is the issuer and signer of a JSON Web Token ([JOSE](/protocols/jose/)) from `https://token.actions.githubusercontent.com`.[^1] The `alg` header is described only as "The algorithm used by the OIDC provider"; the discovery document lists `RS256` ([RSA](/algorithms/rsa/)) for `id_token_signing_alg_values_supported`.[^1][^2] Key size not documented. Classical. The relying party decides what it accepts.
- **Secrets:** "you must encrypt the secret value using libsodium"; the example calls `crypto_box_seal`.[^3] Sealed boxes use "X25519 and XSalsa20-Poly1305".[^7] That is [X25519](/algorithms/x25519/) key agreement. Classical; applies to secrets set through the REST API.
- **Artifact attestations:** signed and verified with Sigstore. Public repositories "use the Sigstore Public Good Instance"; private ones "use GitHub's Sigstore instance", which "does not have a transparency log and only federates with GitHub Actions".[^4] Algorithms not documented (checked 2026-12-05). Creating an immutable release "automatically generates a release attestation".[^5] Verify with the [GitHub CLI](/github/cli/). These are signatures at rest.
- **Runners:** a self-hosted runner is a TLS client making "outbound HTTPS connections over port 443" to hosts including `github.com`, `api.github.com` and `*.actions.githubusercontent.com`.[^6] See [HTTPS](/github/https/); what the runner offers is not documented.

## Configuration

- **Enabling PQC:** not possible; no post-quantum algorithm is offered for tokens, secrets or attestations.
- **Disabling classical:** not possible; there is nothing to switch to.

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
