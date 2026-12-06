---
title: UEFI
description: Which signature algorithms the UEFI specification uses for Secure Boot and firmware updates, and what is proposed for post-quantum signatures.
website: https://uefi.org/
alternate_urls: /edk2, /tianocore
---

UEFI is the firmware interface between a machine's hardware and its operating system. Public-key signatures are used in the Secure Boot databases (`db`, `dbx`, `KEK`, `PK`), to verify boot images, to authorise updates to those variables and to check firmware updates. The signature types in [edk2's copy of the spec definitions](https://github.com/tianocore/edk2/blob/master/MdePkg/Include/Guid/ImageAuthentication.h) are [RSA](/rsa/) keys, [X.509](/x509/) certificates and SHA-1, SHA-2 and SM3 hashes, with PKCS #7 as the container. See [Secure Boot](/secure-boot/) for what is deployed.

No published UEFI version defines [ML-DSA](/ml-dsa/), LMS or XMSS. The UEFI Forum whitepaper [Post-Quantum Cryptography: UEFI Specification Updates](https://uefi.org/sites/default/files/resources/UEFI_PQC_Update_Whitepaper_Final.pdf) proposes ML-DSA for `db`, `dbx` and the authenticated variables, and the changes are meant for UEFI 2.12, which [Microsoft says](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/pqc-uefi-secure-boot-requirements-windows-devices) is not yet published. Nothing is published on LMS or XMSS.

{: .target }
> [NSA's CNSA 2.0 FAQ](https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/1/CSI_CNSA_2.0_FAQ_.PDF) asks software and firmware signers to use CNSA 2.0 algorithms exclusively by 2030.

## Specification

| Component | Signature algorithm today | Post-quantum status |
|---|---|---|
| Image signatures in `db` and `dbx` | RSA, X.509 certificates, SHA hashes | {orange}draft: ML-DSA, not in a published version |
| Authenticated variables (`PK`, `KEK`) | RSA, X.509 certificates, PKCS #7 | {orange}draft: composite `MLDSA87-ECDSA-P384-SHA512` required by Microsoft; KEK-signed KEK updates also proposed |
| Capsule and device firmware updates | not stated | {orange}draft: listed in the proposed capability table (ECIT) |
| LMS, XMSS | none | {grey}nothing published |

## EDK II

- [#12753](https://github.com/tianocore/edk2/pull/12753) added ML-DSA to `BaseCryptLib`, merged 2026-07-14; [#12804](https://github.com/tianocore/edk2/pull/12804) added [SLH-DSA](/slh-dsa/).
- [#13365](https://github.com/tianocore/edk2/pull/13365), which let `AuthVariableLib` accept ML-DSA certificates, was closed on 2026-10-29 in favour of [#13411](https://github.com/tianocore/edk2/pull/13411), still open, which removes the RSA-only check.
- [#12408](https://github.com/tianocore/edk2/issues/12408) tracks the capability table in the [PQC Code First project](https://github.com/orgs/tianocore/projects/10).
