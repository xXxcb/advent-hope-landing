<script setup>
// How to delete an account. Google Play asks for this page: it must work without the app.
// The text is in components/legal/DeleteAccountEn.vue and DeleteAccountFr.vue: change both, and the date here.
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
