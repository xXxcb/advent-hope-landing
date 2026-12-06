<script setup>
// QR cards hit the API's /q/<code> (counts the scan), which redirects here with ?c=<code>.
// Phones go straight to their store; desktops see both buttons. Before launch (runtime config
// `launched`), everyone gets "coming soon" and nobody is redirected.
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const config = useRuntimeConfig().public
const launched = config.launched

// No " · Advent Hope" suffix, the title already has it. noindex is set in routeRules.
useHead({ titleTemplate: '%s' })
useSeoMeta({
  title: () => (launched ? t('meta.downloadTitle') : t('download.soonTitle')),
  description: () => t('meta.description'),
})
defineOgImage('Dawn', {
  title: launched ? t('meta.downloadTitle') : t('download.soonTitle'),
  description: launched ? t('download.openingBody') : t('download.soonBody'),
})

// Inline script, server-rendered only (see storeRedirectScript): reads ?c= and, after launch, redirects
// phones. Its CSP hash is added at build.
if (import.meta.server) {
  useHead({
    script: [{
      innerHTML: storeRedirectScript({ appStore: config.appStoreUrl, playStore: config.playStoreUrl }, { redirect: launched }),
      tagPriority: 'critical',
    }],
  })
}

// Only known client-side
const code = ref(null)
/** @type {import('vue').Ref<'ios' | 'android' | 'other' | null>} */
const platform = ref(null)
const links = useStoreLinks(code)

const phone = computed(() => platform.value === 'ios' || platform.value === 'android')

onMounted(() => {
  // Full page load: the inline script already ran (and, after launch, redirected phones)
  const found = window.adventHopeDownload
  delete window.adventHopeDownload
  if (found) {
    code.value = found.code
    platform.value = found.platform
    return
  }
  // Client-side navigation: no inline script, do it here
  code.value = campaignCode(route.query.c)
  if (!launched) return
  platform.value = detectPlatform({
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    maxTouchPoints: navigator.maxTouchPoints,
  })
  const store = storeFor(platform.value, links.value)
  if (store) window.location.replace(store)
})
</script>

<template>
  <div class="download-page">
    <div class="download">
      <DawnSky />
      <SiteNav minimal />
      <main class="download__content container">
        <img src="/brand/dove-navy.png" alt="" width="58" height="80" class="download__dove">
        <template v-if="!launched">
          <h1 class="download__title">{{ t('download.soonTitle') }}</h1>
          <p class="download__body">{{ t('download.soonBody') }}</p>
          <p v-if="code" class="download__hint">{{ t('download.soonCard') }}</p>
          <StoreButtons />
        </template>
        <template v-else-if="phone">
          <h1 class="download__title">{{ platform === 'ios' ? t('download.openingIos') : t('download.openingAndroid') }}</h1>
          <p class="download__body">{{ t('download.openingBody') }}</p>
          <p class="download__hint">{{ t('download.notOpening') }}</p>
          <StoreButtons :code="code" :only="platform" />
        </template>
        <template v-else>
          <h1 class="download__title">{{ platform === 'other' ? t('download.desktopTitle') : t('meta.downloadTitle') }}</h1>
          <p v-if="platform === 'other'" class="download__body">{{ t('download.desktopBody') }}</p>
          <StoreButtons :code="code" />
        </template>
        <NuxtLink :to="localePath('/')" class="download__more">{{ t('download.learnMore') }}</NuxtLink>
      </main>
    </div>
    <SiteFooter />
  </div>
</template>

<style scoped>
.download-page { background: var(--cream); }

.download {
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  min-height: 100svh;
  padding-bottom: 444px;
  background: linear-gradient(180deg, var(--cream) 0%, var(--golden-sky) 100%);
}

.download__content {
  position: relative;
  max-width: 680px;
  padding-top: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  text-align: center;
}

.download__dove { width: 58px; height: 80px; }

.download__title {
  margin: 0;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: clamp(32px, 4vw, 48px);
  line-height: 1.12;
  letter-spacing: -0.02em;
  color: var(--teal);
  text-wrap: balance;
}

.download__body {
  margin: 0;
  max-width: 540px;
  font-size: 19px;
  line-height: 1.6;
  text-wrap: pretty;
}

.download__hint {
  margin: 12px 0 0;
  font-size: 15px;
}

.download__more {
  margin-top: 12px;
  font-size: 16px;
  font-weight: 500;
}

@media (max-width: 640px) {
  .download { padding-bottom: 284px; }
  .download__content { padding-top: 24px; }
  .download__body { font-size: 17px; }
}
</style>
