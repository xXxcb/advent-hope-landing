// Sends French browsers from / to /fr, unless they picked English (ah_locale cookie).
//
// Done with an inline script rather than @nuxtjs/i18n's detectBrowserLanguage: on the prerendered
// page, i18n switches locale during hydration and the links keep their English hrefs.

export const LANGUAGE_COOKIE = 'ah_locale'

/**
 * Cookie first, then the first browser language we support. Self-contained because
 * languageRedirectScript() inlines it.
 * @param {string} cookie document.cookie
 * @param {readonly string[]} languages navigator.languages
 * @param {string} cookieKey
 * @returns {'en' | 'fr' | null}
 */
export function chooseLanguage(cookie, languages, cookieKey) {
  const chosen = new RegExp('(?:^|;\\s*)' + cookieKey + '=(en|fr)(?:;|$)').exec(cookie || '')
  if (chosen) return chosen[1]
  for (const language of languages || []) {
    const code = String(language).slice(0, 2).toLowerCase()
    if (code === 'en' || code === 'fr') return code
  }
  return null
}

/**
 * @param {'en' | 'fr'} code
 */
export function rememberLanguage(code) {
  document.cookie = `${LANGUAGE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`
}

/**
 * Inline <head> script for the English home page.
 * @returns {string}
 */
export function languageRedirectScript() {
  return `(function () {
  var language = (${chooseLanguage})(document.cookie, navigator.languages || [navigator.language], ${JSON.stringify(LANGUAGE_COOKIE)});
  if (language === 'fr') location.replace('/fr' + location.search + location.hash);
})()`
}
