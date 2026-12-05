---
title: GitHub authentication
description: GitHub App tokens, passkeys and security keys, and SAML single sign-on.
vendor: GitHub
website: https://docs.github.com/en/authentication
reviewed: 2026-12-05
---

This page covers the public-key cryptography in signing in to GitHub and in applications authenticating to it, other than SSH. For SSH keys see [SSH](/github/ssh/).

## Summary

- GitHub Apps must sign their tokens with RS256. No other algorithm is documented (checked 2026-12-05).[^1]
- GitHub has not published which algorithms it accepts for passkeys and security keys (checked 2026-12-05).[^2]
- For SAML, an administrator picks the signature and digest method to match the identity provider. The list of choices is not in the documentation (checked 2026-12-05).[^3]
- No post-quantum option and no commitment has been published for any of these.

## Cryptographic operations

### GitHub App tokens

A GitHub App holds a private key and signs a JSON Web Token ([JOSE](/protocols/jose/)) to authenticate. GitHub is the verifier.

"Your JWT must be signed using the RS256 algorithm."[^1] RS256 is an [RSA](/algorithms/rsa/) signature. The page does not state the key size (checked 2026-12-05). State: classical.

The token is valid for minutes, so this is authentication at the time of use. The private key is long-lived.

### Passkeys and security keys

GitHub is the relying party and verifies a signature made by the user's authenticator. The documentation describes passkeys as "pairs of cryptographic keys (a public key and a private key) that are stored by an authenticator you control" and covers FIDO2 hardware security keys.[^2] It does not say which signature algorithms GitHub accepts (checked 2026-12-05).

The algorithm is chosen by the authenticator from the set the relying party allows, so the answer depends on both GitHub's list and the user's device.

### SAML single sign-on

GitHub is the service provider and verifies assertions signed by the customer's identity provider. When configuring it, an administrator is told to "Select the Signature Method and Digest Method dropdown menus, then click the hashing algorithm used by your SAML issuer".[^3] The page does not list the methods offered (checked 2026-12-05).

## Configuration

### Enabling PQC

Not possible for GitHub App tokens. Nothing is documented for passkeys or SAML.

### Disabling classical algorithms

Not possible. RS256 is the only algorithm for GitHub App tokens.[^1]

## Vendor commitments

None published (checked 2026-12-05).

## References

[^1]: GitHub Docs, "Generating a JSON Web Token (JWT) for a GitHub App". https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-json-web-token-jwt-for-a-github-app (accessed 2026-12-05)
[^2]: GitHub Docs, "About passkeys". https://docs.github.com/en/authentication/authenticating-with-a-passkey/about-passkeys (accessed 2026-12-05)
[^3]: GitHub Docs, "Enabling and testing SAML single sign-on for your organization". https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-saml-single-sign-on-for-your-organization/enabling-and-testing-saml-single-sign-on-for-your-organization (accessed 2026-12-05)
