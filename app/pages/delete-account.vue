<script setup>
// Required by Google Play: account deletion must be possible without the app.
// Copy: components/legal/DeleteAccountEn.vue + DeleteAccountFr.vue. Bump `updated` when it changes.
const { t, locale } = useI18n()

useSeoMeta({
  title: () => t('legal.deleteTitle'),
  description: () => t('legal.deleteDescription'),
})
defineOgImage('Dawn', { title: t('legal.deleteTitle'), description: t('legal.deleteDescription') })
</script>

<template>
  <LegalPage :title="t('legal.deleteTitle')" updated="2026-12-05">
    <LegalDeleteAccountFr v-if="locale === 'fr'" />
    <LegalDeleteAccountEn v-else />
  </LegalPage>
</template>
