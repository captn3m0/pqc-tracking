---
title: Envoy
description: Proxy and service mesh data plane that takes its TLS from BoringSSL.
vendor: Envoy project
website: https://www.envoyproxy.io/
purl: pkg:github/envoyproxy/envoy
---

[Envoy](https://www.envoyproxy.io/) is a proxy and service mesh data plane. It takes its TLS from [BoringSSL](/software/boringssl/).

Since 1.40.0 (2026-10-13), Envoy offers the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) in its default [TLS 1.3](/protocols/tls-1.3/) list for downstream and upstream connections, [including FIPS builds](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs/1.40.0.yaml#L1625-L1628). Before that the default was classical; no changelog from 1.30.0 to 1.39.0 mentions a [hybrid default](https://github.com/envoyproxy/envoy/tree/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs). `ecdh_curves` in `TlsParameters` can drop the classical groups, and the runtime flag `envoy.reloadable_features.pqc_default_ecdh_curves` set to `false` reverts the [new default](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/docs/root/intro/arch_overview/security/ssl.rst#L67-L85). `TlsParameters.compliance_policies` has `CNSA1_202603` and `CNSA2_202603` from 1.39.0, and `CNSA2_202603` allows [only pure ML-KEM-1024](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs/1.39.0.yaml#L1321-L1332). Support for [ML-DSA](/algorithms/ml-dsa/) certificates was not verified, as nothing turned up in the TLS documentation.

{: .guidance }
> To require the hybrid group, set `ecdh_curves` to `X25519MLKEM768` alone in each downstream and upstream TLS context; a peer that does not offer it cannot handshake.

## Cryptographic operations

- **Downstream and upstream TLS**: server on listeners (`DownstreamTlsContext`), client to backends (`UpstreamTlsContext`); [both use `ecdh_curves` in `common_tls_context.tls_params`](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/api/envoy/extensions/transport_sockets/tls/v3/common.proto#L156-L174): "If specified, the TLS connection will only support the specified ECDH curves. If not specified, the default curves will be used."
- Source defaults, in order: `X25519MLKEM768`, `X25519`, `P-256`; FIPS builds `X25519MLKEM768`, [`P-256`](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/source/common/tls/context_config_impl.cc#L381-L416). The 1.40.0 [changelog](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs/1.40.0.yaml#L1625-L1628): "Added `X25519MLKEM768` (hybrid post-quantum key exchange) to the default ECDH curves for both upstream and downstream TLS connections (including FIPS builds)."
- The API proto comment on `ecdh_curves` still lists `X25519` and `P-256` (non-FIPS) and `P-256` (FIPS); this page relies on the newer source and changelog.
- [Architecture docs](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/docs/root/intro/arch_overview/security/ssl.rst#L67-L85): "Peers that do not support ML-KEM will gracefully fall back to X25519 or P-256 via standard TLS group negotiation"; the group "adds approximately 1 KB to the TLS `ClientHello` and `ServerHello`."
- **Compliance policies**: at most one, applied last, and it "may override the other TLS parameters". See [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).

| Policy | Key agreement | Added |
|---|---|---|
| `FIPS_202205` | {red}P-256 or P-384 | not dated on this page |
| `CNSA1_202603` | {green}ML-KEM-1024 or P-384, preferring ML-KEM-1024 if the client supports it | 1.39.0 |
| `CNSA2_202603` | {green}ML-KEM-1024 only (pure) | 1.39.0 |

- Both CNSA policies "aid with compliance with CNSA requirements but do not guarantee it".
- **Observing the group**: [1.39.0](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs/1.39.0.yaml#L1321-L1332) added `%DOWNSTREAM_TLS_GROUP%` and `%UPSTREAM_TLS_GROUP%`, which "may be used to discern if a TLS connection used a post quantum safe key exchange (e.g. X25519MLKEM768)".
- **Server certificates**: loaded through `tls_certificates`; accepted key types beyond the PEM example were not checked.

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| `CNSA1_202603` and `CNSA2_202603` policies; `%DOWNSTREAM_TLS_GROUP%`, `%UPSTREAM_TLS_GROUP%` | 1.39.0 | 2026-07-14 | `pkg:github/envoyproxy/envoy@v1.39.0` | [release notes](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs/1.39.0.yaml#L1321-L1332) |
| `X25519MLKEM768` in default `ecdh_curves`, with runtime flag to revert | 1.40.0 | 2026-10-13 | `pkg:github/envoyproxy/envoy@v1.40.0` | [release notes](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs/1.40.0.yaml#L1625-L1628) |
| AWS-LC removed as a selectable SSL library | 1.40.0 | 2026-10-13 | `pkg:github/envoyproxy/envoy@v1.40.0` | [release notes](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs/1.40.0.yaml#L1625-L1628) |

## Configuration

- Enable: nothing from 1.40.0; earlier, or with a classical [`ecdh_curves`](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/docs/root/intro/arch_overview/security/_include/ssl-pqc.yaml):

```yaml
common_tls_context:
  tls_params:
    ecdh_curves:
    - X25519MLKEM768
    - X25519
    - P-256
```

- Disable classical: list only `X25519MLKEM768` (the list [Istio](/software/istio/) [installs for `pqc`](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/api/envoy/extensions/transport_sockets/tls/v3/common.proto#L156-L174)); ML-KEM-1024 alone: `compliance_policies: [CNSA2_202603]` (1.39.0 or later). To drop the hybrid from defaults, set the runtime flag to `false` or a classical list.

## Distributions

- Images `envoy`, `envoy-debug`, `envoy-contrib`, `envoy-contrib-debug`, `envoy-tools` [are "based on ubuntu"](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/distribution/docker/BUILD#L20-L28); `envoy-distroless` and `envoy-contrib-distroless` "based on distroless".
- The group list comes from the statically selected SSL library ("Envoy's BoringSSL backend"), not the image's `openssl`; a `--config=openssl` build exists (ppc64le should "now use `--config=openssl`"), its [defaults not checked](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs/1.40.0.yaml#L1625-L1628).
