// Which store to send a visitor to, and the QR card's campaign code.
//
// A QR card links to the API's short link (/q/<code>), which counts the scan for the admin and
// redirects here, to /download?c=<code>. The download page only has to open the right store.
//
// Each function stands alone (no outside names), because storeRedirectScript() copies their source
// into the download page as an inline script.

/**
 * The visitor's phone: 'ios', 'android' or 'other' (a computer, or a phone we don't know).
 * @param {{ userAgent?: string, platform?: string, maxTouchPoints?: number }} browser
 * @returns {'ios' | 'android' | 'other'}
 */
export function detectPlatform({ userAgent = '', platform = '', maxTouchPoints = 0 } = {}) {
  if (/android/i.test(userAgent)) return 'android'
  if (/iphone|ipad|ipod/i.test(userAgent)) return 'ios'
  // iPadOS 13 and later says it is a Mac; only the iPad has a touch screen.
  if (platform === 'MacIntel' && maxTouchPoints > 1) return 'ios'
  return 'other'
}

/**
 * The campaign code from the ?c= query, or null when there is none or it isn't one of ours
 * (the pattern is the API's, in controllers/QrLink.js).
 * @param {unknown} value
 * @returns {string | null}
 */
export function campaignCode(value) {
  const code = Array.isArray(value) ? value[0] : value
  return typeof code === 'string' && /^[a-z0-9]{4,16}$/.test(code) ? code : null
}

/**
 * The Google Play link. With a campaign code it carries a referrer, which the app can read once
 * installed (Google Play Install Referrer) and send as `campaign` to POST /auth/anonymous.
 * The App Store has no such thing, so its link never changes.
 * @param {string} base the app's Play Store page
 * @param {string | null} code
 * @returns {string}
 */
export function playStoreLink(base, code) {
  if (!code) return base
  const url = new URL(base)
  url.searchParams.set('referrer', `utm_source=qr_card&utm_medium=card&utm_campaign=${code}`)
  return url.toString()
}

/**
 * Where to send a phone straight away, or null to let the visitor choose.
 * @param {'ios' | 'android' | 'other'} platform
 * @param {{ appStore: string, playStore: string }} links
 * @returns {string | null}
 */
export function storeFor(platform, links) {
  if (platform === 'ios') return links.appStore
  if (platform === 'android') return links.playStore
  return null
}

/**
 * The inline script at the top of the download page. It runs as soon as the page arrives, before
 * the app's JavaScript, so a phone goes to its store without waiting for it. That is also the only
 * time the query is certain to be there: while a built page starts up, Nuxt puts the address it was
 * built for (/download, no query) in the address bar.
 * It leaves what it found in window.adventHopeDownload for the page to show.
 * @param {{ appStore: string, playStore: string }} links the store links, without a code
 * @returns {string}
 */
export function storeRedirectScript(links) {
  // JSON is valid JavaScript; < is escaped so nothing in it can close the <script>.
  const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c')
  return `(function () {
  var code = (${campaignCode})(new URLSearchParams(location.search).get('c'));
  var platform = (${detectPlatform})({ userAgent: navigator.userAgent, platform: navigator.platform, maxTouchPoints: navigator.maxTouchPoints });
  var links = { appStore: ${json(links.appStore)}, playStore: (${playStoreLink})(${json(links.playStore)}, code) };
  var store = (${storeFor})(platform, links);
  window.adventHopeDownload = { code: code, platform: platform, links: links };
  if (store) location.replace(store);
})()`
}
