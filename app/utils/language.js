// Which language to show someone who opens the home page at /.
//
// English is at /, French at /fr. A visitor whose phone or browser prefers French is sent to /fr once
// they open /, unless they chose English with the language link. That choice is kept in a cookie.
//
// This is done by a small script at the top of the English home page, before the app's JavaScript
// starts, not by @nuxtjs/i18n's browser language detection: on a built page, that switches the
// language while Vue takes over the English page, which leaves the links pointing to English pages.

export const LANGUAGE_COOKIE = 'ah_locale'

/**
 * The language to show: the one chosen with the language link, else the first of the browser's
 * languages the site has, else null (English).
 * It stands alone (no outside names), because languageRedirectScript() copies its source.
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
 * Keeps the language someone picked with the language link, for a year.
 * @param {'en' | 'fr'} code
 */
export function rememberLanguage(code) {
  document.cookie = `${LANGUAGE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`
}

/**
 * The inline script at the top of the English home page: sends a French visitor to /fr.
 * @returns {string}
 */
export function languageRedirectScript() {
  return `(function () {
  var language = (${chooseLanguage})(document.cookie, navigator.languages || [navigator.language], ${JSON.stringify(LANGUAGE_COOKIE)});
  if (language === 'fr') location.replace('/fr' + location.search + location.hash);
})()`
}
