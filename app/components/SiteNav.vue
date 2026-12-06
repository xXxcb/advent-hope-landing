<script setup>
/** The top bar: the logo, links to the page's sections, the other language and Get the app. */
defineProps({
  // On the download page only the logo and the language link are shown.
  minimal: { type: Boolean, default: false },
})

const { t, locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()

const other = computed(() => (locale.value === 'fr' ? 'en' : 'fr'))
</script>

<template>
  <nav class="nav container" :aria-label="t('nav.label')">
    <NuxtLink :to="localePath('/')" class="nav__brand" :aria-label="t('nav.home')">
      <img src="/brand/dove-navy.png" alt="" width="29" height="40">
      <span>Advent Hope</span>
    </NuxtLink>
    <div class="nav__links">
      <template v-if="!minimal">
        <a href="#inside" class="nav__section">{{ t('nav.inside') }}</a>
        <a href="#prayer" class="nav__section">{{ t('nav.prayer') }}</a>
      </template>
      <NuxtLink :to="switchLocalePath(other)" :lang="other" :hreflang="other" @click="rememberLanguage(other)">{{ t('footer.otherLanguage') }}</NuxtLink>
      <NuxtLink v-if="!minimal" :to="localePath('/download')" class="nav__cta">{{ t('nav.getApp') }}</NuxtLink>
    </div>
  </nav>
</template>

<style scoped>
.nav {
  position: relative;
  padding-top: 28px;
  padding-bottom: 28px;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
}

.nav__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 21px;
  letter-spacing: -0.01em;
  color: var(--teal);
}

.nav__brand img { width: 29px; height: 40px; }

.nav__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 28px;
}

.nav__links a {
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
}

.nav__links a:hover { text-decoration: underline; text-underline-offset: 4px; }

.nav__links .nav__cta {
  min-height: 48px;
  padding: 0 24px;
  border-radius: 24px;
  background: var(--olive-deep);
  color: #FFFFFF;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
}

.nav__links .nav__cta:hover { background: var(--teal); color: #FFFFFF; text-decoration: none; }

/* On a phone the hero's store buttons are right below, so the bar keeps the logo and language. */
@media (max-width: 640px) {
  .nav { padding-top: 20px; padding-bottom: 20px; }
  .nav__section,
  .nav__links .nav__cta { display: none; }
}
</style>
