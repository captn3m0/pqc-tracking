---
title: Istio
description: Service mesh whose data plane is Envoy sidecars or the Rust ztunnel, with its own certificate authority in istiod.
vendor: Istio project
website: https://istio.io/
purl: pkg:github/istio/istio
---

[Istio](https://istio.io/) is a service mesh. Sidecars and gateways use [Envoy](/software/envoy/), ambient mode uses ztunnel (Rust, built on [rustls](/software/rustls/)), and its certificate authority, istiod (Go), issues the workload certificates.

Setting `COMPLIANCE_POLICY=pqc` restricts Envoy, istiod and ztunnel to [X25519MLKEM768](/algorithms/x25519mlkem768/) with TLS 1.3. It has been available since 1.27.0, and [the source calls it "experimental"](https://github.com/istio/istio/blob/1.27.0/releasenotes/notes/pqc.yaml). Without it, sidecar mTLS inherits Envoy's defaults. Istio 1.32.0 ships a proxy built from Envoy 1.40.3-dev, and Envoy offers X25519MLKEM768 by default from 1.40.0, but Istio's own documentation of this was not found. In ambient mode ztunnel offers only X25519MLKEM768 when the variable is set and it is built with the default `tls-aws-lc` feature; behaviour without the variable was not verified. Workload certificates are classical: RSA 2048-bit by default, or ECDSA P-256 or P-384, and the source checked has [no ML-DSA issuance](https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/security/pkg/pki/ca/ca.go#L60-L70).

{: .guidance }
> To enforce the hybrid group on every path, set `COMPLIANCE_POLICY=pqc` on istiod, the proxies and (ambient) ztunnel; for gateways and non-mesh TLS use `ecdhCurves`.

## Cryptographic operations

- **Sidecar mTLS**: Envoy is client and server for [TLS 1.3](/protocols/tls-1.3/) between workloads. `meshMTLS` has no `ecdhCurves` support (validation: "mesh TLS does not support ECDH curves configuration"; API comment: "Mesh mTLS does not respect ECDH curves."), so groups are Envoy defaults.
- The proxy pinned by 1.31.0 builds Envoy "1.39.1-dev" and 1.32.0 builds "1.40.3-dev"; Envoy added X25519MLKEM768 to its defaults in [1.40.0](https://github.com/envoyproxy/envoy/blob/1756f7ddc57c66c79884b070ecede100643e78d8/changelogs/1.40.0.yaml#L1625-L1628). This page infers 1.32.0 sidecars offer the hybrid by default and 1.31.0 do not; no Istio document states it.
- **Ambient (ztunnel)**: [Rust on `rustls`](https://github.com/istio/ztunnel/blob/3d3c9d194b17e088f17cf1a41c2b38bb0fbd977e/src/tls/lib.rs#L56-L179) "with pluggable crypto modules"; Cargo features `tls-aws-lc` (default), `tls-ring`, `tls-boring` (FIPS), `tls-openssl`. See [AWS-LC](/software/aws-lc/).
- With `COMPLIANCE_POLICY=pqc`: `tls-aws-lc` and `tls-openssl` use `X25519MLKEM768` only (`tls-openssl` panics below OpenSSL 3.5.0); `tls-ring` and `tls-boring` do not read the variable. TLS 1.2 is off unless `TLS12_ENABLED` is [`true`](https://github.com/istio/ztunnel/blob/3d3c9d194b17e088f17cf1a41c2b38bb0fbd977e/src/lib.rs#L49-L55).
- Without it, the `aws_lc_rs` provider supplies groups; `rustls` is [set with `default-features = false`](https://github.com/istio/ztunnel/blob/3d3c9d194b17e088f17cf1a41c2b38bb0fbd977e/Cargo.toml#L9-L14), and rustls says `prefer-post-quantum` was "easily lost when using default-features = false" before 0.23.48, so default offering is not verified.
- ztunnel generates its workload key and CSR with ECDSA, P-256 ([P-384 with `ECC_CURVE=P384`](https://github.com/istio/ztunnel/blob/3d3c9d194b17e088f17cf1a41c2b38bb0fbd977e/src/tls/csr.rs#L17-L35)).
- **Mesh CA (istiod)**: self-signed root is RSA, [`CITADEL_SELF_SIGNED_CA_RSA_KEY_SIZE` default 2048](https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/security/pkg/pki/ca/ca.go#L500-L510); plugged-in CA key type is the operator's ([`cacerts` secret](https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/security/pkg/pki/ca/ca.go#L60-L70)); sidecar workload keys are RSA (`WORKLOAD_RSA_KEY_SIZE`, default and minimum 2048) or ECDSA with `ECC_SIGNATURE_ALGORITHM`, `ECC_CURVE` `P256` (default) or `P384` ([`ECC_SIGNATURE_ALGORITHM`](https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/pilot/cmd/pilot-agent/options/options.go#L93-L98): "Currently only ECDSA is supported"); identities are SPIFFE URIs in the [SAN](https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/security/pkg/pki/util/san.go#L88).
- **Gateways**: for `SIMPLE` and `MUTUAL`, `meshConfig.tlsDefaults` applies, then the server's `tls.ecdhCurves` ("If specified, only support the specified ecdh curves. Otherwise default to the default ecdh list supported by Envoy."), then [`COMPLIANCE_POLICY` overrides both](https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/pilot/pkg/networking/core/listener.go#L195-L233).
- `meshConfig.tlsDefaults.ecdhCurves` applies to "all traffic except for ISTIO_MUTUAL mode" and accepts `X25519MLKEM768` and pre-standard [`X25519Kyber768Draft00`](https://github.com/istio/api/blob/d3422e9dbb9a57a778f81eab06baa6b5966526c7/mesh/v1alpha1/config.proto#L1610-L1668).
- **[`COMPLIANCE_POLICY`** values](https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/pkg/features/security.go#L35-L57):

| Value | Policy | Key agreement | Added |
|---|---|---|---|
| `fips-140-2` | TLS 1.2 only, four ECDHE AES-GCM suites | {red}P-256 | before 1.27.0 |
| `fips-140-3` | TLS 1.2 or 1.3, AES-GCM | {red}P-256 or P-384 | 1.31.0 |
| `pqc` | TLS 1.3, `TLS_AES_128_GCM_SHA256` and `TLS_AES_256_GCM_SHA384` | {green}`X25519MLKEM768` only (hybrid) | 1.27.0 |

- Source: "Setting compliance policy in the control plane is a necessary but not a sufficient requirement to achieve compliance."; `pqc` "is experimental." The 1.27.0 note: "To enable this compliance policy in ambient mode, it must be set in pilot and ztunnel containers."; it covers mTLS between Envoy proxies and ztunnels, downstream and upstream TLS of Envoy proxies, and the [istiod xDS server](https://github.com/istio/istio/blob/1.27.0/releasenotes/notes/pqc.yaml). `fips-140-2` is not [applied to ztunnel](https://github.com/istio/istio/blob/2e4e488045e95e409bc86d6117a3060b78aa1c7e/releasenotes/notes/fips.yaml).
- **Vendors**: Tetrate says its distributions "include a FIPS-validated build of Istio", with [no post-quantum mention](https://docs.tetrate.io/istio-subscription/introduction/fips); no first-party statement from Solo.io or Red Hat OpenShift Service Mesh.

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `COMPLIANCE_POLICY=pqc` (TLS 1.3, X25519MLKEM768 only) | 1.27.0 | `pkg:github/istio/istio@1.27.0` | [release notes](https://github.com/istio/istio/blob/1.27.0/releasenotes/notes/pqc.yaml) |
| `COMPLIANCE_POLICY=fips-140-3`; proxy from Envoy 1.39.1-dev (no hybrid default) | 1.31.0 | `pkg:github/istio/istio@1.31.0` | [release notes](https://github.com/istio/istio/blob/1.31.0/releasenotes/notes/fips-140-3-compliance-policy.yaml) |
| Proxy from Envoy 1.40.3-dev (hybrid in Envoy default list) | 1.32.0 (2026-11-09) | `pkg:github/istio/istio@1.32.0` | [docs](https://github.com/istio/proxy/blob/74027068e941c7a295be2bb7938f53fe4722a593/ENVOY_VERSION.txt) |

## Configuration

- Enable: nothing on 1.32.0 or later for sidecars and gateways (inferred); otherwise `COMPLIANCE_POLICY=pqc`. Gateway, [per server](https://github.com/istio/istio/blob/1.27.0/releasenotes/notes/pqc.yaml):

```yaml
tls:
  mode: SIMPLE
  ecdhCurves:
    - X25519MLKEM768
```

- Disable classical: `COMPLIANCE_POLICY=pqc` limits Envoy (`ecdh_curves: [X25519MLKEM768]`, TLS 1.3 minimum), istiod's Go TLS and ztunnel (aws-lc and OpenSSL providers) to the hybrid; peers not offering it cannot connect. A gateway can use `ecdhCurves` alone; mesh mTLS cannot be limited with [`meshMTLS`](https://github.com/istio/api/blob/0b6d841b7a80/networking/v1alpha3/gateway.proto#L591-L594).

## Not verified

- istio.io pages on post-quantum settings; ztunnel default offering and published image features; release dates for 1.27.0 and 1.31.0; any ML-DSA support.
