---
title: Contributing
description: How to edit pages, add new ones and add proofs.
---

Anyone can propose a change. You do not need an account.

## Editing a page

1. Open the page and choose **Edit this page** (in the top).
2. Change the Markdown on the left. The preview on the right updates as you type. On a phone, switch between the Write and Preview tabs.
3. Add a one-line summary that names the source for your change.
4. Complete the check and choose **Propose change**.

Your edit becomes a pull request on GitHub. A maintainer reviews it, and it appears on the site once merged. You get a link to the pull request so you can follow it.

You can give a name and an email address. Both are optional and both are public. If you give an email address it becomes the author of the commit, and GitHub links the commit to your account if that address belongs to one. If you'd like to link it to your GitHub account without revealing your email, you can use `your_github_username@users.noreply.github.com`.

Your draft is kept in your browser until you send it, so closing the editor does not lose your work.

If you prefer, edit the files directly: pages are Markdown files under `content/` in the [pqc.directory repository](https://github.com/captn3m0/pqc.directory).

## Adding a page

Use [Start a new page](/contributing/new-page/). It opens the editor with the standard sections.

## What makes a good edit

1. Adding more notable software/protocol/services where people care about the PQC transition.
2. Correcting and updating details on specific pages, backed by references.
3. Making things more readable and skimmable.

## Proofs

We have some automation to automatically track PQC-readiness of web-servers, web clients, and ssh-servers. To contribute more such endpoints that should be automatically checked, see the <https://github.com/captn3m0/pqc-data> repository.

## Spam and review

There is a spam check (via Akismet) and a captcha check (via CloudFlare turnstile) for the web-based PRs. Your IP address is sent to Akismet as part of this flow.

## Licence

Text on this site is licensed under [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/). By submitting an edit you agree to release it under that licence. The name and email address you give, if any, are recorded publicly in the pull request and the commit.

The site icon is the check mark from [OpenMoji](https://openmoji.org/), licensed under CC BY-SA 4.0. The logo is set in [Jost](https://github.com/indestructible-type/Jost), licensed under the SIL Open Font License. Page icons are from [Simple Icons](https://simpleicons.org/).
