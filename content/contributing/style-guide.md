---
title: Style guide
description: How pages are named, structured and worded.
---

This guide covers how a page is laid out and worded. What may be claimed, and on what evidence, is in the [editorial guidelines](/contributing/editorial-guidelines/).

## The four questions

Every product page answers these:

1. Does it support PQC, and to what degree? Which algorithms, hybrid or not, and is any configuration needed?
2. Which version or release date brought each capability?
3. Has the vendor committed to anything that has not shipped yet?
4. Can classical algorithms, especially elliptic curves, be disabled?

## Page types and paths

| Type | Path | Example |
|---|---|---|
| Vendor overview | `vendor/index` | `/cloudflare/` |
| Product or service | `vendor/product` | `/cloudflare/workers/` |
| Open source software | `software/name` | `/openssh/` |
| Protocol | `protocols/name` | `/tls-1.3/` |
| Algorithm | `algorithms/name` | `/x25519mlkem768/` |

Software, platform, protocol and algorithm pages are served without their folder, at `/openssh/`, `/debian/`, `/tls-1.3/` and `/ml-kem/`, so their file names must be unique across the four folders and must not match a vendor folder. Paths are lowercase words separated by hyphens. Use the name the vendor uses for the product. A product gets its own page when it has its own answer to the four questions; otherwise it is a section on a broader page.

A vendor with a single product page has no overview page; `/vendor/` redirects to the product.

Open source software lives under `software/` even when one company leads it. A hosted service that a company runs lives under that vendor.

## Front matter

Every page starts with a short block of plain `key: value` lines.

```
---
title: OpenSSH
icon: openbsd
description: SSH client and server from the OpenBSD project.
vendor: OpenBSD
website: https://www.openssh.com/
purl: pkg:generic/openssh
---
```

