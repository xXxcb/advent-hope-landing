import { createHash } from 'node:crypto'

/**
 * CSP <meta> for a prerendered page. Nuxt's inline scripts change every build, so they're hashed
 * here. vercel.json sends the headers a meta tag can't.
 * @param {string} html
 */
function contentSecurityPolicy(html) {
  const hashes = [...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)]
    // JSON / JSON-LD blocks don't execute, no hash needed
    .filter(([, attributes]) => !/type="application\/(ld\+)?json"/.test(attributes))
    .map(([, , code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`)
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    // Vite inlines small font files as data: URIs
    "font-src 'self' data:",
    "img-src 'self' data:",
    // The support form posts to the API
    `connect-src 'self' ${new URL(API_URL).origin}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ')
}

const SITE_URL = process.env.NUXT_PUBLIC_SITE_URL || 'https://getadventhope.app'
// The API (advent-hope-api). Its CORS_ORIGINS must include this site's address.
const API_URL = (process.env.NUXT_PUBLIC_API_URL || 'https://api.getadventhope.app').replace(/\/+$/, '')

// Until launch, the store buttons say "Coming soon" and /download doesn't send phones to the stores.
// Build with NUXT_PUBLIC_LAUNCHED=true once the app is live in both stores.
const LAUNCHED = process.env.NUXT_PUBLIC_LAUNCHED === 'true'

if (LAUNCHED && !process.env.NUXT_PUBLIC_APP_STORE_URL) {
  throw new Error('NUXT_PUBLIC_LAUNCHED is true but NUXT_PUBLIC_APP_STORE_URL is not set: the App Store buttons would use a placeholder link.')
}

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',

  // Static site via `nuxt generate`
  ssr: true,

  modules: [
    '@nuxtjs/i18n',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    'nuxt-seo-utils',
    'nuxt-schema-org',
    'nuxt-og-image',
    'nuxt-link-checker',
  ],

  // Used by the SEO modules. Per-locale descriptions: nuxtSiteConfig in the locale files.
  site: {
    url: SITE_URL,
    name: 'Advent Hope',
    defaultLocale: 'en',
    separator: '·',
  },

  // noindex rather than Disallow, so crawlers can actually see the noindex
  routeRules: {
    '/download': { robots: false },
    '/fr/download': { robots: false },
  },

  sitemap: {
    // One sitemap.xml with hreflang alternates. Per-locale sitemaps put /sitemap.xml behind a
    // redirect, which doesn't work on a static host.
    sitemaps: false,
    xsl: false,
    zeroRuntime: true,
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'Advent Hope',
      url: SITE_URL,
      logo: '/icon-512.png',
      email: 'hello@getadventhope.app',
      parentOrganization: { '@type': 'Organization', 'name': 'North Bay Adventist Church' },
    },
  },

  ogImage: {
    defaults: { width: 1200, height: 630 }, // module default is 1200×600
    zeroRuntime: true,
  },


  // Self-hosted: Inter (body), Plus Jakarta Sans (headings), Cormorant Garamond italic (scripture)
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
      // Public: shipped to the browser. Override with NUXT_PUBLIC_* at build time.
      launched: LAUNCHED,
      // Placeholder until the app is listed (NUXT_PUBLIC_APP_STORE_URL); required to launch
      appStoreUrl: 'https://apps.apple.com/app/id0000000000',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=org.adventhope.advent_hope',
      contactEmail: 'hello@getadventhope.app',
      apiUrl: API_URL,
    },
  },

  app: {
    head: {
      meta: [
        { name: 'theme-color', content: '#1F4E5A' },
      ],
      link: [
        // Made from the mobile app's launcher icon (assets/launcher/icon.png)
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },

  nitro: {
    prerender: {
      routes: ['/', '/download', '/support', '/privacy', '/terms', '/delete-account'].flatMap((path) => [path, `/fr${path === '/' ? '' : path}`]),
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
          // Nitro only logs thrown errors here; route.error fails the route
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
    // Browser language redirect is handled by utils/language.js instead
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
  },
})
