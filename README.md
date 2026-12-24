# advent-hope-landing

The website for Advent Hope, each page in English and French (under `/fr`):

- `/`: the page about the app. A browser that prefers French is sent to `/fr`, unless the visitor
  chose English with the language link (`app/utils/language.js`).
- `/download`: where the QR cards lead.
- `/support`: a contact form, and the "Support URL" for the App Store. Messages go to the API
  (`POST /api/v1/support` in advent-hope-api), which emails them to its `SUPPORT_EMAIL`. The address
  is never in the page. Bots are kept out by a hidden field, a proof of work the page solves in the
  background (`app/utils/support.js`) and the API's limits; see the API's README, "Support form".
- `/privacy`, `/terms`: the app links to both from its sign-in screen, and the stores ask for them.
- `/delete-account`: Google Play asks for a page that explains how to delete an account without the app.

It is a static site, built with Nuxt 4, Vue 3 and plain JavaScript. `npm run build` writes every
page to `.output/public`, which any static host can serve. Only the support form calls the API.

## Working on it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # the store, language and support form helpers (Vitest)
npm run build      # the site, in .output/public
npm run preview    # serves .output/public
```

The text of both languages is in `i18n/locales/en.json` and `fr.json`, except the privacy, terms
and delete-account text, which is in `app/components/legal` (one file per page and language). When
you change it, change both languages and the `updated` date in the page. The pages are in
`app/pages`, and the colours and fonts are in `app/assets/css/main.css`.

## Settings

Set these when running `npm run build`. They end up in the pages, so put nothing secret here.

| Variable | What it is | Until it is set |
| --- | --- | --- |
| `NUXT_PUBLIC_LAUNCHED` | `true` once the app is in both stores. Until then the store buttons say "Coming soon", the menu has no "Get the app" link, and `/download` doesn't send phones to the stores. | Not launched |
| `NUXT_PUBLIC_APP_STORE_URL` | The app's App Store page, e.g. `https://apps.apple.com/app/id1234567890` | A placeholder link. The build stops without it once `NUXT_PUBLIC_LAUNCHED` is `true`. |
| `NUXT_PUBLIC_PLAY_STORE_URL` | The app's Google Play page | `https://play.google.com/store/apps/details?id=org.adventhope.advent_hope` |
| `NUXT_PUBLIC_CONTACT_EMAIL` | The address the privacy, terms and delete-account pages give | `hello@getadventhope.app` |
| `NUXT_PUBLIC_SITE_URL` | Where the site is: the canonical links, `sitemap.xml`, `robots.txt` and share images use it | `https://getadventhope.app` |
| `NUXT_PUBLIC_API_URL` | The API, for the support form. Its `CORS_ORIGINS` must list this site's address. For local work, `http://localhost:8000` | `https://api.getadventhope.app` |
| `NUXT_SITE_INDEXABLE` | `false` keeps the whole build out of search engines. Set it for Vercel's Preview environment. | Indexable |

## Search engines and sharing

The [Nuxt SEO](https://nuxtseo.com) modules write these when the site is built (see `nuxt.config.js`):

- `robots.txt` (`@nuxtjs/robots`): everything may be crawled, and it names the sitemap. The download
  pages get `noindex` instead (`routeRules`), so they stay out of results.
- `sitemap.xml` (`@nuxtjs/sitemap`): one file with every page, each with its other language (hreflang).
- Head tags (`nuxt-seo-utils`, with `@nuxtjs/i18n`): the title template (“Privacy policy · Advent
  Hope”), canonical links, Open Graph and Twitter tags, and `og:locale`.
- Schema.org data (`nuxt-schema-org`): the WebSite, each WebPage, and Advent Hope as an Organization
  run by North Bay Adventist Church (`schemaOrg.identity`).
- Share images (`nuxt-og-image`): a 1200 × 630 PNG per page and language, drawn by
  `app/components/OgImage/Dawn.takumi.vue`. Each page picks its text with `defineOgImage()`.
- `nuxt-link-checker` reports broken links between pages during the build.

Once the site is online, add `https://getadventhope.app/sitemap.xml` in Google Search Console and
Bing Webmaster Tools.

## Shared devotions

The app's share button sends a short link on this site, `/d/<code>`. `vercel.json` passes `/d/` on to
the API, which answers with that devotion's own title and picture for the chat app's preview, and
sends people on to `/download` (or `/fr/download`). `npm run dev` and `npm run preview` don't read
`vercel.json`, so try these links against the API. The API has to be live with `/d/` first.

## The QR cards

1. A card's QR code is the API's short link, `/q/<code>`. The API counts the scan for the admin and
   sends the visitor to its `APP_DOWNLOAD_URL` with `?c=<code>`.
   **Set the API's `APP_DOWNLOAD_URL` to this site's `/download`**, e.g.
   `https://getadventhope.app/download`.
2. The download page opens the store. A small script at the top of the page does this before the
   rest of the page loads (`storeRedirectScript` in `app/utils/stores.js`):
   - An iPhone or iPad goes to the App Store.
   - An Android phone goes to Google Play. The card's code is added to the link as the install
     referrer: `utm_source=qr_card&utm_medium=card&utm_campaign=<code>`.
   - A computer stays on the page, which shows both stores.
3. The admin counts an install when the app sends the code as `campaign` to
   `POST /auth/anonymous`. For that, the Android app has to read the code with Google Play's
   Install Referrer API. The App Store has no way to pass the code on, so installs from iPhones
   can't be matched to a card.

`/download` is left out of search engines (`noindex` and `public/robots.txt`).

## Putting it online

On Vercel, `vercel.json` sets the security headers and serves `/download` without the `.html`.
Each page also carries its own Content-Security-Policy, added by `nuxt.config.js` when the site is
built. It lists the hash of every script written into the page, so no other script can run.

On another host, serve `.output/public` with the same headers as in `vercel.json`.
