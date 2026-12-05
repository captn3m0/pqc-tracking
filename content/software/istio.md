---
title: Istio
description: Service mesh whose data plane is Envoy sidecars or the Rust ztunnel, with its own certificate authority in istiod.
vendor: Istio project
website: https://istio.io/
purl: pkg:github/istio/istio
reviewed: 2026-12-05
---

Istio secures mesh traffic with mutual TLS between workloads. Istio does not implement TLS in one place: sidecars and gateways use [Envoy](/software/envoy/), ambient mode uses ztunnel (Rust, built on [rustls](/software/rustls/)), and istiod, written in Go, serves xDS and issues the workload certificates. This page splits the operations accordingly.

## Summary

- Key agreement: a single setting, the environment variable `COMPLIANCE_POLICY=pqc`, restricts Envoy, istiod and ztunnel to [X25519MLKEM768](/algorithms/x25519mlkem768/) with TLS 1.3. It is **available** since 1.27.0 and documented in the source as "experimental".[^1][^2]
- Without that policy, sidecar mTLS inherits the Envoy defaults. Istio 1.32.0 ships a proxy built from Envoy 1.40.3-dev, and Envoy **default** key agreement includes X25519MLKEM768 from 1.40.0.[^3][^4][^5] Istio's own documentation of this was not found (checked 2026-12-05).
- Ambient mode: ztunnel offers only X25519MLKEM768 when `COMPLIANCE_POLICY=pqc` is set on it and it is built with the default `tls-aws-lc` feature. Whether it offers the group without that variable was not verified.[^6][^7]
- Authentication: workload certificates are **classical**: RSA (2048-bit default) or ECDSA (P-256 or P-384). No ML-DSA or other post-quantum signature issuance exists in the source checked (checked 2026-12-05).[^8][^9]
- Classical groups **can be disabled** by the mesh administrator: with `COMPLIANCE_POLICY=pqc` for mesh mTLS; with `ecdhCurves` for gateways and non-mesh TLS.[^1][^10][^11]

## Cryptographic operations

### Sidecar mTLS via Envoy

Each sidecar is an Envoy process; it is TLS client and server for [TLS 1.3](/protocols/tls-1.3/) connections between workloads, authenticating with a workload certificate and exchanging keys with a group chosen by Envoy.

Istio does not set key agreement groups for mesh mTLS. The `meshMTLS` setting has no `ecdhCurves` support: the mesh config validation rejects it with "mesh TLS does not support ECDH curves configuration", and the API comment says "Mesh mTLS does not respect ECDH curves."[^10][^12] So the groups are the Envoy defaults. The `ecdh_curves` assignments in the pilot code are in the listener path for gateways and `tlsDefaults`, and in the `cluster_tls.go` path for non-mutual upstream TLS, not for mutual-mode mesh traffic.[^13][^14]

The proxy binary comes from the `istio/proxy` repository. The proxy commit pinned by Istio 1.31.0 builds Envoy "1.39.1-dev"; the one pinned by 1.32.0 builds "1.40.3-dev".[^4][^5] Envoy added X25519MLKEM768 to its default groups in 1.40.0, and does not have it in 1.39.0. See [Envoy](/software/envoy/).[^3] This page infers from those three facts that Istio 1.32.0 sidecars offer the hybrid group by default and 1.31.0 sidecars do not; no Istio document states it.

### Ambient mode (ztunnel)

ztunnel is the node-level proxy of ambient mode; it terminates and originates HBONE mTLS. It is written in Rust and "use[s] `rustls` with pluggable crypto modules".[^6] The Cargo features choose the provider: `tls-aws-lc` (the default), `tls-ring`, `tls-boring` (FIPS) and `tls-openssl`.[^7] See [rustls](/software/rustls/) and [AWS-LC](/software/aws-lc/).

When the environment variable `COMPLIANCE_POLICY` equals `pqc`:[^15]

- with `tls-aws-lc`, the key exchange groups are replaced with `X25519MLKEM768` only;[^6]
- with `tls-openssl`, the same, and ztunnel panics unless compiled and run with OpenSSL 3.5.0 or later;[^6]
- the `tls-ring` and `tls-boring` code paths do not read the variable (no post-quantum group is set there).[^6]

