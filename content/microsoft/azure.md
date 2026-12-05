---
title: Azure services
description: Hybrid ML-KEM TLS in Azure Front Door and App Service, and what Key Vault, Application Gateway and Entra ID document.
vendor: Microsoft
website: https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy
---

[Azure](https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy) is Microsoft's cloud platform. This page covers Front Door, App Service, Key Vault, Application Gateway and Entra ID.

Azure Front Door uses hybrid `X25519MLKEM768` and `SecP256r1MLKEM768` by default in the Standard key exchange policy, and a [Custom policy can allow only post-quantum groups](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081). Azure App Service negotiates `X25519MLKEM768` automatically with compatible [TLS 1.3](/protocols/tls-1.3/) clients in public Azure, with no [customer setting to enable or require it](https://learn.microsoft.com/en-us/azure/app-service/overview-tls). Key Vault and Managed HSM document no [ML-KEM](/algorithms/ml-kem/) or [ML-DSA](/algorithms/ml-dsa/) key type, and AES key wrapping in [Key Vault Premium is the post-quantum offering](https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys). No post-quantum group or signature is documented for [Application Gateway or Microsoft Entra ID](https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-policy-overview). Authentication in all of these remains classical certificates, and each hybrid feature covers the client-facing connection only.

{: .guidance }
> To accept only post-quantum groups on Front Door, choose a Custom key exchange policy; a policy with only [hybrid groups cannot serve TLS 1.2 clients](https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy).

## Cryptographic operations

Front Door is the TLS server; hybrid methods [need TLS 1.3 and a compatible client](https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy).

| Policy | Groups |
|---|---|
| Standard (default) | `SecP256r1MLKEM768`, `X25519MLKEM768`, `prime256v1`, `secp384r1`, `secp521r1` |
| Enhanced | `SecP256r1MLKEM768`, `prime256v1`, `secp384r1`, `secp521r1` |
| Custom | any of `SecP256r1MLKEM768`, `SecP384r1MLKEM1024`, `X25519MLKEM768`, `prime256v1`, `secp384r1`, `secp521r1`, `X25519` |

- Default Front Door domains always use Standard. 2026-11-06 announcement: "TLS 1.3 hybrid PQC is enabled by default; no customer action is required"; the portal's custom policy lets customers ["support only PQC groups, only classic, or PQC and classic"](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081).
- Front Door to origin "uses a separate TLS connection. The domain's key exchange policy doesn't configure this connection."; Microsoft calls extending PQC there "the next engineering phase".
- App Service accepts `X25519MLKEM768` for Web Apps and Azure Functions on App Service, including app and Kudu endpoints and mutual TLS; Azure Functions on Azure Container [Apps are excluded and front-end-to-worker is separate](https://learn.microsoft.com/en-us/azure/app-service/overview-tls). "Setting the minimum TLS version to 1.3 doesn't require post-quantum key exchange." No setting disables classical on App Service.
- Key Vault: 256-bit symmetric keys with its AES algorithms "are quantum-resistant"; no [ML-KEM or ML-DSA key types](https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys). AES-KW key wrapping in [Premium was in public preview on 2026-08-05](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-key-vault-premium-and-aes-kw-post-quantum-resistant-key-wrapping-in-public/4544358). The July 2026 SFI report calls ML-KEM and ML-DSA integration in Managed HSM ["underway"](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/security/July-2026-SFI-Progress-Report.pdf).
- Application Gateway [TLS policy overview names no post-quantum group](https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-policy-overview). A reader comment dated 2026-12-03 asks when it will support hybrid; no reply shown. For `login.microsoftonline.com` see the proof below.

## Versions

| Change | Date | Applies to | Source |
|---|---|---|---|
| Front Door hybrid key exchange, default | announced 2026-11-06 | Standard and Premium tiers, client connections | [announcement](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081) |
| Key Vault Premium AES-KW | public preview 2026-08-05 | Key Vault Premium | [announcement](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-key-vault-premium-and-aes-kw-post-quantum-resistant-key-wrapping-in-public/4544358) |

## Vendor commitments

- ["Over time, Azure Front Door will extend hybrid PQC TLS 1.3 From Azure Front Door Edge locations to Azure services/client applications connections as they roll out their support." No date](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081).

## Proofs

```proof
microsoft-login-https
azure-https
```
