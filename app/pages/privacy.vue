<script setup>
// Linked from the app (WebPages.privacy) and required by both stores.
// Copy: components/legal/PrivacyEn.vue + PrivacyFr.vue. Bump `updated` when it changes.
const { t, locale } = useI18n()

useSeoMeta({
  title: () => t('legal.privacyTitle'),
  description: () => t('legal.privacyDescription'),
})
defineOgImage('Dawn', { title: t('legal.privacyTitle'), description: t('legal.privacyDescription') })
</script>

<template>
  <LegalPage :title="t('legal.privacyTitle')" updated="2026-12-11">
    <LegalPrivacyFr v-if="locale === 'fr'" />
    <LegalPrivacyEn v-else />
  </LegalPage>
</template>