TLS 1.2 is off unless `TLS12_ENABLED` is `true`.[^15][^6] Without `COMPLIANCE_POLICY=pqc`, the default `aws_lc_rs` provider supplies the groups. ztunnel's `Cargo.toml` sets `rustls` with `default-features = false` and `tls12`, and rustls' own notes say the `prefer-post-quantum` default feature was "easily lost when using default-features = false" before 0.23.48. So whether ztunnel offers X25519MLKEM768 without the variable is not verified.[^7][^16]

ztunnel generates its workload key and certificate signing request with ECDSA, P-256 by default and P-384 with `ECC_CURVE=P384`.[^17][^18]

### Mesh certificate authority (istiod)

istiod runs the mesh CA, issuing workload certificates in response to certificate signing requests from sidecars and ztunnel. This is authentication, not key agreement.

- Self-signed root: generated with `RSAKeySize` and no elliptic-curve option; the size comes from `CITADEL_SELF_SIGNED_CA_RSA_KEY_SIZE`, default 2048.[^19][^20]
- Plugged-in CA: the operator supplies the signing key in the `cacerts` secret; the key type is the operator's.[^8]
- Workload keys, sidecar path: pilot-agent generates RSA keys of `WORKLOAD_RSA_KEY_SIZE` bits (default 2048, minimum 2048), or ECDSA when `ECC_SIGNATURE_ALGORITHM` is set, with `ECC_CURVE` of `P256` (default) or `P384`. "Currently only ECDSA is supported" as the elliptic-curve algorithm.[^21][^22][^23]
- Workload keys, ambient path: see ztunnel above.[^17]
- Workload identities are SPIFFE URIs in the certificate subject alternative name, which Istio's certificate code parses by the `spiffe://` prefix.[^24]

### Ingress gateway

A gateway is an Envoy proxy configured by `Gateway` resources and mesh config. Group settings apply to server modes `SIMPLE` and `MUTUAL`, in this order: `meshConfig.tlsDefaults`, then the `ecdhCurves` field of the server's `tls` block, which wins.[^13][^11] The field is documented as: "If specified, only support the specified ecdh curves. Otherwise default to the default ecdh list supported by Envoy."[^11] With nothing set the gateway uses the Envoy defaults, as for sidecars. `COMPLIANCE_POLICY` is applied last and overrides both.[^13][^1]

### Mesh-wide settings

- `meshConfig.tlsDefaults.ecdhCurves`: applies to "all traffic except for ISTIO_MUTUAL mode", that is gateways and egress or non-mesh TLS. The accepted names include `X25519MLKEM768` and the pre-standard `X25519Kyber768Draft00`.[^12][^25]
- `meshConfig.meshMTLS.minProtocolVersion`: sets the minimum TLS version for mesh mTLS. No curve setting.[^12]
- `COMPLIANCE_POLICY` environment variable, read by istiod, the proxy and other components. Values and effects:[^1]

| Value | Policy | Key agreement | Added |
|---|---|---|---|
| `fips-140-2` | TLS 1.2 only, four ECDHE AES-GCM suites | P-256 | before 1.27.0 |
| `fips-140-3` | TLS 1.2 or 1.3, AES-GCM | P-256 or P-384 | 1.31.0 |
| `pqc` | TLS 1.3, `TLS_AES_128_GCM_SHA256` and `TLS_AES_256_GCM_SHA384` | `X25519MLKEM768` only (hybrid) | 1.27.0 |

The source comment says: "Setting compliance policy in the control plane is a necessary but not a sufficient requirement to achieve compliance."[^1] For `pqc` it says "This policy is experimental."[^1] The 1.27.0 release note says: "To enable this compliance policy in ambient mode, it must be set in pilot and ztunnel containers." and lists the data paths: mTLS between Envoy proxies and ztunnels, regular TLS on the downstream and upstream of Envoy proxies (for example a gateway), and the istiod xDS server.[^2] The `fips-140-2` release note says its restrictions are not applied to ztunnel.[^26]

### Vendor builds

- Tetrate Istio Subscription: documentation says "The Tetrate Istio distributions include a FIPS-validated build of Istio". It does not mention post-quantum algorithms.[^27]
- Solo.io, Red Hat OpenShift Service Mesh: no first-party statement on post-quantum key agreement or signatures was found (checked 2026-12-05).

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `COMPLIANCE_POLICY=pqc`: TLS 1.3 and X25519MLKEM768 only, in Envoy, istiod, ztunnel | 1.27.0 | `pkg:github/istio/istio@1.27.0` |[^2][^15] |
| `COMPLIANCE_POLICY=fips-140-3` | 1.31.0 | `pkg:github/istio/istio@1.31.0` |[^28] |
| Proxy built from Envoy 1.39.1-dev (no hybrid in Envoy default list) | 1.31.0 | `pkg:github/istio/istio@1.31.0` |[^4][^3] |
| Proxy built from Envoy 1.40.3-dev (hybrid in Envoy default list) | 1.32.0 (2026-11-09) | `pkg:github/istio/istio@1.32.0` |[^5][^3] |

