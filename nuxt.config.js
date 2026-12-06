import { createHash } from 'node:crypto'

/**
 * The Content-Security-Policy of a built page, added as a <meta> tag by `nuxt generate`, as in the
 * admin: Nuxt writes small inline scripts into each page that change with every build, so their
 * hashes are worked out here and no other inline script can run. vercel.json sends the headers a
 * <meta> can't. The site calls no API: the QR scan is counted by the API before people get here.
 * @param {string} html
 */
function contentSecurityPolicy(html) {
  const hashes = [...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)]
    // JSON and JSON-LD (the Schema.org data) are data that never runs, so they need no hash.
    .filter(([, attributes]) => !/type="application\/(ld\+)?json"/.test(attributes))
    .map(([, , code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`)
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    // Vite puts the smallest font files into the CSS as data: links.
    "font-src 'self' data:",
    "img-src 'self' data:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ')
}

const SITE_URL = process.env.NUXT_PUBLIC_SITE_URL || 'https://getadventhope.app'

if (!process.env.NUXT_PUBLIC_APP_STORE_URL) {
  console.warn('NUXT_PUBLIC_APP_STORE_URL is not set: the App Store buttons use a placeholder link.')
}

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',

  // A static site: `nuxt generate` renders every page to HTML, so it works on any static host.
  ssr: true,

  modules: [
    '@nuxtjs/i18n',
    // Nuxt SEO: robots.txt and the robots meta tag, sitemap.xml, the default head tags (canonical,
    // Open Graph, title template), Schema.org data, share images, and a check of internal links.
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    'nuxt-seo-utils',
    'nuxt-schema-org',
    'nuxt-og-image',
    'nuxt-link-checker',
  ],

  // What the SEO modules build on: the address, the name, and the " · " in "Privacy policy · Advent Hope".
  // The description of each language is nuxtSiteConfig in i18n/locales.
  site: {
    url: SITE_URL,
    name: 'Advent Hope',
    defaultLocale: 'en',
    separator: '·',
  },

  // The download page only opens a store, so search engines leave it out (a noindex tag, and it isn't
  // in the sitemap). It stays crawlable, so they can see the tag.
  routeRules: {
    '/download': { robots: false },
    '/fr/download': { robots: false },
  },

  sitemap: {
    // One sitemap.xml for both languages, each page with its other-language address (hreflang),
    // instead of one per language behind a redirect, which a static host can't serve.
    sitemaps: false,
    // Plain XML, without the page that styles it for people.
    xsl: false,
    // Built with the pages: no server code.
    zeroRuntime: true,
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'Advent Hope',
      url: SITE_URL,
      logo: '/apple-touch-icon.png',
      email: 'hello@getadventhope.app',
      parentOrganization: { '@type': 'Organization', 'name': 'North Bay Adventist Church' },
    },
  },

  ogImage: {
    // The usual share image size (1.91:1); the module's default is 1200 by 600.
    defaults: { width: 1200, height: 630 },
    // Every page is built ahead of time, so the images are files and no server is needed.
    zeroRuntime: true,
  },


  // The fonts are served from here, not Google, like the admin: Inter for text, Plus Jakarta Sans
  // for headings, Cormorant Garamond Italic for scripture.
  css: [
    '@fontsource/inter/400.css',
    '@fontsource/inter/500.css',
    '@fontsource/inter/600.css',
    '@fontsource/plus-jakarta-sans/600.css',
    '@fontsource/plus-jakarta-sans/700.css',
    '@fontsource/cormorant-garamond/500-italic.css',
    '~/assets/css/main.css',
  ],

  runtimeConfig: {
    public: {
      // Only public values here: this config is shipped to the browser. Each can be set with its
      // NUXT_PUBLIC_… variable when running `nuxt generate`.
      // NUXT_PUBLIC_APP_STORE_URL: the app's App Store page, once it is listed.
      appStoreUrl: 'https://apps.apple.com/app/id0000000000',
      // NUXT_PUBLIC_PLAY_STORE_URL: the Android app id is org.adventhope.advent_hope.
      playStoreUrl: 'https://play.google.com/store/apps/details?id=org.adventhope.advent_hope',
      // NUXT_PUBLIC_CONTACT_EMAIL: where the privacy, terms and delete-account pages send people.
      contactEmail: 'hello@getadventhope.app',
    },
  },

  app: {
    head: {
      meta: [
        { name: 'theme-color', content: '#1F4E5A' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/brand/dove-navy.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },

  nitro: {
    prerender: {
      routes: ['/', '/download', '/privacy', '/terms', '/delete-account'].flatMap((path) => [path, `/fr${path === '/' ? '' : path}`]),
      // A page that fails here stops the build, instead of a deploy with pages missing.
      failOnError: true,
    },
    hooks: {
      'prerender:generate'(route) {
        if (!route.fileName?.endsWith('.html') || !route.contents) return
        try {
          const charset = '<meta charset="utf-8">'
          if (!route.contents.includes(charset)) throw new Error(`No ${charset} to put the CSP after in ${route.fileName}`)
          const meta = `<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy(route.contents)}">`
          route.contents = route.contents.replace(charset, charset + meta)
        } catch (error) {
          // Thrown errors are only logged; a route's error counts (failOnError).
          route.error = error
        }
      },
    },
  },

  i18n: {
    baseUrl: SITE_URL,
    locales: [
      { code: 'en', language: 'en-CA', name: 'English', file: 'en.json' },
      { code: 'fr', language: 'fr-CA', name: 'Français', file: 'fr.json' },
    ],
    defaultLocale: 'en',
    // English at /, French at /fr. A French phone opening / is sent to /fr by a script at the top of
    // the home page (app/utils/language.js), not by the module's own detection, which switches the
    // language too late on a built page.
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
  },
})
