---
title: Kubernetes
description: Container orchestrator whose control plane and kubelet take their TLS from the Go standard library.
vendor: Kubernetes project (CNCF)
website: https://kubernetes.io/
purl: pkg:github/kubernetes/kubernetes
reviewed: 2026-12-05
---

Kubernetes components such as `kube-apiserver` and `kubelet` are written in [Go](/software/go/) and use its `crypto/tls` package. The Go version a release is built with decides which key agreement groups are available. Kubernetes sets no group list of its own unless an administrator passes one.[^1]

## Summary

- Key agreement in [TLS 1.3](/protocols/tls-1.3/): hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) is **default** from Kubernetes 1.33, because that release is built with Go 1.24 and Kubernetes does not set `Config.CurvePreferences`.[^1] The project's own blog post says: "Kubernetes v1.33, by virtue of using Go 1.24, supports hybrid post-quantum" key exchange.[^1]
- Releases 1.35, 1.36 and 1.37 are built with Go 1.26.11 at their latest patch releases.[^2][^3][^4] See [Go](/software/go/) for which hybrid groups that Go version enables by default.
- Classical groups **can be disabled** from 1.36 with `--tls-curve-preferences` on servers that use the shared serving options, and with `tlsCurvePreferences` in the kubelet configuration file.[^5][^6][^7]
- Authentication: certificates and service account keys are classical. `kubeadm` generates `RSA-2048` by default; `RSA-3072`, `RSA-4096`, `ECDSA-P256` and `ECDSA-P384` can be chosen.[^8] No post-quantum signature option was found in the documentation (checked 2026-12-05).
- Service account tokens are signed with the key given by `--service-account-signing-key-file`; the verification key file is documented as holding "RSA or ECDSA" keys.[^11]
- No Kubernetes enhancement proposal for post-quantum work was found. A maintainer wrote in 2026 that core Kubernetes relies on the Go standard library (checked 2026-12-05).[^10][^16]

## Cryptographic operations

### API server and kubelet serving

`kube-apiserver` and `kubelet` are TLS servers. Clients include `kubectl`, other components and workloads. With no curve flag, Go picks the groups. A group is only used if the client also offers it, so a client built with an older Go negotiates a classical group. The 2025 blog post warns of "Go version mismatches leading to downgrades and issues with Client Hello packet sizes".[^1]

Cipher suites are set with `--tls-cipher-suites`; when omitted "the default Go cipher suites will be used". TLS 1.3 suites are not configurable.[^11][^6] The minimum version is set with `--tls-min-version`.[^11] These are not group settings.

### Cluster certificates

`kubeadm` creates the cluster certificate authority and component certificates. `ClusterConfiguration.encryptionAlgorithm` "holds the type of asymmetric encryption algorithm used for keys and certificates. Can be one of "RSA-2048" (default), "RSA-3072", "RSA-4096", "ECDSA-P256" or "ECDSA-P384"."[^8] The field was added in kubeadm API v1beta4, and `ECDSA-P384` in Kubernetes 1.34.[^8] All of these are classical ([RSA](/algorithms/rsa/), [ECDSA](/algorithms/ecdsa-p256/)).

`kube-controller-manager` signs certificates for CSRs with a "PEM-encoded RSA or ECDSA private key".[^12]

### Service account tokens

The API server issues JWTs ([JOSE](/protocols/jose/)) to service accounts and signs them with the private key from `--service-account-signing-key-file`.[^11] Verification keys are supplied with `--service-account-key-file` as "PEM-encoded x509 RSA or ECDSA" keys.[^11] The documentation read for this page does not list the JWT algorithm names (checked 2026-12-05). OpenID Connect authentication has a separate `--oidc-signing-algs` list accepting RS256, RS384, RS512, ES256, ES384, ES512, PS256, PS384 and PS512, all classical.[^9]

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| Built with Go 1.24; X25519MLKEM768 on by default in `crypto/tls`, so in API server and kubelet | 1.33 | `pkg:github/kubernetes/kubernetes@v1.33.0` |[^1] |
| `kubeadm` `encryptionAlgorithm` (RSA-2048 default, RSA-3072, RSA-4096, ECDSA-P256) | 1.31 | `pkg:github/kubernetes/kubernetes@v1.31.0` |[^8] |
| `ECDSA-P384` added to `encryptionAlgorithm` | 1.34 | `pkg:github/kubernetes/kubernetes@v1.34.0` |[^8] |
| `--tls-curve-preferences` flag added (PR 137115, merged 2026-03-13) | 1.36 | `pkg:github/kubernetes/kubernetes@v1.36.0` |[^5][^7] |
| Latest patch built with Go 1.26.11 | 1.35.11 | `pkg:github/kubernetes/kubernetes@v1.35.11` |[^3] |
| Latest patch built with Go 1.26.11 | 1.36.7 | `pkg:github/kubernetes/kubernetes@v1.36.7` |[^2] |
| Latest patch built with Go 1.26.11 | 1.37.3 | `pkg:github/kubernetes/kubernetes@v1.37.3` |[^4] |

The 1.36 release notes read: "Added the `--tls-curve-preferences` flag for configuring TLS key exchange mechanism."[^5] The 1.35 and 1.36 releases are in the project's supported set with 1.37.[^13]

