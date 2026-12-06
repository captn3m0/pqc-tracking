# PQC Directory

A wiki of where post-quantum cryptography is supported: by product, by
version, with first-party references and generated proofs.

## Layout

- `content/` holds every page as Markdown. The path is the URL.
- `_plugins/pqc.rb` routes pages, builds the navigation and embeds proofs.
- `_includes/` and `_sass/custom/` add the editor to the Just the Docs theme.
- `assets/editor.js` is the two-pane editor.
- `netlify/functions/propose.mjs` turns an edit into a pull request.
- `lib/content.mjs` holds the content rules used by the build and the function.

Proofs are generated in [pqc-data](https://github.com/captn3m0/pqc-data)
and downloaded at build time.

## Running locally

```
bundle install
npm run build     # check content, fetch proofs, build with Jekyll
npm run serve
npm test
```

## How an edit becomes a pull request

1. The editor posts the page to `/api/propose`.
2. The function checks the path, the front matter and the captcha.
3. It sends the added lines to Akismet.
4. It signs in as the GitHub App, creates a branch and opens a pull request.
5. Netlify builds a deploy preview for review.

The function only writes `.md` files under `content/`, and only front
matter keys listed in `lib/content.mjs`. Pages are rendered with Liquid
switched off.

## Environment variables

| Name | Purpose |
|---|---|
| `GITHUB_APP_CLIENT_ID` | Client ID of the GitHub App. |
| `GITHUB_APP_PRIVATE_KEY` | The app's private key, PEM or base64 of the PEM. |
| `TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key, used at build time. |
| `TURNSTILE_SECRET` | Turnstile secret, used by the function. |
| `AKISMET_KEY` | Akismet API key. Without it edits are labelled `spam-unchecked`. |

Editing stays switched off until the Turnstile keys and the app key are set.

## Licence

Page text is CC BY-SA 4.0.

## Credits

- [isitpostquantum](https://github.com/hannob/isitpostquantum) by Hanno Böck, whose list of products was a starting point for the pages here.
- The logo is set in [Jost](https://github.com/indestructible-type/Jost), under the SIL Open Font License.
- The site icon is the check mark from [OpenMoji](https://openmoji.org/), under CC BY-SA 4.0.
- Page and news icons are from [Simple Icons](https://simpleicons.org/), under CC0. The ones in `_icons/` come from its older releases.
- <a href="https://www.flaticon.com/free-icons/bot" title="bot icons">Bot icons created by deemakdaksina - Flaticon</a>, used for the editing bot's avatar.
