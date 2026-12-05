---
title: Kubernetes
description: Container orchestrator whose control plane and kubelet take their TLS from the Go standard library.
vendor: Kubernetes project (CNCF)
website: https://kubernetes.io/
purl: pkg:github/kubernetes/kubernetes
---

[Kubernetes](https://kubernetes.io/) is a container orchestrator. Its control plane and kubelet are written in [Go](/software/go/) and take their TLS from the Go standard library.

The components set no group list unless an administrator does. Hybrid [X25519MLKEM768](/algorithms/x25519mlkem768/) has therefore been the default in [TLS 1.3](/protocols/tls-1.3/) since Kubernetes 1.33, which is built with Go 1.24: "Kubernetes v1.33, by virtue of using Go 1.24, supports hybrid post-quantum" key exchange.[^1] Releases 1.35, 1.36 and 1.37 are built with Go 1.26.11 at their latest patches, and [Go](/software/go/) says which hybrids that enables.[^2][^3][^4] From 1.36, `--tls-curve-preferences` on servers using the shared serving options, and `tlsCurvePreferences` in the kubelet configuration file, can drop classical groups.[^5][^6][^7] Certificates and service account keys are classical. `kubeadm` generates `RSA-2048` by default, with `RSA-3072`, `RSA-4096`, `ECDSA-P256` and `ECDSA-P384` selectable, and no post-quantum signature option was found.[^8][^11] No enhancement proposal for post-quantum work was found, and a maintainer wrote in 2026 that core Kubernetes relies on the Go standard library (checked 2026-12-05).[^10][^16]

{: .guidance }
> From 1.36, `kube-apiserver --tls-curve-preferences=4588` (X25519MLKEM768, 0x11EC in the IANA registry) limits key exchange to that group; not tested here.[^6][^14]

## Cryptographic operations

- **API server and kubelet serving**: TLS servers; with no curve flag Go picks groups, and a client with an older Go negotiates a classical one. The 2025 blog warns of "Go version mismatches leading to downgrades and issues with Client Hello packet sizes".[^1] Cipher suites: `--tls-cipher-suites` (default "the default Go cipher suites"), TLS 1.3 suites not configurable; `--tls-min-version`.[^11][^6]
- **Cluster certificates**: kubeadm `encryptionAlgorithm` is "RSA-2048" (default), "RSA-3072", "RSA-4096", "ECDSA-P256" or "ECDSA-P384" (v1beta4; P-384 in 1.34), all classical ([RSA](/algorithms/rsa/), [ECDSA](/algorithms/ecdsa-p256/));[^8] `kube-controller-manager` signs CSRs with a "PEM-encoded RSA or ECDSA private key".[^12]
- **Service account tokens**: JWTs ([JOSE](/protocols/jose/)) signed with `--service-account-signing-key-file`; verification keys are "PEM-encoded x509 RSA or ECDSA" via `--service-account-key-file`;[^11] OIDC `--oidc-signing-algs` accepts RS256, RS384, RS512, ES256, ES384, ES512, PS256, PS384, PS512, all classical.[^9]

## Versions

| Change | Version | Package URL | Source |
|---|---|---|---|
| `kubeadm` `encryptionAlgorithm` (RSA-2048 default, RSA-3072, RSA-4096, ECDSA-P256) | 1.31 | `pkg:github/kubernetes/kubernetes@v1.31.0` |[^8] |
| Built with Go 1.24; X25519MLKEM768 on by default in API server and kubelet | 1.33 | `pkg:github/kubernetes/kubernetes@v1.33.0` |[^1] |
| `ECDSA-P384` added to `encryptionAlgorithm` | 1.34 | `pkg:github/kubernetes/kubernetes@v1.34.0` |[^8] |
| `--tls-curve-preferences` flag added (PR 137115, merged 2026-03-13) | 1.36 | `pkg:github/kubernetes/kubernetes@v1.36.0` |[^5][^7] |
| Latest patch built with Go 1.26.11 | 1.35.11 | `pkg:github/kubernetes/kubernetes@v1.35.11` |[^3] |
| Latest patch built with Go 1.26.11 | 1.36.7 | `pkg:github/kubernetes/kubernetes@v1.36.7` |[^2] |
| Latest patch built with Go 1.26.11 | 1.37.3 | `pkg:github/kubernetes/kubernetes@v1.37.3` |[^4] |

1.36 notes: "Added the `--tls-curve-preferences` flag for configuring TLS key exchange mechanism." 1.35 and 1.36 are in the supported set with 1.37.[^5][^13] No earlier group setting was found (checked 2026-12-05).

## Configuration

- Enable: nothing from 1.33 if no curve list omits the hybrid group; the client (`kubectl`, controllers, workloads) must also offer it.[^1]
- Disable classical (from 1.36; not tested; clients not offering the group cannot connect): a comma-separated list of "numeric Go crypto/tls CurveID values"; "The order of the list is ignored, and key exchange mechanisms are chosen by Go from this list using an internal preference order." "The supported values depend on the Go version used." IANA assigns `X25519MLKEM768` 4588 (0x11EC).[^6][^14]

```
kube-apiserver --tls-curve-preferences=4588
```

- Components using `SecureServingOptions` "automatically gain the new flag", including `kube-scheduler` and `kube-controller-manager`;[^7] `kubelet` uses the configuration field `tlsCurvePreferences` ("If empty, the default Go curves will be used."), no flag found.[^15]

## Open work

- Issue 136417, "Post-Quantum Cryptography Readiness Observations & Recommendations (Research)", opened January 2026, `lifecycle/rotten` on 2026-11-16; a maintainer: "In Kubernetes core I'd expect basically all of this to be covered by the Go stdlib. I also wouldn't expect us to deviate much, if any from standard defaults."[^10]
- No `kubernetes/enhancements` issue for "post-quantum" (checked 2026-12-05); no post-quantum option for kubeadm certificates or service account tokens; `registry.k8s.io` images, managed services and `etcd` not checked.[^16]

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
