<script setup>
// html lang + hreflang links
const head = useLocaleHead({ lang: true, seo: true })

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang },
  link: head.value.link,
  meta: head.value.meta,
}))
</script>

<template>
  <NuxtPage />
</template>
