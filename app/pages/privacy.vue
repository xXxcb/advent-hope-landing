<script setup>
// The privacy policy. The app links here (WebPages.privacy in the mobile app), and both stores ask for it.
// The text is in components/legal/PrivacyEn.vue and PrivacyFr.vue: change both, and the date here.
const { t, locale } = useI18n()

useSeoMeta({
  title: () => t('legal.privacyTitle'),
  description: () => t('legal.privacyDescription'),
})
defineOgImage('Dawn', { title: t('legal.privacyTitle'), description: t('legal.privacyDescription') })
</script>

<template>
  <LegalPage :title="t('legal.privacyTitle')" updated="2026-12-05">
    <LegalPrivacyFr v-if="locale === 'fr'" />
    <LegalPrivacyEn v-else />
  </LegalPage>
</template>
