---
title: GnuPG
icon: gnuprivacyguard
description: OpenPGP and S/MIME implementation; hybrid Kyber (ML-KEM) encryption subkeys in the 2.5 series, no post-quantum signatures in a release.
vendor: GnuPG project
website: https://gnupg.org/
purl: pkg:generic/gnupg
alternate_urls: /gpg, /gnupg2, /gpg2
---

[GnuPG](https://gnupg.org/) encrypts and signs files and email with OpenPGP (`gpg`) and S/MIME (`gpgsm`).

Post-quantum encryption works from version [2.5.0](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS), but you have to ask for it: a key needs a "Kyber" encryption subkey, which pairs [ML-KEM](/ml-kem/) with an elliptic curve. Signatures are still classical in every release. The 2.4 series, which most distributions still ship, has neither and reached end of life on 2026-06-30.

{: .guidance }
> Create a key with a post-quantum encryption subkey: `gpg --quick-generate-key "Alice <alice@example.org>" pqc default 2y`

## What to know before switching

- **Everyone you write to needs GnuPG 2.5 too.** GnuPG's Kyber keys follow the [LibrePGP draft](https://datatracker.ietf.org/doc/draft-koch-librepgp/), not the IETF standard [RFC 9980](https://www.rfc-editor.org/rfc/rfc9980.html), so other OpenPGP programs that follow the RFC cannot use them. Since 2.5.23 `gpg` can make RFC 9980 keys with [`--allow-9980`](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/NEWS), which the manual calls "not suggested".
- **Refuse classical recipients:** add [`--require-pqc-encryption`](https://github.com/gpg/gnupg/blob/52c687ba11736fe51c461b1e8f9f79370d792365/doc/gpg.texi) and encryption fails unless every recipient key has a Kyber subkey.
- **Signatures:** nothing post-quantum in `gpg`, and no date is published. For S/MIME, `gpgsm` gets ML-DSA signing ([T8517](https://dev.gnupg.org/T8517)) and untested ML-KEM encryption in [2.5.25](https://github.com/gpg/gnupg/blob/master/NEWS), which is not released.
- **Smartcards:** post-quantum keys cannot live on an OpenPGP card or YubiKey yet; the request is [T7097](https://dev.gnupg.org/T7097), still open.

## Which version you have

Run `gpg --version`. Anything below 2.5 has no post-quantum encryption.

| Distribution | GnuPG | Post-quantum encryption |
|---|---|---|
| Debian 13 (trixie, stable) | [2.4.7-21+deb13u1](https://tracker.debian.org/pkg/gnupg2) | {red}no |
| Ubuntu 24.04 LTS (noble) | [2.4.4-2ubuntu17.6](https://packages.ubuntu.com/noble/gnupg) | {red}no |
| Ubuntu 26.04 LTS (resolute) | [2.4.8-4ubuntu3.1](https://packages.ubuntu.com/resolute/gnupg) | {red}no |
| Fedora 43 to 45, Rawhide | [2.4.9](https://packages.fedoraproject.org/pkgs/gnupg2/gnupg2/) | {red}no |
| Alpine 3.25 | [2.5.22-r0](https://pkgs.alpinelinux.org/packages?name=gnupg&branch=v3.25&arch=x86_64) | {green}yes |
| Arch Linux (core) | [2.4.9-4](https://archlinux.org/packages/core/x86_64/gnupg/) | {red}no |
| Homebrew | [2.5.24](https://formulae.brew.sh/formula/gnupg) | {green}yes |
