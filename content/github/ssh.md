---
title: GitHub SSH
description: SSH access to Git repositories on GitHub.
vendor: GitHub
website: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
---

[GitHub SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh) is the SSH access to GitHub for Git operations such as clone and push.

It offers two hybrid key exchanges, [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/) and [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/), by default, so a client that prefers one gets it with no configuration. Neither is offered in the [United States region of GHE.com](https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/). Host keys and user keys are classical, and no post-quantum key type is documented or announced. Classical key exchange cannot be disabled on GitHub's side, though a user can restrict their own client. `diffie-hellman-group-exchange-sha256` and the SHA-1 [`ssh-rsa` signature type are removed on 2027-01-13](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/).

{: .target }
> 2027-01-13: `diffie-hellman-group-exchange-sha256` and the SHA-1 `ssh-rsa` signature type are removed.

{: .guidance }
> To see what was negotiated, run `ssh -v git@github.com exit 2>&1 | grep 'kex: algorithm:'`.

## Cryptographic operations

GitHub is the [SSH](/protocols/ssh/) server on github.com and GHE.com; for the self-hosted product see [Enterprise Server](/github/enterprise-server/).

### Key exchange

| Algorithm | Kind | State | Since |
|---|---|---|---|
| [sntrup761x25519-sha512](/algorithms/sntrup761x25519-sha512/), also `sntrup761x25519-sha512@openssh.com` | hybrid | default | [2025-09-17](https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/) |
| [mlkem768x25519-sha256](/algorithms/mlkem768x25519-sha256/) | hybrid | default | [2026-10-14](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/) |
| `diffie-hellman-group-exchange-sha256` | classical | removed on 2027-01-13 | [release notes](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/) |

- The full classical list is unpublished; see the proof.
- Older clients ["should fall back to an older key exchange algorithm"](https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/).
- United States region: "Only FIPS-approved cryptography may be used within the US region, and this post-quantum algorithm isn't approved by FIPS" (about sntrup761x25519-sha512). The 2026 changelog [excludes it for mlkem768x25519-sha256 without a reason](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/).

### Host keys

| Key type | State |
|---|---|
| `ssh-ed25519` ([Ed25519](/algorithms/ed25519/)) | classical |
| `ecdsa-sha2-nistp256` ([ECDSA P-256](/algorithms/ecdsa-p256/)) | classical |
| `ssh-rsa` ([RSA](/algorithms/rsa/)) | classical |
| DSA | "closing down"; no `known_hosts` entry published |

[Fingerprints](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints) are also in the `ssh_keys` field of the [REST API meta endpoint](https://docs.github.com/en/rest/meta/meta).

### User keys

- [Ed25519, RSA, ECDSA, and hardware keys](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent) via `ed25519-sk` (ECDSA fallback). All classical.
- DSA (`ssh-dss`) removed 2022-03-15; RSA keys with `valid_after` on or after 2021-11-02 must use SHA-2.
- RSA keys uploaded after 2026-10-14 "must be at least 3072 bits in size, both for signing and authentication".
- SHA-1 `ssh-rsa` signatures, including `ssh-rsa-cert-v01@openssh.com` certificates, removed 2027-01-13.
- Post-quantum user authentication needs a key type such as [ssh-mldsa44-ed25519](/algorithms/ssh-mldsa44-ed25519/), which [OpenSSH](/software/openssh/) supports; GitHub has not said whether it will accept one.

### SSH certificate authorities

- Enterprise Cloud verifies OpenSSH user certificates against a trusted CA, [including validity period](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-git-access-to-your-organizations-repositories/about-ssh-certificate-authorities); accepted CA key types are unlisted.

## Versions

| Change | Date | Applies to | Source |
|---|---|---|---|
| sntrup761x25519-sha512 default | 2025-09-17 | github.com, GHE.com except the United States region | [announcement](https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/) |
| mlkem768x25519-sha256 default | 2026-10-14 | github.com, GHE.com except the United States region | [release notes](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/) |
| New RSA keys must be 3072 bits or more | 2026-10-14 | github.com, GHE.com | [release notes](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/) |
| Brownouts of `ssh-rsa` (SHA-1) and `diffie-hellman-group-exchange-sha256` | 2026-11-04 and 2026-12-09 | github.com, GHE.com | [release notes](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/) |
| `ssh-rsa` (SHA-1) and `diffie-hellman-group-exchange-sha256` removed | 2027-01-13 | github.com, GHE.com | [release notes](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/) |

## Configuration

- Enabling: nothing on GitHub's side; the client must support and prefer a hybrid algorithm. GitHub names OpenSSH 9.0 or newer for [sntrup761x25519-sha512](https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/). Check support with `ssh -Q kex`.
- Disabling classical: no GitHub setting. A user can set OpenSSH `KexAlgorithms`; see [OpenSSH](/software/openssh/). A hybrid-only client cannot connect to the United States region of GHE.com. No post-quantum host or user key exists, so classical authentication stays.

## Vendor commitments

- 2025-09-15, no date: ["As the SSH libraries we use begin to support additional post-quantum algorithms, including ones that comply with FIPS, we'll update you on our offerings."](https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/)
- 2026-09-22: ["All Ed25519 and ECDSA keys we support are strong, secure, and will continue to work for the indefinite future."](https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/)

## Proofs

```proof
github-ssh
```
