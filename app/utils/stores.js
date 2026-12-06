// Store links and QR campaign codes for /download.
//
// These functions can't reference anything outside themselves: storeRedirectScript() inlines their
// source into the page.

/**
 * @param {{ userAgent?: string, platform?: string, maxTouchPoints?: number }} browser
 * @returns {'ios' | 'android' | 'other'}
 */
export function detectPlatform({ userAgent = '', platform = '', maxTouchPoints = 0 } = {}) {
  if (/android/i.test(userAgent)) return 'android'
  if (/iphone|ipad|ipod/i.test(userAgent)) return 'ios'
  // iPadOS 13+ reports itself as a Mac
  if (platform === 'MacIntel' && maxTouchPoints > 1) return 'ios'
  return 'other'
}

/**
 * Same format the API accepts (controllers/QrLink.js).
 * @param {unknown} value
 * @returns {string | null}
 */
export function campaignCode(value) {
  const code = Array.isArray(value) ? value[0] : value
  return typeof code === 'string' && /^[a-z0-9]{4,16}$/.test(code) ? code : null
}

/**
 * Adds the code as Play's install referrer, so the app can read it after install and send it as
 * `campaign` to POST /auth/anonymous. The App Store has no equivalent.
 * @param {string} base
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
 * Inline <head> script for /download. Redirecting here is faster than waiting for Nuxt, and it's
 * also the only reliable time to read ?c=: during hydration of the prerendered page Nuxt briefly
 * swaps the URL for /download without the query. Result goes to window.adventHopeDownload.
 * @param {{ appStore: string, playStore: string }} links
 * @param {{ redirect?: boolean }} [options] redirect: false before launch, to only read the code
 * @returns {string}
 */
export function storeRedirectScript(links, { redirect = true } = {}) {
  // escape < so a URL can't close the <script>
  const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c')
  return `(function () {
  var code = (${campaignCode})(new URLSearchParams(location.search).get('c'));
  var platform = (${detectPlatform})({ userAgent: navigator.userAgent, platform: navigator.platform, maxTouchPoints: navigator.maxTouchPoints });
  var links = { appStore: ${json(links.appStore)}, playStore: (${playStoreLink})(${json(links.playStore)}, code) };
  var store = (${storeFor})(platform, links);
  window.adventHopeDownload = { code: code, platform: platform, links: links };${redirect ? '\n  if (store) location.replace(store);' : ''}
})()`
}
