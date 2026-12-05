---
title: Editorial guidelines
description: What may be claimed on a page, and what counts as a source.
---

These guidelines decide what goes on a page. Layout and wording are in the [style guide](/contributing/style-guide/).

## Every claim needs a source

A statement about what a product does must be backed by a reference that a reader can open and check. Edits that add claims without sources are declined.

Acceptable sources, in order of preference:

1. **First-party documentation**: the vendor's or project's own documentation, release notes, changelog or security advisories.
2. **Source code**: a link to the line in the project's repository, pinned to a commit. A link to a branch changes under the reader and is not acceptable.
3. **First-party announcements**: the vendor's blog, a maintainer's post on the project's mailing list or issue tracker.
4. **Standards**: an RFC, a FIPS publication, or a named revision of an Internet-Draft.
5. **Proofs**: the generated blocks described in [Proofs](/contributing/proofs/). They show what happened on the wire on a given date and nothing more.

Not acceptable as the only source for a claim about a product:

- news articles, analyst reports and third-party blog posts;
- social media posts, unless posted by the vendor or a maintainer in that capacity;
- your own testing that is not captured as a proof recipe others can re-run;
- vendor marketing pages that say "quantum-safe" without naming an algorithm.

A third-party source may be cited alongside a first-party one when it explains something well.

## Citing

- Link the source inline, on the words that name it, as shown in the [style guide](/contributing/style-guide/#sources). Footnotes are for rare exceptions.
- Link an issue or pull request directly on its number.
- Link to the most specific page: the changelog entry, not the changelog index.
- For a page that is likely to disappear, add an archived copy.
- Quote the sentence that supports the claim when the source is long or the wording matters.
- If two first-party sources disagree, cite both, give their dates, and say that they disagree. The newer one is usually current, but say which you relied on.

## Negative results are wanted

"Still classical" is information. So are an open feature request, a draft pull request, and a maintainer saying no. Record them plainly:

> GitHub Apps must sign their tokens with RS256; [no other algorithm is documented](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-json-web-token-jwt-for-a-github-app).

A page that says "nothing published" with a link to the current documentation is better than no page.

When a negative result becomes out of date, update it; do not delete the history of how it changed if a reader would want it.

## Commitments

Record what a vendor has publicly committed to, with:

- the quotation, or a close paraphrase with the quotation in the reference;
- the date the commitment was made;
- the date it targets, if any.

When a target passes or is replaced, keep the old entry and mark it as met, missed or superseded. Do not turn a vague statement such as "we are monitoring developments" into a plan. Report it as it was said.

## No verdicts

The site does not say whether a product is safe, whether an algorithm is broken, or what the reader should do. It reports what is supported, what is configured by default, and what named bodies require.

- Do not rank or score products.
- Do not describe an algorithm's strength in your own voice. Link to its page and to the issuing body's own document.
- Unpublished or rumoured cryptanalysis does not belong on product pages. The [News](/news/) list may link a named body's statement.

## Proofs and prose

A proof shows what one command observed from one place on one date. It can confirm that an endpoint negotiated a hybrid key agreement. It cannot show that an option exists, what the default is on a different plan or region, or what a vendor intends.

When a proof and the documentation disagree, report both and say so. Do not rewrite the prose to match a single observation.

## Scope

A page covers the public-key cryptography a product uses where a user, customer or peer depends on it: connections it accepts and makes, things it signs and verifies, keys it issues.

In scope when they affect the answer:

- classical algorithms being restricted or removed;
- differences between editions, regions, plans and compliance modes such as FIPS;
- what the product inherits from a library, and from which version.

Out of scope: symmetric encryption and hashing choices, except to note that an operation is symmetric and therefore not covered; general security advice; product comparisons.

## Conflicts of interest

People who work for a vendor are welcome to edit pages about its products, and often know them best. Say so in the edit summary. The same sourcing rules apply: an internal fact that is not published anywhere cannot be cited, so publish it first.

## Review

Every edit is reviewed before it is published. Reviewers check that:

- each new claim has an acceptable source and the source says what the page says;
- the wording follows the vocabulary in the style guide;
- nothing in the edit is a verdict, a rumour or promotion.

A reviewer may shorten, reword or split an edit. Edits that are mostly links to an unrelated site are treated as spam.

## Keeping pages current

Each page shows the date it was last edited, taken from the repository history. Do not add "checked" dates to sentences: the page's last-edited date and the access date in each reference already say when it was true.
