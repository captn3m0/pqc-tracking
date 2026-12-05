---
title: Envoy
description: Proxy and service mesh data plane that takes its TLS from BoringSSL.
vendor: Envoy project
website: https://www.envoyproxy.io/
purl: pkg:github/envoyproxy/envoy
reviewed: 2026-12-05
---

Envoy is an L4/L7 proxy used as an edge proxy, a gateway and the sidecar data plane of service meshes such as [Istio](/software/istio/). It does not implement TLS itself. Its default build links [BoringSSL](/software/boringssl/), and the library decides which groups exist.[^1] Envoy decides which groups it offers by default and which settings expose them.

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): the hybrid group [X25519MLKEM768](/algorithms/x25519mlkem768/) is in the **default** list for downstream (client-facing) and upstream (backend) connections from 1.40.0, released 2026-10-13, including FIPS builds.[^2][^3] Before 1.40.0 the default was **classical** (checked 2026-12-05, no earlier changelog from 1.30.0 to 1.39.0 mentions a hybrid group in the default list).[^4]
- Classical groups **can be disabled** by the administrator: `ecdh_curves` in `TlsParameters` restricts the offered groups, for example to `X25519MLKEM768` alone. The default can also be reverted with the runtime flag `envoy.reloadable_features.pqc_default_ecdh_curves` set to `false`.[^1][^5]
- Two compliance policies exist in `TlsParameters.compliance_policies` from 1.39.0: `CNSA1_202603` and `CNSA2_202603`. `CNSA2_202603` allows only ML-KEM-1024 for key agreement (pure, no classical component).[^6][^7]
- Authentication: this page has not verified whether Envoy accepts [ML-DSA](/algorithms/ml-dsa/) certificates (nothing found in the TLS documentation checked, 2026-12-05).

## Cryptographic operations

### Downstream and upstream TLS connections

Envoy is the TLS server on listeners (`DownstreamTlsContext`) and the TLS client toward backends (`UpstreamTlsContext`). Both use the same group list setting, `ecdh_curves` in `TlsParameters` (reached through `common_tls_context.tls_params`). The API documentation says: "If specified, the TLS connection will only support the specified ECDH curves. If not specified, the default curves will be used."[^8]

The defaults in the source at the time of checking are, in order:[^3]

```
X25519MLKEM768
X25519
P-256
```

In FIPS builds the default is `X25519MLKEM768` then `P-256`.[^3] The 1.40.0 changelog says: "Added `X25519MLKEM768` (hybrid post-quantum key exchange) to the default ECDH curves for both upstream and downstream TLS connections (including FIPS builds). This can be disabled by setting the runtime flag `envoy.reloadable_features.pqc_default_ecdh_curves` to `false`."[^2]

The comment on `ecdh_curves` in the API proto still lists the defaults as `X25519` and `P-256` (non-FIPS) and `P-256` (FIPS). That comment and the 1.40.0 source and changelog disagree; this page relies on the source and the changelog, which are newer.[^8][^2][^3]

The architecture documentation says: "X25519MLKEM768 is included in the default ECDH curves for both downstream and upstream TLS connections (including FIPS builds). Peers that do not support ML-KEM will gracefully fall back to X25519 or P-256 via standard TLS group negotiation." It also says the group "adds approximately 1 KB to the TLS `ClientHello` and `ServerHello`."[^1]

### Compliance policies

`TlsParameters.compliance_policies` accepts at most one policy, applied last, which "may override the other TLS parameters".[^8] The policies in the API are:[^8]

| Policy | Key agreement | Added |
|---|---|---|
| `FIPS_202205` | P-256 or P-384 | not dated on this page |
| `CNSA1_202603` | ML-KEM-1024 or P-384, preferring ML-KEM-1024 if the client supports it | 1.39.0 |
| `CNSA2_202603` | ML-KEM-1024 only (pure) | 1.39.0 |

The API text for both CNSA policies says the setting "aids with compliance with CNSA requirements but does not guarantee it". See [CNSA 2.0](/guidance/cnsa-2.0/).[^8][^7]

### Observing the negotiated group

1.39.0 added the substitution commands `%DOWNSTREAM_TLS_GROUP%` and `%UPSTREAM_TLS_GROUP%`. The changelog says the group "may be used to discern if a TLS connection used a post quantum safe key exchange (e.g. X25519MLKEM768)".[^7]

### Server certificates

Certificates are loaded through `tls_certificates`. This page has not checked which certificate key types Envoy accepts beyond the ones in its examples (checked 2026-12-05). The documented example uses PEM files.[^9]

## Versions

| Change | Version | Date | Package URL | Source |
|---|---|---|---|---|
| `CNSA1_202603` and `CNSA2_202603` compliance policies; `%DOWNSTREAM_TLS_GROUP%` and `%UPSTREAM_TLS_GROUP%` | 1.39.0 | 2026-07-14 | `pkg:github/envoyproxy/envoy@v1.39.0` |[^7] |
| `X25519MLKEM768` added to the default `ecdh_curves`, downstream and upstream, runtime flag to revert | 1.40.0 | 2026-10-13 | `pkg:github/envoyproxy/envoy@v1.40.0` |[^2] |
| AWS-LC removed as a selectable SSL library | 1.40.0 | 2026-10-13 | `pkg:github/envoyproxy/envoy@v1.40.0` |[^2] |

## Configuration

### Enabling PQC

Nothing is needed from 1.40.0. Before 1.40.0, or when `ecdh_curves` is already set to a classical list, set the groups explicitly. This is the example from the Envoy documentation:[^9]

```yaml
common_tls_context:
  tls_params:
    ecdh_curves:
    - X25519MLKEM768
    - X25519
    - P-256
```

### Disabling classical algorithms

List only the hybrid group in `ecdh_curves`, on each downstream and upstream TLS context that should enforce it:

```yaml
common_tls_context:
  tls_params:
    ecdh_curves:
    - X25519MLKEM768
```

A peer that does not offer the group cannot complete the handshake.[^8] This is the list that [Istio](/software/istio/) installs for its `pqc` compliance policy.[^10] For ML-KEM-1024 alone, set `compliance_policies: [CNSA2_202603]` (1.39.0 or later).[^8]

To remove the hybrid group from the defaults instead, set the runtime flag `envoy.reloadable_features.pqc_default_ecdh_curves` to `false`, or set `ecdh_curves` to a classical list.[^1]

## Distributions

Checked 2026-12-05.

- The release container images are built with Bazel from the release binaries. The `envoy`, `envoy-debug`, `envoy-contrib`, `envoy-contrib-debug` and `envoy-tools` images are "based on ubuntu", with packages from an Ubuntu snapshot; the `envoy-distroless` and `envoy-contrib-distroless` images are "based on distroless".[^11]
- The Ubuntu base layers include the `openssl` package, but the TLS group list of the Envoy binary comes from its statically selected SSL library, not from the base image. This page has not verified how the binary links its SSL library beyond the architecture documentation's reference to "Envoy's BoringSSL backend".[^1][^11]
- A build with `--config=openssl` exists; the 1.40.0 changelog says ppc64le builds "should now use `--config=openssl`". This page has not checked its group defaults.[^2]

## Not verified

- ML-DSA or other post-quantum certificate support in Envoy.
- Whether any 1.40.x patch release changed the default list (the 1.40.0 changelog was read as it stands on the main branch).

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
