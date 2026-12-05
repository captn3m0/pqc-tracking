---
title: Wi-Fi link security
description: Which parts of WEP, WPA, WPA2 and WPA3 use public-key cryptography, and what post-quantum work exists for each.
---

Wi-Fi security is the set of schemes that protect wireless networks: WEP, WPA, WPA2 and WPA3, standardised by IEEE 802.11 and certified by the [Wi-Fi Alliance](https://www.wi-fi.org/discover-wi-fi/security). WEP and WPA/WPA2-Personal use a shared secret with no public-key step, as the 4-way handshake derives keys from a pre-shared key and nonces.[^1][^2][^3] Public-key cryptography appears in WPA3-Personal (SAE, a Diffie-Hellman-style exchange), Enhanced Open (OWE, Diffie-Hellman) and Enterprise (TLS inside EAP, with certificates).[^4][^5][^6][^7]

No published IEEE 802.11 standard, Wi-Fi Alliance program or RFC specifies a post-quantum option for any of these (checked 2026-12-05). IEEE P802.11bt is at Draft 1.0 in letter ballot, and the IETF EMU working group has `draft-ietf-emu-pqc-eap-tls-04` for TLS-based EAP methods.[^8][^9] hostapd and wpa_supplicant have an experimental `CONFIG_PQC` build option for P802.11bt/D1.0, which is not in the v2.12 ChangeLog.[^10][^11][^12]

{: .blocked }
> No post-quantum group is defined for SAE or OWE in any published specification (checked 2026-12-05).[^8][^13]

## Where public-key cryptography is used

| Mode | Key establishment | Authentication | Post-quantum option specified |
|---|---|---|---|
| WEP | static shared key, 40 or 104 bits in hostapd configuration | knowledge of the shared key | none (symmetric only)[^14] |
| WPA/WPA2-Personal | pre-shared key (256 bits, from passphrase and SSID by PBKDF2 with SHA-1, 4096 iterations); 4-way handshake derives the PTK from PMK, addresses and nonces | knowledge of the pre-shared key | none (symmetric only)[^2][^3] |
| WPA3-Personal | SAE, based on RFC 7664 Dragonfly: "discrete logarithm cryptography", ECC or FFC groups; group 19 (NIST P-256) is required in hostapd's description | password, mutual, built into the exchange | none[^4][^15] |
| WPA2/WPA3-Enterprise | 802.1X with an EAP method; with EAP-TLS, TLS key exchange (RFC 5216: RSA or Diffie-Hellman key exchange key, or signature key plus `server_key_exchange`; RFC 9190: ephemeral `key_share` in TLS 1.3) | X.509 certificates: server MUST, peer SHOULD (RFC 9190) | draft only[^5][^6][^9] |
| WPA3-Enterprise 192-bit | same as Enterprise; hostapd labels the key management "WPA3-Enterprise with 192-bit security/CNSA suite"; its TLS constraint sets P-384 and RSA keys of 3072 bits or more | certificates | none[^16][^17] |
| OWE / Enhanced Open | Diffie-Hellman in association; group 19 (256-bit ECC) MUST be supported; ECC and FFC groups allowed | none ("unauthenticated data encryption") | none[^7][^18][^19] |
| Easy Connect (DPP) | public-key based; hostapd implements P-256, P-384, P-521, BP-256, BP-384, BP-512, with P-256 mandatory | bootstrapping keys | none[^20][^21] |

- WEP, WPA-PSK and WPA2-PSK: the sources read are hostapd and wpa_supplicant code and configuration comments; the IEEE 802.11 text itself is not freely available and was not read.
- SAE groups: RFC 7664 says ECC groups "MUST have a cofactor of one (1)"; it does not name groups.[^4] The groups used in WPA3 come from IEEE 802.11 and the WPA3 specification, which was not retrieved (see below).
- WPA3-Enterprise 192-bit: the Wi-Fi Alliance press release says it "offers the equivalent of 192-bit cryptographic strength".[^22] The curve and RSA sizes in the table are from hostapd and wpa_supplicant, not from the Wi-Fi Alliance specification, whose download page returned an HTML form instead of a document (checked 2026-12-05).[^17][^23]
- This is the area the NSA advisory lists: it names Wi-Fi among the systems to inventory, see [NSA advisory](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) and [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).

## Post-quantum options

| Body | What exists | Status (checked 2026-12-05) |
|---|---|---|
| IEEE 802.11 task group TGbt | "TGbt - Post-Quantum Cryptography (PQC)", project P802.11bt | Draft 1.0 in Letter Ballot 297, 650 comments received, 232 resolved, editor told to start Draft 1.1 (September 2026 report)[^8][^23] |
| IEEE 802.11 PQC study group | Preceded TGbt; goals include updating "SAE, OWE, AP PeerKey, FILS, or PASN" | {orange}PAR and CSD approved (May and July 2025 reports)[^24] |
| Wi-Fi Alliance | no statement or program found on its security, WPA3, Enhanced Open, Easy Connect pages or newsroom listing | {grey}nothing specified[^25] |
| IETF EMU | `draft-ietf-emu-pqc-eap-tls-04` (30 October 2026, intended Standards Track) | Internet-Draft[^9] |

- TGbt scope: "authentication and key management (AKM) suites for PQC, digital signature and key establishment algorithms that use PQC, a password authenticated key exchange that uses PQC, and modifications to key handshake protocols for PQC".[^8]
- The study group page lists a July 2025 presentation titled "Post-Quantum Opportunistic Wireless Encryption Specification"; no OWE group appears in a published document.[^24]
- Draft text visible only through hostapd source: "IEEE P802.11bt/D1.0, Table 12-aa1 (PQC profiles)" lists `ML_KEM_1024`, `ECP_19_ML_KEM_512`, `ECP_20_ML_KEM_768`, `ECP_21_ML_KEM_1024`.[^26] D1.0 was released for commercial sale; its text was not read.[^8]
- `draft-ietf-emu-pqc-eap-tls-04`: deployments that need long-term confidentiality "MUST use TLS 1.3" and "MUST negotiate a post-quantum or PQ/T hybrid key agreement group"; it "does not mandate a specific group", and notes `X25519MLKEM768` as the only hybrid group marked Recommended; peers MUST support a post-quantum or hybrid signature scheme, with ML-DSA named.[^9] See [X25519MLKEM768](/algorithms/x25519mlkem768/), [ML-DSA](/algorithms/ml-dsa/), [TLS 1.3](/protocols/tls-1.3/) and [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html).
- RFC 9190 (EAP-TLS with TLS 1.3) defines no post-quantum group; the key exchange is the TLS 1.3 "key_share" exchange.[^6]
- Certificates are the other half: a server certificate signed with a classical algorithm such as [ECDSA P-256](/algorithms/ecdsa-p256/) or [RSA](/algorithms/rsa/) is not covered by a key-agreement group.

## Downgrade and enforcement

- Which SAE and OWE groups an access point accepts is set by configuration; each side lists the groups it allows.[^15][^18]
- hostapd `transition_disable` can set a "Transition Disable KDE" with bit 2 for WPA3-Enterprise and bit 3 for Enhanced Open (require OWE).[^27]
- For post-quantum profiles, wpa_supplicant says "only the explicit configuration can be used" for cases where only a PQC security profile is allowed.[^28]
- Nothing in the sources read lets a network require a post-quantum SAE or OWE group, because none is defined (checked 2026-12-05).

## Implementations

Pinned to hostap commit `1a3ad180d47e98fcefd0bf153acc74c57a03da85`, read 2026-12-05.

| Item | hostapd | wpa_supplicant |
|---|---|---|
| SAE groups | `sae_groups`: "only the mandatory group 19" if unset; example `19 20 21`[^15] | `sae_groups`: group 19 preferred, 20 (P-384) and 21 (P-521) also enabled by default[^29] |
| OWE groups | `owe_groups`: all supported groups enabled by default, e.g. 19, 20, 21 with OpenSSL[^18] | `owe_group`: 0 tries 19 first, then others; 19, 20 and 21 supported[^30] |
| Release note | v2.12, 2026-08-07: "enable SAE group 20 by default if SAE-EXT-KEY is enabled"[^10] | v2.12, 2026-08-07; same release[^31] |
| EAP-TLS hybrid group | `openssl_ecdh_curves`: example is classical (`P-521:P-384:P-256`); unset means automatic selection[^32] | `openssl_ecdh_curves`: example "`X25519MLKEM768:P-384`" when the OpenSSL version supports hybrid groups; unset uses the OpenSSL default list[^29] |
| EAP-TLS signatures | `openssl_sigalgs`: "`mldsa87` with library versions that support the post-quantum signature algorithms"[^32] | `openssl_sigalgs`: `mldsa87:ecdsa_secp384r1_sha384` as the example[^29] |
| TLS 1.3 | not checked | `tls_disable_tlsv1_3=0`: "enable TLSv1.3 (experimental - disabled by default)"[^29] |

- `CONFIG_PQC=y` in the defconfig: "Post quantum cryptography (IEEE P802.11bt). Note: These features are experimental and still changing; do not enable for production use." It is commented out.[^11]
- In-progress commits (October 2026) add ML-KEM APIs and "PQC" support for IEEE 802.1X over Authentication frames with AKM suites 31 and 32; the log search for "PQC" lists them and the v2.12 ChangeLog does not.[^10][^12][^26]
- The commits read cover ML-KEM with ECDH groups in 802.1X over Authentication frames; no SAE or OWE post-quantum group was seen in the files read (checked 2026-12-05).

{: .guidance }
> With wpa_supplicant built against an OpenSSL that supports hybrid groups, a network block can set `openssl_ecdh_curves=X25519MLKEM768:P-384` for EAP-TLS.[^29]

## References

[^1]: hostapd.conf, "Static WEP key configuration", at hostap commit 1a3ad180. https://w1.fi/cgit/hostap/plain/hostapd/hostapd.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85 (accessed 2026-12-05)
[^2]: hostap `src/crypto/sha1-pbkdf2.c` ("IEEE Std 802.11-2004, Clause H.4") and `wpa_supplicant/wpa_passphrase.c` (`pbkdf2_sha1(passphrase, ssid, ..., 4096, psk, 32)`), commit 1a3ad180. https://w1.fi/cgit/hostap/plain/wpa_supplicant/wpa_passphrase.c?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85 (accessed 2026-12-05)
[^3]: hostap `src/common/wpa_common.c`, `wpa_pmk_to_ptk`: "PTK = PRF-X(PMK, "Pairwise key expansion", Min(AA, SA) || Max(AA, SA) || Min(ANonce, SNonce) || Max(ANonce, SNonce)", commit 1a3ad180. https://w1.fi/cgit/hostap/plain/src/common/wpa_common.c?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85 (accessed 2026-12-05)
[^4]: RFC 7664, Dragonfly Key Exchange, November 2015, sections 1 and 2.1. https://www.rfc-editor.org/rfc/rfc7664 (accessed 2026-12-05)
[^5]: RFC 5216, The EAP-TLS Authentication Protocol, section 2.1.3. https://www.rfc-editor.org/rfc/rfc5216 (accessed 2026-12-05)
[^6]: RFC 9190, EAP-TLS 1.3: Using the Extensible Authentication Protocol with TLS 1.3, section 2.1. https://www.rfc-editor.org/rfc/rfc9190 (accessed 2026-12-05)
[^7]: RFC 8110, Opportunistic Wireless Encryption, March 2017, section 1 and 3. https://www.rfc-editor.org/rfc/rfc8110 (accessed 2026-12-05)
[^8]: IEEE 802.11 TGbt (PQC) meeting update, September 2026. https://www.ieee802.org/11/Reports/tgbt_update.htm (accessed 2026-12-05)
[^9]: draft-ietf-emu-pqc-eap-tls-04, Post-Quantum Enhancements to TLS-Based EAP Methods, 30 October 2026. https://www.ietf.org/archive/id/draft-ietf-emu-pqc-eap-tls-04.txt (accessed 2026-12-05)
[^10]: hostapd ChangeLog, v2.12 2026-08-07. https://w1.fi/cgit/hostap/plain/hostapd/ChangeLog (accessed 2026-12-05)
[^11]: hostapd `defconfig`, "Post quantum cryptography (IEEE P802.11bt)", commit 1a3ad180. https://w1.fi/cgit/hostap/plain/hostapd/defconfig?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85 (accessed 2026-12-05)
[^12]: hostap git log, search "PQC". https://w1.fi/cgit/hostap/log/?qt=grep&q=PQC (accessed 2026-12-05)
[^13]: IEEE 802.11 working group page and PQC study group update. https://www.ieee802.org/11/ (accessed 2026-12-05)
[^14]: hostapd.conf WEP key lengths: "40-bit (64-bit), 104-bit (128-bit), or 128-bit (152-bit) WEP", same document as [^1].
[^15]: hostapd.conf, `sae_groups`: "SAE implementation are required to support group 19 (ECC group defined over a 256-bit prime order field)", same document as [^1].
[^16]: hostapd.conf: "WPA-EAP-SUITE-B-192 = WPA3-Enterprise with 192-bit security/CNSA suite", same document as [^1].
[^17]: wpa_supplicant.conf, `tls_suiteb=1`: "apply Suite B 192-bit constraints on TLS; this is used in particular when using Suite B with RSA keys of >= 3K (3072) bits"; `src/crypto/tls_openssl.c` sets `NID_secp384r1` and `ECDHE-RSA-AES256-GCM-SHA384`, commit 1a3ad180. https://w1.fi/cgit/hostap/plain/wpa_supplicant/wpa_supplicant.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85 (accessed 2026-12-05)
[^18]: hostapd.conf, `owe_groups`: "OWE implementations are required to support group 19 (NIST P-256)", same document as [^1].
[^19]: Wi-Fi Alliance, Security: Wi-Fi Enhanced Open "provide unauthenticated data encryption". https://www.wi-fi.org/discover-wi-fi/security (accessed 2026-12-05)
[^20]: hostap `src/common/dpp_crypto.c`, `dpp_curves` table: "The mandatory to support and the default NIST P-256 curve", commit 1a3ad180. https://w1.fi/cgit/hostap/plain/src/common/dpp_crypto.c?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85 (accessed 2026-12-05)
[^21]: Wi-Fi Alliance, Wi-Fi Easy Connect: "Public key cryptography for secure authentication". https://www.wi-fi.org/discover-wi-fi/wi-fi-easy-connect (accessed 2026-12-05)
[^22]: Wi-Fi Alliance, Wi-Fi Alliance introduces Wi-Fi CERTIFIED WPA3 security, 2018-06-25. https://www.wi-fi.org/news-events/newsroom/wi-fi-alliance-introduces-wi-fi-certified-wpa3-security (accessed 2026-12-05)
[^23]: Wi-Fi Alliance, WPA3 specification page, which returned the site's download page rather than the document. https://www.wi-fi.org/file/wpa3-specification (accessed 2026-12-05)
[^24]: IEEE 802.11 PQC Study Group meeting update, May and July 2025. https://www.ieee802.org/11/Reports/pqc_update.htm (accessed 2026-12-05)
[^25]: Wi-Fi Alliance pages read, no post-quantum text found: https://www.wi-fi.org/discover-wi-fi/security, https://www.wi-fi.org/discover-wi-fi/wi-fi-easy-connect, https://www.wi-fi.org/news-events/newsroom (accessed 2026-12-05)
[^26]: hostap `src/common/wpa_common.h`, "IEEE P802.11bt/D1.0, Table 12-aa1 (PQC profiles)", commit 1a3ad180. https://w1.fi/cgit/hostap/plain/src/common/wpa_common.h?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85 (accessed 2026-12-05)
[^27]: hostapd.conf, `transition_disable`, same document as [^1].
[^28]: wpa_supplicant.conf, `security_profiles`: "For cases where only a security profile is allowed to be used (e.g., PQC), only the explicit configuration can be used", same document as [^17].
[^29]: wpa_supplicant.conf, `sae_groups`, `openssl_ecdh_curves`, `openssl_sigalgs`, `tls_disable_tlsv1_3`, same document as [^17].
[^30]: wpa_supplicant.conf, `owe_group`, same document as [^17].
[^31]: wpa_supplicant ChangeLog, v2.12 2026-08-07. https://w1.fi/cgit/hostap/plain/wpa_supplicant/ChangeLog (accessed 2026-12-05)
[^32]: hostapd.conf, `openssl_ecdh_curves` and `openssl_sigalgs`, same document as [^1].
