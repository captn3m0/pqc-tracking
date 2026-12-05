---
title: GitHub authentication
description: GitHub App tokens, passkeys and security keys, and SAML single sign-on.
vendor: GitHub
website: https://docs.github.com/en/authentication
reviewed: 2026-12-05
---

## Summary

- GitHub Apps must sign their tokens with RS256. No other algorithm is documented (checked 2026-12-05).[^1]
- GitHub has not published which algorithms it accepts for passkeys and security keys (checked 2026-12-05).[^2]
- For SAML, an administrator picks the signature and digest method to match the identity provider. The list of choices is not in the documentation (checked 2026-12-05).[^3]
- No post-quantum option and no commitment has been published for any of these.

## Cryptographic operations

Excludes SSH keys; see [SSH](/github/ssh/).

- **GitHub App tokens:** the App signs a JSON Web Token ([JOSE](/protocols/jose/)); GitHub verifies. "Your JWT must be signed using the RS256 algorithm."[^1] [RSA](/algorithms/rsa/); key size not stated (checked 2026-12-05). Classical. The token lasts minutes; the private key is long-lived.
- **Passkeys and security keys:** GitHub is the relying party. Passkeys are "pairs of cryptographic keys (a public key and a private key) that are stored by an authenticator you control"; FIDO2 hardware keys are covered.[^2] Accepted algorithms not stated (checked 2026-12-05); the authenticator chooses from the set GitHub allows.
- **SAML single sign-on:** GitHub is the service provider and verifies assertions from the customer's identity provider. The administrator is told to "Select the Signature Method and Digest Method dropdown menus, then click the hashing algorithm used by your SAML issuer"; methods offered are not listed (checked 2026-12-05).[^3]

## Configuration

- **Enabling PQC:** not possible for GitHub App tokens; nothing documented for passkeys or SAML.
- **Disabling classical:** not possible; RS256 is the only algorithm for App tokens.[^1]

## Vendor commitments

None published (checked 2026-12-05).

## References

[^1]: GitHub Docs, "Generating a JSON Web Token (JWT) for a GitHub App". https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-json-web-token-jwt-for-a-github-app (accessed 2026-12-05)
[^2]: GitHub Docs, "About passkeys". https://docs.github.com/en/authentication/authenticating-with-a-passkey/about-passkeys (accessed 2026-12-05)
[^3]: GitHub Docs, "Enabling and testing SAML single sign-on for your organization". https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-saml-single-sign-on-for-your-organization/enabling-and-testing-saml-single-sign-on-for-your-organization (accessed 2026-12-05)
