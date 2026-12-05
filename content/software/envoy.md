---
title: Envoy
description: Proxy and service mesh data plane that takes its TLS from BoringSSL.
vendor: Envoy project
website: https://www.envoyproxy.io/
purl: pkg:github/envoyproxy/envoy
---

[Envoy](https://www.envoyproxy.io/) is a proxy and service mesh data plane. It takes its TLS from [BoringSSL](/software/boringssl/).

Since 1.40.0 (2026-10-13), Envoy offers the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) in its default [TLS 1.3](/protocols/tls-1.3/) list for downstream and upstream connections, including FIPS builds.[^1][^2][^3] Before that the default was classical; no changelog from 1.30.0 to 1.39.0 mentions a hybrid default (checked 2026-12-05).[^4] `ecdh_curves` in `TlsParameters` can drop the classical groups, and the runtime flag `envoy.reloadable_features.pqc_default_ecdh_curves` set to `false` reverts the new default.[^1][^5] `TlsParameters.compliance_policies` has `CNSA1_202603` and `CNSA2_202603` from 1.39.0, and `CNSA2_202603` allows only pure ML-KEM-1024.[^6][^7] Support for [ML-DSA](/algorithms/ml-dsa/) certificates was not verified, as nothing turned up in the TLS documentation.

{: .guidance }
> To require the hybrid group, set `ecdh_curves` to `X25519MLKEM768` alone in each downstream and upstream TLS context; a peer that does not offer it cannot handshake.[^8]

## Cryptographic operations

- **Downstream and upstream TLS**: server on listeners (`DownstreamTlsContext`), client to backends (`UpstreamTlsContext`); both use `ecdh_curves` in `common_tls_context.tls_params`: "If specified, the TLS connection will only support the specified ECDH curves. If not specified, the default curves will be used."[^8]
- Source defaults, in order: `X25519MLKEM768`, `X25519`, `P-256`; FIPS builds `X25519MLKEM768`, `P-256`.[^3] The 1.40.0 changelog: "Added `X25519MLKEM768` (hybrid post-quantum key exchange) to the default ECDH curves for both upstream and downstream TLS connections (including FIPS builds)."[^2]
- The API proto comment on `ecdh_curves` still lists `X25519` and `P-256` (non-FIPS) and `P-256` (FIPS); this page relies on the newer source and changelog.[^8][^2][^3]
- Architecture docs: "Peers that do not support ML-KEM will gracefully fall back to X25519 or P-256 via standard TLS group negotiation"; the group "adds approximately 1 KB to the TLS `ClientHello` and `ServerHello`."[^1]
- **Compliance policies**: at most one, applied last, and it "may override the other TLS parameters".[^8] See [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).[^8][^7]

| Policy | Key agreement | Added |
|---|---|---|
| `FIPS_202205` | {red}P-256 or P-384 | not dated on this page |
| `CNSA1_202603` | {green}ML-KEM-1024 or P-384, preferring ML-KEM-1024 if the client supports it | 1.39.0 |
| `CNSA2_202603` | {green}ML-KEM-1024 only (pure) | 1.39.0 |

- Both CNSA policies "aid with compliance with CNSA requirements but do not guarantee it".[^8]
- **Observing the group**: 1.39.0 added `%DOWNSTREAM_TLS_GROUP%` and `%UPSTREAM_TLS_GROUP%`, which "may be used to discern if a TLS connection used a post quantum safe key exchange (e.g. X25519MLKEM768)".[^7]
- **Server certificates**: loaded through `tls_certificates`; accepted key types beyond the PEM example were not checked.[^9]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| `CNSA1_202603` and `CNSA2_202603` policies; `%DOWNSTREAM_TLS_GROUP%`, `%UPSTREAM_TLS_GROUP%` | 1.39.0 | 2026-07-14 | `pkg:github/envoyproxy/envoy@v1.39.0` |[^7] |
| `X25519MLKEM768` in default `ecdh_curves`, with runtime flag to revert | 1.40.0 | 2026-10-13 | `pkg:github/envoyproxy/envoy@v1.40.0` |[^2] |
| AWS-LC removed as a selectable SSL library | 1.40.0 | 2026-10-13 | `pkg:github/envoyproxy/envoy@v1.40.0` |[^2] |

## Configuration

- Enable: nothing from 1.40.0; earlier, or with a classical `ecdh_curves`:[^9]

```yaml
common_tls_context:
  tls_params:
    ecdh_curves:
    - X25519MLKEM768
    - X25519
    - P-256
```

- Disable classical: list only `X25519MLKEM768` (the list [Istio](/software/istio/) installs for `pqc`);[^8][^10] ML-KEM-1024 alone: `compliance_policies: [CNSA2_202603]` (1.39.0 or later).[^8] To drop the hybrid from defaults, set the runtime flag to `false` or a classical list.[^1]

## Distributions

Checked 2026-12-05.

- Images `envoy`, `envoy-debug`, `envoy-contrib`, `envoy-contrib-debug`, `envoy-tools` are "based on ubuntu"; `envoy-distroless` and `envoy-contrib-distroless` "based on distroless".[^11]
- The group list comes from the statically selected SSL library ("Envoy's BoringSSL backend"), not the image's `openssl`; a `--config=openssl` build exists (ppc64le should "now use `--config=openssl`"), its defaults not checked.[^1][^2][^11]

## References

[^1]: Envoy documentation source, `ssl.rst`, "Post-Quantum Cryptography (PQC)", commit 1756f7d. https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/docs/root/intro/arch_overview/security/ssl.rst#L67-L85 (accessed 2026-12-05)
[^2]: Envoy changelog, 1.40.0 (2026-10-13), commit 1756f7d. https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs/1.40.0.yaml#L1625-L1628 (accessed 2026-12-05)
[^3]: Envoy source, `context_config_impl.cc`, `DEFAULT_CURVES`, commit 1756f7d. https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/source/common/tls/context_config_impl.cc#L381-L416 (accessed 2026-12-05)
[^4]: Envoy changelogs 1.30.0 to 1.39.0, searched for `mlkem`, `kyber`, `post-quantum` and `ecdh`. https://github.com/envoyproxy/envoy/tree/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs (accessed 2026-12-05)
[^5]: Envoy documentation source, `ssl-pqc.yaml`, commit 1756f7d. https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/docs/root/intro/arch_overview/security/_include/ssl-pqc.yaml (accessed 2026-12-05)
[^6]: Envoy API, `TlsParameters.CompliancePolicy`, commit 1756f7d. https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/api/envoy/extensions/transport_sockets/tls/v3/common.proto#L48-L215 (accessed 2026-12-05)
[^7]: Envoy changelog, 1.39.0 (2026-07-14), commit 1756f7d. https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs/1.39.0.yaml#L1321-L1332 (accessed 2026-12-05)
[^8]: Envoy API, `TlsParameters.ecdh_curves`, commit 1756f7d. https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/api/envoy/extensions/transport_sockets/tls/v3/common.proto#L156-L174 (accessed 2026-12-05)
[^9]: Envoy documentation source, `ssl-pqc.yaml` (a `DownstreamTlsContext` with `ecdh_curves`), commit 1756f7d. https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/docs/root/intro/arch_overview/security/_include/ssl-pqc.yaml (accessed 2026-12-05)
[^10]: Istio, `pkg/model/fips.go`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/pkg/model/fips.go#L124-L133 (accessed 2026-12-05)
[^11]: Envoy container images, `distribution/docker/BUILD`, commit 1756f7d. https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/distribution/docker/BUILD#L20-L28 (accessed 2026-12-05)