The 1.27.0 row is the first release tag whose tree contains the release note; 1.26.0 does not contain it.[^2][^29]

## Configuration

### Enabling PQC

On 1.32.0 or later, nothing for sidecars and gateways, per the inference above. To enforce it on every path, set on istiod, the proxies and (ambient) ztunnel:[^2]

```
COMPLIANCE_POLICY=pqc
```

For gateways, per server:

```yaml
tls:
  mode: SIMPLE
  ecdhCurves:
    - X25519MLKEM768
```

### Disabling classical algorithms

`COMPLIANCE_POLICY=pqc` limits Envoy (`ecdh_curves: [X25519MLKEM768]`, minimum TLS 1.3), istiod's Go TLS (`CurvePreferences` of X25519MLKEM768 only) and ztunnel (aws-lc and OpenSSL providers) to the hybrid group. Peers that do not offer it cannot connect.[^30][^6] A gateway can be limited with `ecdhCurves` alone.[^11] Mesh mTLS cannot be limited with `meshMTLS`.[^12]

## Not verified

- Istio documentation (istio.io) pages about post-quantum settings: none was found; the evidence here is source code and release notes.
- Whether ztunnel offers X25519MLKEM768 by default, and which Cargo features the published `istio/ztunnel` images use.
- Release dates for 1.27.0 and 1.31.0.
- Solo.io and Red Hat OpenShift Service Mesh post-quantum support; any ML-DSA support in any component.

## References

