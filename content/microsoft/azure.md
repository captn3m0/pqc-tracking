---
title: Azure services
description: Hybrid ML-KEM TLS in Azure Front Door and App Service, and what Key Vault, Application Gateway and Entra ID document.
vendor: Microsoft
website: https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy
reviewed: 2026-12-05
---

Azure services terminate [TLS 1.3](/protocols/tls-1.3/) for customers. This page lists what Microsoft documents per service. Each hybrid feature covers the client-facing connection only.

## Summary

- Azure Front Door: hybrid `X25519MLKEM768` and `SecP256r1MLKEM768` are default in the Standard key exchange policy. A Custom policy can allow only post-quantum groups.[^1][^2]
- Azure App Service: `X25519MLKEM768` is negotiated automatically for compatible TLS 1.3 clients in public Azure; no customer setting enables or requires it.[^3]
- Key Vault and Managed HSM: no [ML-KEM](/algorithms/ml-kem/) or [ML-DSA](/algorithms/ml-dsa/) key type is documented; AES key wrapping in Key Vault Premium is the post-quantum offering.[^4][^5]
- Application Gateway: the TLS policy overview does not mention post-quantum groups (checked 2026-12-05).[^6]
- Microsoft Entra ID: no documentation of a post-quantum TLS group or signature was found (checked 2026-12-05).
- Authentication in all of these remains classical certificates.[^3]

## Cryptographic operations

### Azure Front Door, client to edge

Front Door is the TLS server. Hybrid methods need TLS 1.3 and a compatible client.[^2]

| Policy | Groups |
|---|---|
| Standard (default) | `SecP256r1MLKEM768`, `X25519MLKEM768`, `prime256v1`, `secp384r1`, `secp521r1` |
| Enhanced | `SecP256r1MLKEM768`, `prime256v1`, `secp384r1`, `secp521r1` |
| Custom | any of `SecP256r1MLKEM768`, `SecP384r1MLKEM1024`, `X25519MLKEM768`, `prime256v1`, `secp384r1`, `secp521r1`, `X25519` |

Default Front Door domains always use Standard.[^2] The announcement dated 2026-11-06 says "TLS 1.3 hybrid PQC is enabled by default; no customer action is required" and that the portal's custom policy lets customers "support only PQC groups, only classic, or PQC and classic".[^1]

The connection from Front Door to the origin "uses a separate TLS connection. The domain's key exchange policy doesn't configure this connection." Microsoft calls extending PQC there "the next engineering phase".[^1][^2]

### App Service

App Service front ends accept `X25519MLKEM768` for Web Apps and Azure Functions on App Service, including app and Kudu endpoints and mutual TLS. Azure Functions on Azure Container Apps are not included, and the front-end-to-worker connection is separate.[^3] "Setting the minimum TLS version to 1.3 doesn't require post-quantum key exchange."[^3]

### Key Vault and Managed HSM

Key Vault's key documentation says 256-bit symmetric keys used with its AES algorithms "are quantum-resistant" and lists no ML-KEM or ML-DSA key types.[^4] Key Vault Premium AES-KW key wrapping was in public preview on 2026-08-05.[^5] The July 2026 SFI report calls ML-KEM and ML-DSA integration in Managed HSM "underway".[^7] The AES operations are symmetric and not covered here.

### Application Gateway and Entra ID

The Application Gateway TLS policy overview names no post-quantum group (checked 2026-12-05).[^6] A reader comment on the Front Door post dated 2026-12-03 asks when Application Gateway will support hybrid; no reply is shown.[^1] For `login.microsoftonline.com` see the proof below.

## Versions

| Change | Date | Applies to | Source |
|---|---|---|---|
| Front Door hybrid key exchange, default | announced 2026-11-06 | Standard and Premium tiers, client connections |[^1][^2] |
| Key Vault Premium AES-KW | public preview 2026-08-05 | Key Vault Premium |[^5] |

## Configuration

### Enabling PQC

Front Door and App Service need none.[^1][^3]

### Disabling classical algorithms

Front Door: choose a Custom policy with only hybrid groups. Microsoft warns "A policy that contains only hybrid groups can't support TLS 1.2 clients" and clients that support no listed group cannot connect.[^2] App Service: no setting (checked 2026-12-05).[^3]

## Vendor commitments

"Over time, Azure Front Door will extend hybrid PQC TLS 1.3 From Azure Front Door Edge locations to Azure services/client applications connections as they roll out their support." No date.[^1]

## Proofs

```proof
microsoft-login-https
azure-https
```

## References

[^1]: Microsoft Community Hub, "Azure Front Door now Supports Post-Quantum Resilient Hybrid TLS 1.3", 2026-11-06. https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081 (accessed 2026-12-05)
[^2]: Microsoft Learn, "TLS key exchange policy in Azure Front Door", last updated 2026-11-04. https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy (accessed 2026-12-05)
[^3]: Microsoft Learn, "What Is TLS/SSL in Azure App Service?". https://learn.microsoft.com/en-us/azure/app-service/overview-tls (accessed 2026-12-05)
[^4]: Microsoft Learn, "About keys - Azure Key Vault". https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys (accessed 2026-12-05)
[^5]: Microsoft Community Hub, "Azure Key Vault Premium and AES-KW Post Quantum Resistant Key Wrapping in Public Preview", 2026-08-05. https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-key-vault-premium-and-aes-kw-post-quantum-resistant-key-wrapping-in-public/4544358 (accessed 2026-12-05)
[^6]: Microsoft Learn, "Application Gateway TLS policy overview". https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-policy-overview (accessed 2026-12-05)
[^7]: Microsoft, "Secure Future Initiative July 2026 progress report" (PDF). https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/security/July-2026-SFI-Progress-Report.pdf (accessed 2026-12-05)
