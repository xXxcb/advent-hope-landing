<script setup>
// Linked from the app's sign-in screen (WebPages.terms).
// Copy: components/legal/TermsEn.vue + TermsFr.vue. Bump `updated` when it changes.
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