## Configuration

### Enabling PQC

Nothing to enable from 1.33; run a release built with Go 1.24 or later and do not set a curve list that omits the hybrid group. A connection uses the hybrid group only if the client offers it: `kubectl`, controllers and workloads must also be built with Go 1.24 or later or another library that offers the group.[^1]

### Disabling classical algorithms

From 1.36, `kube-apiserver` takes a comma-separated list of "numeric Go crypto/tls CurveID values". "The order of the list is ignored, and key exchange mechanisms are chosen by Go from this list using an internal preference order."[^6] The IANA TLS Supported Groups registry assigns `X25519MLKEM768` the value 4588 (0x11EC).[^14] To allow only that group:

```
kube-apiserver --tls-curve-preferences=4588
```

This has not been tested here (2026-12-05), and whether Go accepts the value depends on the Go version. The documentation says "The supported values depend on the Go version used."[^6] Clients that do not offer the group cannot connect.

The PR description says components using `SecureServingOptions` "automatically gain the new flag", naming `kube-scheduler` and `kube-controller-manager`.[^7] The `kubelet` command-line reference read for this page has no such flag; its configuration file field is `tlsCurvePreferences`: "If empty, the default Go curves will be used."[^15] The flag for `kubelet` itself was not found (checked 2026-12-05).

The 1.36 changelog is the first entry found for a group setting; no earlier one was found (checked 2026-12-05).

## Open work

- Issue 136417, "Post-Quantum Cryptography Readiness Observations & Recommendations (Research)", opened January 2026 in `kubernetes/kubernetes`, was open and marked `lifecycle/rotten` on 2026-11-16 (checked 2026-12-05). A maintainer wrote: "In Kubernetes core I'd expect basically all of this to be covered by the Go stdlib. I also wouldn't expect us to deviate much, if any from standard defaults."[^10]
- A search of `kubernetes/enhancements` issues for "post-quantum" returned no results (checked 2026-12-05).[^16]
- A post-quantum signature option for `kubeadm` certificates or service account tokens: nothing published (checked 2026-12-05).
- Not checked: official images on `registry.k8s.io`, managed Kubernetes services and `etcd`.

## References

[^1]: Fabian Kammel, "Post-Quantum Cryptography in Kubernetes", Kubernetes blog, 2025-07-18. https://kubernetes.io/blog/2025/07/18/pqc-in-k8s/ (accessed 2026-12-05)
[^2]: Kubernetes CHANGELOG-1.36, v1.36.7: "Kubernetes is now built with Go 1.26.11." https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.36.md (accessed 2026-12-05)
[^3]: Kubernetes CHANGELOG-1.35, v1.35.11: "Kubernetes is now built with Go 1.26.11." https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.35.md (accessed 2026-12-05)
[^4]: Kubernetes CHANGELOG-1.37, v1.37.3: "Kubernetes is now built with Go 1.26.11." https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.37.md (accessed 2026-12-05)
[^5]: Kubernetes CHANGELOG-1.36, v1.36.0, Feature section. https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.36.md (accessed 2026-12-05)
[^6]: kube-apiserver reference, `--tls-curve-preferences` and `--tls-cipher-suites`. https://kubernetes.io/docs/reference/command-line-tools-reference/kube-apiserver/ (accessed 2026-12-05)
[^7]: kubernetes/kubernetes pull request 137115, "Add --tls-curve-preferences flag for configuring TLS key exchange mechanism (curves)", merged 2026-03-13. https://github.com/kubernetes/kubernetes/pull/137115 (accessed 2026-12-05)
[^8]: kubeadm configuration (v1beta4) reference, `encryptionAlgorithm` and change list. https://kubernetes.io/docs/reference/config-api/kubeadm-config.v1beta4/ (accessed 2026-12-05)
[^9]: Kubernetes documentation, Authenticating (`--oidc-signing-algs`, ServiceAccount flags). https://kubernetes.io/docs/reference/access-authn-authz/authentication/ (accessed 2026-12-05)
[^10]: kubernetes/kubernetes issue 136417. https://github.com/kubernetes/kubernetes/issues/136417 (accessed 2026-12-05)
[^11]: kube-apiserver reference, `--tls-min-version`, `--service-account-key-file`, `--service-account-signing-key-file`. https://kubernetes.io/docs/reference/command-line-tools-reference/kube-apiserver/ (accessed 2026-12-05)
[^12]: kube-controller-manager reference, `--cluster-signing-key-file`. https://kubernetes.io/docs/reference/command-line-tools-reference/kube-controller-manager/ (accessed 2026-12-05)
[^13]: Kubernetes releases. https://kubernetes.io/releases/ (accessed 2026-12-05)
[^14]: IANA, TLS Supported Groups registry. https://www.iana.org/assignments/tls-parameters/tls-parameters-8.csv (accessed 2026-12-05)
[^15]: KubeletConfiguration (v1beta1) reference, `tlsCurvePreferences`. https://kubernetes.io/docs/reference/config-api/kubelet-config.v1beta1/ (accessed 2026-12-05)
[^16]: GitHub issue search in kubernetes/enhancements for "post-quantum". https://github.com/kubernetes/enhancements/issues?q=is%3Aissue+post-quantum (accessed 2026-12-05)
