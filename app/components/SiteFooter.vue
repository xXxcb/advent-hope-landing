<script setup>
/** The bottom of every page: who runs Advent Hope, the privacy and terms pages, the other language. */
const { t, locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()

const other = computed(() => (locale.value === 'fr' ? 'en' : 'fr'))
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer container">
    <span>{{ t('footer.copyright', { year }) }}</span>
    <nav class="footer__links" :aria-label="t('footer.label')">
      <NuxtLink :to="localePath('/privacy')">{{ t('footer.privacy') }}</NuxtLink>
      <NuxtLink :to="localePath('/terms')">{{ t('footer.terms') }}</NuxtLink>
      <NuxtLink :to="switchLocalePath(other)" :lang="other" :hreflang="other" @click="rememberLanguage(other)">{{ t('footer.otherLanguage') }}</NuxtLink>
    </nav>
  </footer>
</template>

<style scoped>
.footer {
  padding-top: 28px;
  padding-bottom: 40px;
  border-top: 1px solid var(--hairline);
  display: flex;
  flex-wrap: wrap;
  gap: 16px 28px;
  justify-content: space-between;
  font-size: 14px;
}

.footer__links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
}
</style>
