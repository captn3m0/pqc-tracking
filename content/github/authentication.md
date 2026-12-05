---
title: GitHub authentication
description: GitHub App tokens, passkeys and security keys, and SAML single sign-on.
vendor: GitHub
website: https://docs.github.com/en/authentication
---

[GitHub authentication](https://docs.github.com/en/authentication) covers how people and apps prove who they are to GitHub: GitHub App tokens, passkeys and security keys, and SAML single sign-on.

GitHub App tokens are JSON Web Tokens that "must be signed using the RS256 algorithm" ([RSA](/algorithms/rsa/)), and no other algorithm is documented.[^1] GitHub has not published which algorithms it accepts for passkeys and security keys.[^2] For SAML, an administrator picks the signature and digest method to match the identity provider, and the list of choices is not in the documentation.[^3] No post-quantum option and no commitment has been published for any of these (checked 2026-12-05).

## Mitigation

There is nothing to configure for App tokens, which must be signed with RS256. For Git over SSH, see [GitHub SSH](/github/ssh/).

## References

[^1]: GitHub Docs, "Generating a JSON Web Token (JWT) for a GitHub App". https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-json-web-token-jwt-for-a-github-app (accessed 2026-12-05)
[^2]: GitHub Docs, "About passkeys". https://docs.github.com/en/authentication/authenticating-with-a-passkey/about-passkeys (accessed 2026-12-05)
[^3]: GitHub Docs, "Enabling and testing SAML single sign-on for your organization". https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-saml-single-sign-on-for-your-organization/enabling-and-testing-saml-single-sign-on-for-your-organization (accessed 2026-12-05)