Only `title` is required. `icon` is a [Simple Icons](https://simpleicons.org/) slug such as `icon: firefox`, shown at the top of the page; product pages take their vendor's icon when they have none. `alternate_urls` is an optional comma-separated list of other addresses that should lead to the page, such as `alternate_urls: /k8s, /kube`; write them in lowercase. There is no date to maintain: each page shows the date of its last edit, taken from the repository history. `purl` is the package URL of the upstream project, without a version.

## Sections of a product or software page

After the introduction, use these headings, in this order. Leave out a section that has nothing in it.

### Introduction

A page has no "Summary" heading. It opens with plain prose, written the way a person would explain it to a colleague:

1. One or two sentences on what the product is and what it does, with a link to it.
2. One short paragraph on where it stands: what it supports today, what is missing, and what the vendor has said about plans.

No bullets here, no bold status words, and no stock sentences repeated from other pages. Do not add "checked on" dates after statements; the page shows when it was last edited. A reader should be able to stop after these two paragraphs.

### Pages with no post-quantum support

When a product has no post-quantum option at all, keep the page short: the introduction, a Mitigation section and References, and nothing else.

Mitigation says in a sentence or two what a user can do today: a setting, a stronger classical option, a different tool. Quote the vendor or project where it has published guidance, with the exact command. Where it has not, a plain practical suggestion is fine; do not claim that anything is safe.

### Cryptographic operations

One subsection per operation the product performs, named for what the user sees: "Visitor connections", "SSH host keys", "Signed tokens". In each, say:

- what the product's role is (server, client, signer, verifier, issuer);
- which protocol is used, linked to its page;
- which algorithms are used today, each linked to its page;
- whether the operation establishes keys, authenticates a party, or signs something that is stored.

Include operations that are still classical, and operations that are not affected because they use symmetric cryptography. Saying "webhook signatures use HMAC-SHA256 and are not affected" saves the reader a search.

### Versions

A table of which version or date brought each change, with a package URL where the software has one.

| Change | Version or date | Package URL |
|---|---|---|
| Hybrid key exchange on by default | [10.0](https://www.openssh.com/txt/release-10.0) | `pkg:generic/openssh@10.0` |

For hosted services, give the date and say which deployments it applies to.

### Configuration

Two subsections where they apply:

- **Enabling PQC**: the exact setting, flag or command, in a code block.
- **Disabling classical algorithms**: whether it is possible, who can do it (the vendor, an administrator, the end user), the exact setting, and what happens to peers that cannot comply.

### Vendor commitments

What the vendor has said it will do and has not yet shipped. Quote the commitment, give the date it was made and the date it targets. Keep superseded commitments and mark them as superseded.

### Open work

Open issues, draft pull requests, design proposals and declined requests. Give the current status.

### Distributions

For software that reaches users through packages or container images: which distributions carry which version, and what cryptographic library each is built against, where that changes the answer.

### Proofs

Generated blocks only. See [Proofs](/contributing/proofs/). Do not paste command output by hand into this section.

### Sources

Link the source where you mention it, on the words that name it:

```
Hybrid key exchange has been the default since [10.0](https://www.openssh.com/txt/release-10.0).
Certbot has an open request for ML-DSA keys, [#10706](https://github.com/certbot/certbot/issues/10706).
```

- An issue or pull request is always a direct link on its number.
- A version links to its release notes; a quotation links from the words that say who said it.
- One link per fact is enough. Do not stack several sources on a sentence.
- In a table, link the cell text or use a short Source cell such as `[release notes](...)`.

Use a footnote (`[^1]`, defined under a `## References` heading at the end) only in the rare case a link cannot do the job: a source with no URL, or a note about the source that would interrupt the sentence. Most pages have none.

## Length

Pages are reference material, not articles. Keep them short.

- The introduction is two short paragraphs and is the only part shown open. Every section below it is collapsed until the reader opens it.
- Do not repeat in a section what the introduction already says. A section adds detail: the exact identifiers, the table, the setting.
- Prefer a table or a list to a paragraph. One fact per row or bullet.
- No introductions, no background on what an algorithm or protocol is (link to its page), no closing remarks.
- If a section would only say "nothing published", say it in one line.

## Callouts

Use a callout for the one line a reader must not miss. There are four kinds:

```
{: .target }
> 2027 Q1: Cloudflare says it will be ready to issue Merkle Tree Certificates.

{: .progress }
> A beta of the next-generation key with ML-DSA opened on 2026-11-03; no release date is published.

{: .blocked }
> No post-quantum host key type can be offered until the server supports one.

{: .guidance }
> To require a hybrid key exchange, set `KexAlgorithms mlkem768x25519-sha256`.
```

- `target`: a commitment or deadline from the vendor or a named body that has a date in the future. If there is no date, it is not a target.
- `progress`: work that has started or been announced with no date for when it lands: a beta, a preview, a plan tied to a version with no release date.
- `blocked`: something that cannot be done yet, and what it is waiting on.
- `guidance`: the single setting or action that answers "how do I turn this on" or "how do I turn the old one off".

A callout is one sentence, with a link to its source. Use at most three on a page, and put them where they apply: usually one under the introduction and the others inside the section they belong to. A callout reports what a source says or what a setting does; it is not a place for advice or opinion.

## Vocabulary

Use these words with these meanings, and no others, for the state of a capability.

| Word | Meaning |
|---|---|
| classical | Only pre-quantum algorithms are used, as of the date given. |
| requested | Someone has asked for PQC support; nothing is committed. |
| in progress | Work exists but has not shipped in a release. |
| declined | The maintainer or vendor has said no. |
| planned | The vendor has publicly committed to it. |
| available | Supported, but needs configuration. |
| default | Used without any configuration, when the other side supports it. |
| can be disabled | The algorithm can be switched off by configuration. |
| removed | The algorithm is no longer accepted. |

Table cells are coloured by the word they start with, so put the state first in the cell.

| Colour | Cell starts with |
|---|---|
| Green | yes, available, default, hybrid, pure, supported, can be disabled, removed |
| Orange | in progress, planned, draft, preview, experimental, beta |
| Red | no, none, classical, requested, declined, not supported |
| Grey | unknown, not stated, not documented, not listed, not checked, nothing published |

When a cell does not start with one of these words, set the colour by hand: start the cell with `{green}`, `{orange}`, `{red}` or `{grey}`. Start it with `{plain}` to remove a colour that was applied automatically. The marker is not shown.

Other rules for wording:

- Name the exact algorithm: `X25519MLKEM768`, not "Kyber" or "a PQC cipher". Link it on first mention.
- Say **hybrid** when a post-quantum algorithm is combined with a classical one, and **pure** when it is not.
- Say which job the algorithm does: key agreement, authentication or signature. "Supports PQC" on its own is not enough.
- Do not write "quantum-safe", "quantum-proof" or "quantum-resistant" except inside a quotation.
- Do not write "secure", "insecure", "broken" or "weak" in your own voice. Report who said it.
- Write dates as `2026-12-05`. For a quarter, write `2027 Q1`. The site shows a full date as relative time ("3 days ago") with the date itself on hover, so always write the full date.
- Write versions as the project writes them: `10.6p1`, `3.5`, `1.24`.
- Put settings, commands, algorithm identifiers and file paths in code formatting.
- Write command-line options in their long form, `curl --version` and not `curl -V`. Use the short form only when the tool has no long one, as with `ssh -Q kex`.

## Tone

Write plainly, in the present tense, for a reader who administers systems and has ten minutes. State the fact and cite it. Avoid marketing language, including the vendor's own.

If you do not know, say so: "GitHub has not published which TLS groups its web endpoints accept." A dated statement that nothing is published is useful. A guess is not.

## Markdown

Pages are Markdown. Raw HTML is not rendered. Use tables only for facts that have the same attributes on every row; use prose or lists for everything else.
