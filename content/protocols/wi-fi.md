---
title: Wi-Fi link security
description: Which parts of WEP, WPA, WPA2 and WPA3 use public-key cryptography, and what post-quantum work exists for each.
---

Wi-Fi security is the set of schemes that protect wireless networks: WEP, WPA, WPA2 and WPA3, standardised by IEEE 802.11 and certified by the [Wi-Fi Alliance](https://www.wi-fi.org/discover-wi-fi/security). WEP and WPA/WPA2-Personal use a shared secret with no public-key step, as the [4-way handshake](https://w1.fi/cgit/hostap/plain/src/common/wpa_common.c?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85) derives keys from a [pre-shared key](https://w1.fi/cgit/hostap/plain/wpa_supplicant/wpa_passphrase.c?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85) and nonces. Public-key cryptography appears in WPA3-Personal (SAE, [a Diffie-Hellman-style exchange](https://www.rfc-editor.org/rfc/rfc7664)), Enhanced Open ([OWE](https://www.rfc-editor.org/rfc/rfc8110), Diffie-Hellman) and Enterprise ([TLS inside EAP](https://www.rfc-editor.org/rfc/rfc5216), with certificates).

No published IEEE 802.11 standard, Wi-Fi Alliance program or RFC specifies a post-quantum option for any of these. IEEE P802.11bt is at Draft 1.0 in letter ballot, and the IETF EMU working group has [`draft-ietf-emu-pqc-eap-tls-04`](https://www.ietf.org/archive/id/draft-ietf-emu-pqc-eap-tls-04.txt) for TLS-based EAP methods. hostapd and wpa_supplicant have an experimental [`CONFIG_PQC`](https://w1.fi/cgit/hostap/plain/hostapd/defconfig?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85) build option for P802.11bt/D1.0, which is not in the [v2.12 ChangeLog](https://w1.fi/cgit/hostap/plain/hostapd/ChangeLog).

{: .blocked }
> [No post-quantum group](https://www.ieee802.org/11/Reports/tgbt_update.htm) is defined for SAE or OWE in any published specification.

## Where public-key cryptography is used

| Mode | Key establishment | Authentication | Post-quantum option specified |
|---|---|---|---|
| [WEP](https://w1.fi/cgit/hostap/plain/hostapd/hostapd.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85) | static shared key, 40 or 104 bits in hostapd configuration | knowledge of the shared key | none (symmetric only) |
| [WPA/WPA2-Personal](https://w1.fi/cgit/hostap/plain/wpa_supplicant/wpa_passphrase.c?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85) | pre-shared key (256 bits, from passphrase and SSID by PBKDF2 with SHA-1, 4096 iterations); 4-way handshake derives the PTK from PMK, addresses and nonces | knowledge of the pre-shared key | none (symmetric only) |
| WPA3-Personal | SAE, based on [RFC 7664](https://www.rfc-editor.org/rfc/rfc7664) Dragonfly: "discrete logarithm cryptography", ECC or FFC groups; group 19 (NIST P-256) is required in hostapd's description | password, mutual, built into the exchange | none |
| WPA2/WPA3-Enterprise | 802.1X with an EAP method; with EAP-TLS, TLS key exchange ([RFC 5216](https://www.rfc-editor.org/rfc/rfc5216): RSA or Diffie-Hellman key exchange key, or signature key plus `server_key_exchange`; RFC 9190: ephemeral `key_share` in TLS 1.3) | X.509 certificates: server MUST, peer SHOULD ([RFC 9190](https://www.rfc-editor.org/rfc/rfc9190)) | draft only |
| [WPA3-Enterprise 192-bit](https://w1.fi/cgit/hostap/plain/hostapd/hostapd.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85) | same as Enterprise; hostapd labels the key management "WPA3-Enterprise with 192-bit security/CNSA suite"; its TLS constraint sets P-384 and RSA keys of 3072 bits or more | certificates | none |
| [OWE / Enhanced Open](https://www.rfc-editor.org/rfc/rfc8110) | Diffie-Hellman in association; group 19 (256-bit ECC) MUST be supported; ECC and FFC groups allowed | none ("unauthenticated data encryption") | none |
| [Easy Connect (DPP)](https://w1.fi/cgit/hostap/plain/src/common/dpp_crypto.c?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85) | public-key based; hostapd implements P-256, P-384, P-521, BP-256, BP-384, BP-512, with P-256 mandatory | bootstrapping keys | none |

- WEP, WPA-PSK and WPA2-PSK: the sources read are hostapd and wpa_supplicant code and configuration comments; the IEEE 802.11 text itself is not freely available and was not read.
- SAE groups: [RFC 7664](https://www.rfc-editor.org/rfc/rfc7664) says ECC groups "MUST have a cofactor of one (1)"; it does not name groups. The groups used in WPA3 come from IEEE 802.11 and the WPA3 specification, which was not retrieved (see below).
- WPA3-Enterprise 192-bit: [the Wi-Fi Alliance press release](https://www.wi-fi.org/news-events/newsroom/wi-fi-alliance-introduces-wi-fi-certified-wpa3-security) says it "offers the equivalent of 192-bit cryptographic strength". The curve and RSA sizes in the table are from hostapd and [wpa_supplicant](https://w1.fi/cgit/hostap/plain/wpa_supplicant/wpa_supplicant.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85), not from the Wi-Fi Alliance specification, whose [download page](https://www.wi-fi.org/file/wpa3-specification) returned an HTML form instead of a document.
- This is the area the NSA advisory lists: it names Wi-Fi among the systems to inventory, see [NSA advisory](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) and [CNSA 2.0](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).

## Post-quantum options

| Body | What exists | Status |
|---|---|---|
| IEEE 802.11 task group TGbt | "TGbt - Post-Quantum Cryptography (PQC)", project P802.11bt | Draft 1.0 in [Letter Ballot 297](https://www.ieee802.org/11/Reports/tgbt_update.htm), 650 comments received, 232 resolved, editor told to start Draft 1.1 (September 2026 report) |
| IEEE 802.11 PQC study group | Preceded TGbt; goals include updating "SAE, OWE, AP PeerKey, FILS, or PASN" | {orange}PAR and CSD approved ([May and July 2025 reports](https://www.ieee802.org/11/Reports/pqc_update.htm)) |
| [Wi-Fi Alliance](https://www.wi-fi.org/discover-wi-fi/security) | no statement or program found on its security, WPA3, Enhanced Open, Easy Connect pages or newsroom listing | {grey}nothing specified |
| IETF EMU | [`draft-ietf-emu-pqc-eap-tls-04`](https://www.ietf.org/archive/id/draft-ietf-emu-pqc-eap-tls-04.txt) (30 October 2026, intended Standards Track) | Internet-Draft |

- [TGbt scope](https://www.ieee802.org/11/Reports/tgbt_update.htm): "authentication and key management (AKM) suites for PQC, digital signature and key establishment algorithms that use PQC, a password authenticated key exchange that uses PQC, and modifications to key handshake protocols for PQC".
- [The study group page](https://www.ieee802.org/11/Reports/pqc_update.htm) lists a July 2025 presentation titled "Post-Quantum Opportunistic Wireless Encryption Specification"; no OWE group appears in a published document.
- Draft text visible only through hostapd source: "[IEEE P802.11bt/D1.0, Table 12-aa1 (PQC profiles)](https://w1.fi/cgit/hostap/plain/src/common/wpa_common.h?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85)" lists `ML_KEM_1024`, `ECP_19_ML_KEM_512`, `ECP_20_ML_KEM_768`, `ECP_21_ML_KEM_1024`. D1.0 was released for commercial sale; its text was not read.
- [`draft-ietf-emu-pqc-eap-tls-04`](https://www.ietf.org/archive/id/draft-ietf-emu-pqc-eap-tls-04.txt): deployments that need long-term confidentiality "MUST use TLS 1.3" and "MUST negotiate a post-quantum or PQ/T hybrid key agreement group"; it "does not mandate a specific group", and notes `X25519MLKEM768` as the only hybrid group marked Recommended; peers MUST support a post-quantum or hybrid signature scheme, with ML-DSA named. See [X25519MLKEM768](/algorithms/x25519mlkem768/), [ML-DSA](/algorithms/ml-dsa/), [TLS 1.3](/protocols/tls-1.3/) and [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html).
- [RFC 9190](https://www.rfc-editor.org/rfc/rfc9190) (EAP-TLS with TLS 1.3) defines no post-quantum group; the key exchange is the TLS 1.3 "key_share" exchange.
- Certificates are the other half: a server certificate signed with a classical algorithm such as [ECDSA P-256](/algorithms/ecdsa-p256/) or [RSA](/algorithms/rsa/) is not covered by a key-agreement group.

## Downgrade and enforcement

- Which [SAE and OWE groups](https://w1.fi/cgit/hostap/plain/hostapd/hostapd.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85) an access point accepts is set by configuration; each side lists the groups it allows.
- hostapd `transition_disable` can set a "Transition Disable KDE" with bit 2 for WPA3-Enterprise and bit 3 for Enhanced Open (require OWE).
- For post-quantum profiles, [wpa_supplicant says](https://w1.fi/cgit/hostap/plain/wpa_supplicant/wpa_supplicant.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85) "only the explicit configuration can be used" for cases where only a PQC security profile is allowed.
- Nothing in the sources read lets a network require a post-quantum SAE or OWE group, because none is defined.

## Implementations

Pinned to hostap commit `1a3ad180d47e98fcefd0bf153acc74c57a03da85`, read 2026-12-05.

| Item | hostapd | wpa_supplicant |
|---|---|---|
| SAE groups | [`sae_groups`](https://w1.fi/cgit/hostap/plain/hostapd/hostapd.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85): "only the mandatory group 19" if unset; example `19 20 21` | [`sae_groups`](https://w1.fi/cgit/hostap/plain/wpa_supplicant/wpa_supplicant.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85): group 19 preferred, 20 (P-384) and 21 (P-521) also enabled by default |
| OWE groups | [`owe_groups`](https://w1.fi/cgit/hostap/plain/hostapd/hostapd.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85): all supported groups enabled by default, e.g. 19, 20, 21 with OpenSSL | [`owe_group`](https://w1.fi/cgit/hostap/plain/wpa_supplicant/wpa_supplicant.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85): 0 tries 19 first, then others; 19, 20 and 21 supported |
| Release note | [v2.12, 2026-08-07](https://w1.fi/cgit/hostap/plain/hostapd/ChangeLog): "enable SAE group 20 by default if SAE-EXT-KEY is enabled" | [v2.12, 2026-08-07; same release](https://w1.fi/cgit/hostap/plain/wpa_supplicant/ChangeLog) |
| EAP-TLS hybrid group | [`openssl_ecdh_curves`](https://w1.fi/cgit/hostap/plain/hostapd/hostapd.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85): example is classical (`P-521:P-384:P-256`); unset means automatic selection | [`openssl_ecdh_curves`](https://w1.fi/cgit/hostap/plain/wpa_supplicant/wpa_supplicant.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85): example "`X25519MLKEM768:P-384`" when the OpenSSL version supports hybrid groups; unset uses the OpenSSL default list |
| EAP-TLS signatures | [`openssl_sigalgs`](https://w1.fi/cgit/hostap/plain/hostapd/hostapd.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85): "`mldsa87` with library versions that support the post-quantum signature algorithms" | [`openssl_sigalgs`](https://w1.fi/cgit/hostap/plain/wpa_supplicant/wpa_supplicant.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85): `mldsa87:ecdsa_secp384r1_sha384` as the example |
| TLS 1.3 | not checked | [`tls_disable_tlsv1_3=0`](https://w1.fi/cgit/hostap/plain/wpa_supplicant/wpa_supplicant.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85): "enable TLSv1.3 (experimental - disabled by default)" |

- `CONFIG_PQC=y` in the [defconfig](https://w1.fi/cgit/hostap/plain/hostapd/defconfig?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85): "Post quantum cryptography (IEEE P802.11bt). Note: These features are experimental and still changing; do not enable for production use." It is commented out.
- In-progress commits (October 2026) add ML-KEM APIs and "PQC" support for IEEE 802.1X over Authentication frames with AKM suites 31 and 32; [the log search for "PQC"](https://w1.fi/cgit/hostap/log/?qt=grep&q=PQC) lists them and the [v2.12 ChangeLog](https://w1.fi/cgit/hostap/plain/hostapd/ChangeLog) does not.
- The commits read cover ML-KEM with ECDH groups in 802.1X over Authentication frames; no SAE or OWE post-quantum group was seen in the files read.

{: .guidance }
> With wpa_supplicant built against an OpenSSL that supports hybrid groups, a network block can set [`openssl_ecdh_curves=X25519MLKEM768:P-384`](https://w1.fi/cgit/hostap/plain/wpa_supplicant/wpa_supplicant.conf?id=1a3ad180d47e98fcefd0bf153acc74c57a03da85) for EAP-TLS.
