---
title: Istio
description: Service mesh whose data plane is Envoy sidecars or the Rust ztunnel, with its own certificate authority in istiod.
vendor: Istio project
website: https://istio.io/
purl: pkg:github/istio/istio
---

[Istio](https://istio.io/) is a service mesh. Sidecars and gateways use [Envoy](/software/envoy/), ambient mode uses ztunnel (Rust, built on [rustls](/software/rustls/)), and its certificate authority, istiod (Go), issues the workload certificates.

Setting `COMPLIANCE_POLICY=pqc` restricts Envoy, istiod and ztunnel to [X25519MLKEM768](/algorithms/x25519mlkem768/) with TLS 1.3. It has been available since 1.27.0, and the source calls it "experimental".[^1][^2] Without it, sidecar mTLS inherits Envoy's defaults. Istio 1.32.0 ships a proxy built from Envoy 1.40.3-dev, and Envoy offers X25519MLKEM768 by default from 1.40.0, but Istio's own documentation of this was not found (checked 2026-12-05).[^3][^4][^5] In ambient mode ztunnel offers only X25519MLKEM768 when the variable is set and it is built with the default `tls-aws-lc` feature; behaviour without the variable was not verified.[^6][^7] Workload certificates are classical: RSA 2048-bit by default, or ECDSA P-256 or P-384, and the source checked has no ML-DSA issuance.[^8][^9]

{: .guidance }
> To enforce the hybrid group on every path, set `COMPLIANCE_POLICY=pqc` on istiod, the proxies and (ambient) ztunnel; for gateways and non-mesh TLS use `ecdhCurves`.[^1][^2][^11]

## Cryptographic operations

- **Sidecar mTLS**: Envoy is client and server for [TLS 1.3](/protocols/tls-1.3/) between workloads. `meshMTLS` has no `ecdhCurves` support (validation: "mesh TLS does not support ECDH curves configuration"; API comment: "Mesh mTLS does not respect ECDH curves."), so groups are Envoy defaults.[^10][^12]
- The proxy pinned by 1.31.0 builds Envoy "1.39.1-dev" and 1.32.0 builds "1.40.3-dev"; Envoy added X25519MLKEM768 to its defaults in 1.40.0.[^3][^4][^5] This page infers 1.32.0 sidecars offer the hybrid by default and 1.31.0 do not; no Istio document states it.
- **Ambient (ztunnel)**: Rust on `rustls` "with pluggable crypto modules"; Cargo features `tls-aws-lc` (default), `tls-ring`, `tls-boring` (FIPS), `tls-openssl`. See [AWS-LC](/software/aws-lc/).[^6][^7]
- With `COMPLIANCE_POLICY=pqc`: `tls-aws-lc` and `tls-openssl` use `X25519MLKEM768` only (`tls-openssl` panics below OpenSSL 3.5.0); `tls-ring` and `tls-boring` do not read the variable. TLS 1.2 is off unless `TLS12_ENABLED` is `true`.[^15][^6]
- Without it, the `aws_lc_rs` provider supplies groups; `rustls` is set with `default-features = false`, and rustls says `prefer-post-quantum` was "easily lost when using default-features = false" before 0.23.48, so default offering is not verified.[^7][^16]
- ztunnel generates its workload key and CSR with ECDSA, P-256 (P-384 with `ECC_CURVE=P384`).[^17][^18]
- **Mesh CA (istiod)**: self-signed root is RSA, `CITADEL_SELF_SIGNED_CA_RSA_KEY_SIZE` default 2048;[^19][^20] plugged-in CA key type is the operator's (`cacerts` secret);[^8] sidecar workload keys are RSA (`WORKLOAD_RSA_KEY_SIZE`, default and minimum 2048) or ECDSA with `ECC_SIGNATURE_ALGORITHM`, `ECC_CURVE` `P256` (default) or `P384` ("Currently only ECDSA is supported");[^21][^22][^23] identities are SPIFFE URIs in the SAN.[^24]
- **Gateways**: for `SIMPLE` and `MUTUAL`, `meshConfig.tlsDefaults` applies, then the server's `tls.ecdhCurves` ("If specified, only support the specified ecdh curves. Otherwise default to the default ecdh list supported by Envoy."), then `COMPLIANCE_POLICY` overrides both.[^13][^11][^1]
- `meshConfig.tlsDefaults.ecdhCurves` applies to "all traffic except for ISTIO_MUTUAL mode" and accepts `X25519MLKEM768` and pre-standard `X25519Kyber768Draft00`.[^12][^25]
- **`COMPLIANCE_POLICY`** values:[^1]

| Value | Policy | Key agreement | Added |
|---|---|---|---|
| `fips-140-2` | TLS 1.2 only, four ECDHE AES-GCM suites | {red}P-256 | before 1.27.0 |
| `fips-140-3` | TLS 1.2 or 1.3, AES-GCM | {red}P-256 or P-384 | 1.31.0 |
| `pqc` | TLS 1.3, `TLS_AES_128_GCM_SHA256` and `TLS_AES_256_GCM_SHA384` | {green}`X25519MLKEM768` only (hybrid) | 1.27.0 |

- Source: "Setting compliance policy in the control plane is a necessary but not a sufficient requirement to achieve compliance."; `pqc` "is experimental."[^1] The 1.27.0 note: "To enable this compliance policy in ambient mode, it must be set in pilot and ztunnel containers."; it covers mTLS between Envoy proxies and ztunnels, downstream and upstream TLS of Envoy proxies, and the istiod xDS server.[^2] `fips-140-2` is not applied to ztunnel.[^26]
- **Vendors**: Tetrate says its distributions "include a FIPS-validated build of Istio", with no post-quantum mention;[^27] no first-party statement from Solo.io or Red Hat OpenShift Service Mesh (checked 2026-12-05).

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `COMPLIANCE_POLICY=pqc` (TLS 1.3, X25519MLKEM768 only) | 1.27.0 | `pkg:github/istio/istio@1.27.0` |[^2][^15][^29] |
| `COMPLIANCE_POLICY=fips-140-3`; proxy from Envoy 1.39.1-dev (no hybrid default) | 1.31.0 | `pkg:github/istio/istio@1.31.0` |[^28][^4][^3] |
| Proxy from Envoy 1.40.3-dev (hybrid in Envoy default list) | 1.32.0 (2026-11-09) | `pkg:github/istio/istio@1.32.0` |[^5][^3] |

## Configuration

- Enable: nothing on 1.32.0 or later for sidecars and gateways (inferred); otherwise `COMPLIANCE_POLICY=pqc`. Gateway, per server:[^2]

```yaml
tls:
  mode: SIMPLE
  ecdhCurves:
    - X25519MLKEM768
```

- Disable classical: `COMPLIANCE_POLICY=pqc` limits Envoy (`ecdh_curves: [X25519MLKEM768]`, TLS 1.3 minimum), istiod's Go TLS and ztunnel (aws-lc and OpenSSL providers) to the hybrid; peers not offering it cannot connect.[^30][^6] A gateway can use `ecdhCurves` alone; mesh mTLS cannot be limited with `meshMTLS`.[^11][^12]

## Not verified

- istio.io pages on post-quantum settings; ztunnel default offering and published image features; release dates for 1.27.0 and 1.31.0; any ML-DSA support.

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
