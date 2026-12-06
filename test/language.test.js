import { runInNewContext } from 'node:vm'
import { describe, expect, it } from 'vitest'
import { chooseLanguage, LANGUAGE_COOKIE, languageRedirectScript } from '../app/utils/language.js'

describe('chooseLanguage', () => {
  it('keeps the language chosen with the language link', () => {
    expect(chooseLanguage('a=1; ah_locale=en', ['fr-CA'], LANGUAGE_COOKIE)).toBe('en')
    expect(chooseLanguage('ah_locale=fr', ['en-US'], LANGUAGE_COOKIE)).toBe('fr')
  })

  it('otherwise takes the first of the browser’s languages the site has', () => {
    expect(chooseLanguage('', ['de-DE', 'fr-CA', 'en'], LANGUAGE_COOKIE)).toBe('fr')
    expect(chooseLanguage('', ['en-CA', 'fr'], LANGUAGE_COOKIE)).toBe('en')
    expect(chooseLanguage('', ['es'], LANGUAGE_COOKIE)).toBeNull()
  })

  it('ignores a cookie that only looks like it', () => {
    expect(chooseLanguage('xah_locale=fr', ['en'], LANGUAGE_COOKIE)).toBe('en')
    expect(chooseLanguage('ah_locale=de', ['en'], LANGUAGE_COOKIE)).toBe('en')
  })
})

describe('languageRedirectScript', () => {
  // Runs the script on its own, as the browser does on the English home page.
  function visit({ cookie = '', languages, search = '', hash = '' }) {
    let opened = null
    const location = { search, hash, replace(url) { opened = url } }
    runInNewContext(languageRedirectScript(), { document: { cookie }, navigator: { languages }, location })
    return opened
  }

  it('sends a French browser to /fr, keeping the query', () => {
    expect(visit({ languages: ['fr-CA'], search: '?a=1', hash: '#prayer' })).toBe('/fr?a=1#prayer')
  })

  it('leaves English, other languages and the English choice on /', () => {
    expect(visit({ languages: ['en-CA', 'fr'] })).toBeNull()
    expect(visit({ languages: ['es'] })).toBeNull()
    expect(visit({ cookie: 'ah_locale=en', languages: ['fr-CA'] })).toBeNull()
  })
})
