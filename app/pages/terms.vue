<script setup>
// The terms of use. The app links here from its sign-in screen (WebPages.terms in the mobile app).
// The text is in components/legal/TermsEn.vue and TermsFr.vue: change both, and the date here.
const { t, locale } = useI18n()

useSeoMeta({
  title: () => t('legal.termsTitle'),
  description: () => t('legal.termsDescription'),
})
defineOgImage('Dawn', { title: t('legal.termsTitle'), description: t('legal.termsDescription') })
</script>

<template>
  <LegalPage :title="t('legal.termsTitle')" updated="2026-12-05">
    <LegalTermsFr v-if="locale === 'fr'" />
    <LegalTermsEn v-else />
  </LegalPage>
</template>
