---
title: Minisign
description: File signing tool; new keys use SLH-DSA-SHA2-128s since 2.0.0, with Ed25519 kept for older verifiers.
vendor: Frank Denis
website: https://jedisct1.github.io/minisign/
purl: pkg:github/jedisct1/minisign
alternate_urls: /minisign2
---

[Minisign](https://jedisct1.github.io/minisign/) signs files and verifies the signatures, mostly for software releases; Zig and dnscrypt-proxy are signed with it. It only signs, so there is no key agreement to migrate.

[Minisign 2.0.0](https://github.com/jedisct1/minisign/releases/tag/2.0.0) (2026-12-05) makes pure [SLH-DSA](/slh-dsa/) the default for new key pairs, using the [`SLH-DSA-SHA2-128s`](https://github.com/jedisct1/minisign/blob/master/src/slh-dsa.h) parameter set. Earlier versions sign with [Ed25519](/ed25519/) only. Existing Ed25519 keys and signatures keep working, and nothing combines the two algorithms in one signature. The author [explains the choice](https://00f.net/2026/12/04/minisign2/): SLH-DSA is "a conservative hash-based scheme" whose public key is 32 bytes, the same as Ed25519.

{: .guidance }
> Run `minisign -G` with 2.0.0 to create an SLH-DSA key pair; [`minisign -G -E`](https://github.com/jedisct1/minisign/releases/tag/2.0.0) still creates an Ed25519 one.

## Versions

| Change | Version or date | Package URL |
|---|---|---|
| SLH-DSA keys and signatures, default for new keys | [2.0.0](https://github.com/jedisct1/minisign/releases/tag/2.0.0), 2026-12-05 | `pkg:github/jedisct1/minisign@2.0.0` |
| Ed25519 only | 0.12 and earlier | `pkg:github/jedisct1/minisign@0.12` |

## What changes for users

| | Ed25519 | SLH-DSA |
|---|---|---|
| Key files | `minisign.pub`, `minisign.key` | `minisign2.pub`, `minisign2.key` |
| Signature file | `<file>.minisig` | `<file>.minisig2` |
| Public key size | 32 bytes | 32 bytes |
| Signature size | 64 bytes | 7,856 bytes |
| Verified by 0.12 and earlier | {green}yes | {red}no |

- Until the people verifying your files have upgraded, publish both: Minisign's own releases are "signed with both kinds of keys".
- Ed25519 cannot be switched off in the tool. A verifier decides by which public key it is given.

## Other implementations

| Implementation | SLH-DSA |
|---|---|
| [Minizign](https://github.com/jedisct1/zig-minisign) (Zig) | {green}supported, per the author's post |
| [go-minisign](https://github.com/jedisct1/go-minisign) | {green}supported since v0.3.0 |
| Other implementations | {grey}not stated; the post says they "will follow" |
