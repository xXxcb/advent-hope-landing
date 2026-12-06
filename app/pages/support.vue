<script setup>
// The stores' "Support URL". The form sends to the API, which emails the message (SUPPORT_EMAIL there).
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('support.title'),
  description: () => t('support.description'),
})
defineOgImage('Dawn', { title: t('support.title'), description: t('support.description') })
</script>

<template>
  <LegalPage :title="t('support.title')">
    <p class="lead">{{ t('support.intro') }}</p>
    <i18n-t keypath="support.delete" tag="p" scope="global">
      <template #link>
        <NuxtLink :to="localePath('/delete-account')">{{ t('support.deleteLink') }}</NuxtLink>
      </template>
    </i18n-t>
    <p>{{ t('support.prayer') }}</p>
    <SupportForm />
  </LegalPage>
</template>
