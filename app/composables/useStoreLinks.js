/**
 * The two store links, from the runtime config (NUXT_PUBLIC_APP_STORE_URL, NUXT_PUBLIC_PLAY_STORE_URL).
 * @param {import('vue').MaybeRefOrGetter<string | null>} [code] a QR card's campaign code, for Google Play
 */
export function useStoreLinks(code = null) {
  const config = useRuntimeConfig().public
  return computed(() => ({
    appStore: config.appStoreUrl,
    playStore: playStoreLink(config.playStoreUrl, toValue(code)),
  }))
}