[^1]: Istio source, `pkg/features/security.go`, `COMPLIANCE_POLICY`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/pkg/features/security.go#L35-L57 (accessed 2026-12-05)
[^2]: Istio release note `pqc.yaml`, tag 1.27.0. https://github.com/istio/istio/blob/1.27.0/releasenotes/notes/pqc.yaml (accessed 2026-12-05)
[^3]: Envoy changelogs 1.39.0 and 1.40.0 (see [Envoy](/software/envoy/)). https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs/1.40.0.yaml#L1625-L1628 (accessed 2026-12-05)
[^4]: Istio `istio.deps` at tag 1.31.0 (proxy commit 0a12a02) and `ENVOY_VERSION.txt` at that proxy commit (`1.39.1-dev`). https://github.com/istio/proxy/blob/0a12a02f0db52f6d229ec0fbe0f2091e1c02098b/ENVOY_VERSION.txt (accessed 2026-12-05)
[^5]: Istio `istio.deps` at tag 1.32.0 (proxy commit 7402706) and `ENVOY_VERSION.txt` at that proxy commit (`1.40.3-dev`). https://github.com/istio/proxy/blob/74027068e941c7a295be2bb7938f53fe4722a593/ENVOY_VERSION.txt (accessed 2026-12-05)
[^6]: ztunnel source, `src/tls/lib.rs`, commit 3d3c9d1. https://github.com/istio/ztunnel/blob/3d3c9d194b17e088f17cf1a41c2b38bb0fbd977e/src/tls/lib.rs#L56-L179 (accessed 2026-12-05)
[^7]: ztunnel `Cargo.toml`, commit 3d3c9d1. https://github.com/istio/ztunnel/blob/3d3c9d194b17e088f17cf1a41c2b38bb0fbd977e/Cargo.toml#L9-L14 (accessed 2026-12-05)
[^8]: Istio source, `security/pkg/pki/ca/ca.go`, `CACertsSecret`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/security/pkg/pki/ca/ca.go#L60-L70 (accessed 2026-12-05)
[^9]: Istio source tree searched for `mldsa`, `ml-dsa` and `dilithium`: no matches, commit 2e4e488. https://github.com/istio/istio/tree/2e4e488045e95e409bc86d6117a3060b78aa1c7e (accessed 2026-12-05)
[^10]: Istio source, `pkg/config/validation/agent/validation.go`, `ValidateMeshTLSConfig`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/pkg/config/validation/agent/validation.go#L857-L864 (accessed 2026-12-05)
[^11]: Istio API, `networking/v1alpha3/gateway.proto`, `ServerTLSSettings.ecdh_curves`, commit 0b6d841. https://github.com/istio/api/blob/0b6d841b7a80/networking/v1alpha3/gateway.proto#L591-L594 (accessed 2026-12-05)
[^12]: Istio API, `mesh/v1alpha1/config.proto`, `MeshConfig.TLSConfig`, `meshMTLS`, `tlsDefaults`, commit d3422e9. https://github.com/istio/api/blob/d3422e9dbb9a57a778f81eab06baa6b5966526c7/mesh/v1alpha1/config.proto#L1610-L1668 (accessed 2026-12-05)
[^13]: Istio source, `pilot/pkg/networking/core/listener.go`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/pilot/pkg/networking/core/listener.go#L195-L233 (accessed 2026-12-05)
[^14]: Istio source, `pilot/pkg/networking/core/cluster_tls.go`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/pilot/pkg/networking/core/cluster_tls.go#L299-L311 (accessed 2026-12-05)
[^15]: ztunnel source, `src/lib.rs`, `PQC_ENABLED` and `TLS12_ENABLED`, commit 3d3c9d1. https://github.com/istio/ztunnel/blob/3d3c9d194b17e088f17cf1a41c2b38bb0fbd977e/src/lib.rs#L49-L55 (accessed 2026-12-05)
[^16]: rustls release notes, 0.23.48 (2026-12-03). https://github.com/rustls/rustls/releases/tag/v/0.23.48 (accessed 2026-12-05)
[^17]: ztunnel source, `src/tls/csr.rs`, commit 3d3c9d1. https://github.com/istio/ztunnel/blob/3d3c9d194b17e088f17cf1a41c2b38bb0fbd977e/src/tls/csr.rs#L17-L35 (accessed 2026-12-05)
[^18]: ztunnel source, `src/config.rs`, `ECC_CURVE`, commit 3d3c9d1. https://github.com/istio/ztunnel/blob/3d3c9d194b17e088f17cf1a41c2b38bb0fbd977e/src/config.rs#L898 (accessed 2026-12-05)
[^19]: Istio source, `security/pkg/pki/ca/ca.go`, `createSelfSignedCaSecret`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/security/pkg/pki/ca/ca.go#L500-L510 (accessed 2026-12-05)
[^20]: Istio source, `pilot/pkg/bootstrap/istio_ca.go`, `CITADEL_SELF_SIGNED_CA_RSA_KEY_SIZE`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/pilot/pkg/bootstrap/istio_ca.go#L137 (accessed 2026-12-05)
[^21]: Istio source, `pilot/cmd/pilot-agent/options/options.go`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/pilot/cmd/pilot-agent/options/options.go#L93-L98 (accessed 2026-12-05)
[^22]: Istio source, `security/pkg/pki/util/generate_cert.go`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/security/pkg/pki/util/generate_cert.go#L42-L56 (accessed 2026-12-05)
[^23]: Istio source, `security/pkg/pki/util/generate_csr.go`, `MinimumRsaKeySize = 2048`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/security/pkg/pki/util/generate_csr.go#L39 (accessed 2026-12-05)
[^24]: Istio source, `security/pkg/pki/util/san.go`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/security/pkg/pki/util/san.go#L88 (accessed 2026-12-05)
[^25]: Istio source, `pkg/config/security/security.go`, `ValidECDHCurves`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/pkg/config/security/security.go#L352-L363 (accessed 2026-12-05)
[^26]: Istio release note `fips.yaml`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/releasenotes/notes/fips.yaml (accessed 2026-12-05)
[^27]: Tetrate, "FIPS-validated Istio builds", Tetrate Istio Subscription documentation. https://docs.tetrate.io/istio-subscription/introduction/fips (accessed 2026-12-05)
[^28]: Istio release note `fips-140-3-compliance-policy.yaml`, tag 1.31.0. https://github.com/istio/istio/blob/1.31.0/releasenotes/notes/fips-140-3-compliance-policy.yaml (accessed 2026-12-05)
[^29]: Istio tag 1.26.0, `releasenotes/notes/pqc.yaml` returns 404. https://github.com/istio/istio/blob/1.26.0/releasenotes/notes/pqc.yaml (accessed 2026-12-05)
[^30]: Istio source, `pkg/model/fips.go`, `EnforceGoCompliance` and `EnforceCompliance`, commit 2e4e488. https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/pkg/model/fips.go#L77-L133 (accessed 2026-12-05)
