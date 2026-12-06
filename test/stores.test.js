import { runInNewContext } from 'node:vm'
import { describe, expect, it } from 'vitest'
import { campaignCode, detectPlatform, playStoreLink, storeFor, storeRedirectScript } from '../app/utils/stores.js'

const PLAY = 'https://play.google.com/store/apps/details?id=org.adventhope.advent_hope'

describe('detectPlatform', () => {
  it('knows iPhones and older iPads', () => {
    expect(detectPlatform({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15' })).toBe('ios')
    expect(detectPlatform({ userAgent: 'Mozilla/5.0 (iPad; CPU OS 12_5 like Mac OS X)' })).toBe('ios')
  })

  it('knows an iPad that says it is a Mac by its touch screen', () => {
    const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15'
    expect(detectPlatform({ userAgent: mac, platform: 'MacIntel', maxTouchPoints: 5 })).toBe('ios')
    expect(detectPlatform({ userAgent: mac, platform: 'MacIntel', maxTouchPoints: 0 })).toBe('other')
  })

  it('knows Android phones and tablets', () => {
    expect(detectPlatform({ userAgent: 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36' })).toBe('android')
  })

  it('leaves computers and unknown browsers to choose', () => {
    expect(detectPlatform({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' })).toBe('other')
    expect(detectPlatform()).toBe('other')
  })
})

describe('campaignCode', () => {
  it('takes a code shaped like the API makes them', () => {
    expect(campaignCode('nb24food')).toBe('nb24food')
    expect(campaignCode(['abcd1234', 'other'])).toBe('abcd1234')
  })

  it('drops anything else', () => {
    expect(campaignCode(undefined)).toBeNull()
    expect(campaignCode('')).toBeNull()
    expect(campaignCode('abc')).toBeNull()
    expect(campaignCode('ABCD1234')).toBeNull()
    expect(campaignCode('abcd&utm_source=x')).toBeNull()
  })
})

describe('playStoreLink', () => {
  it('passes the campaign code to Google Play as the install referrer', () => {
    const url = new URL(playStoreLink(PLAY, 'nb24food'))
    expect(url.searchParams.get('id')).toBe('org.adventhope.advent_hope')
    expect(url.searchParams.get('referrer')).toBe('utm_source=qr_card&utm_medium=card&utm_campaign=nb24food')
  })

  it('leaves the link alone without a code', () => {
    expect(playStoreLink(PLAY, null)).toBe(PLAY)
  })
})

describe('storeFor', () => {
  const links = { appStore: 'https://apps.apple.com/app/id1', playStore: PLAY }

  it('sends each phone to its own store, and computers nowhere', () => {
    expect(storeFor('ios', links)).toBe(links.appStore)
    expect(storeFor('android', links)).toBe(PLAY)
    expect(storeFor('other', links)).toBeNull()
  })
})

describe('storeRedirectScript', () => {
  const links = { appStore: 'https://apps.apple.com/app/id123', playStore: PLAY }

  // Runs the script on its own, as the browser does, with a pretend address and phone.
  function visit(search, userAgent) {
    const window = {}
    const location = { search, replace(url) { window.openedStore = url } }
    const navigator = { userAgent, platform: '', maxTouchPoints: 0 }
    runInNewContext(storeRedirectScript(links), { window, location, navigator, URL, URLSearchParams })
    return window
  }

  it('before launch, only reads the code and never opens a store', () => {
    const window = {}
    const location = { search: '?c=nb24food', replace(url) { window.openedStore = url } }
    const navigator = { userAgent: 'Mozilla/5.0 (Linux; Android 15; Pixel 9)', platform: '', maxTouchPoints: 0 }
    runInNewContext(storeRedirectScript(links, { redirect: false }), { window, location, navigator, URL, URLSearchParams })
    expect(window.openedStore).toBeUndefined()
    expect(window.adventHopeDownload).toMatchObject({ code: 'nb24food', platform: 'android' })
  })

  it('sends an Android phone to Google Play with the code', () => {
    const window = visit('?c=nb24food', 'Mozilla/5.0 (Linux; Android 15; Pixel 9)')
    expect(window.openedStore).toBe(`${PLAY}&referrer=utm_source%3Dqr_card%26utm_medium%3Dcard%26utm_campaign%3Dnb24food`)
    expect(window.adventHopeDownload).toMatchObject({ code: 'nb24food', platform: 'android' })
  })

  it('sends an iPhone to the App Store', () => {
    expect(visit('?c=nb24food', 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X)').openedStore).toBe(links.appStore)
  })

  it('leaves a computer on the page, and ignores a code that is not ours', () => {
    const window = visit('?c=<b>', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)')
    expect(window.openedStore).toBeUndefined()
    expect(window.adventHopeDownload).toMatchObject({ code: null, platform: 'other' })
  })

  it('cannot be closed early by a link', () => {
    expect(storeRedirectScript({ appStore: 'https://x.test/</script>', playStore: PLAY })).not.toContain('</script>')
  })
})
