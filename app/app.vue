<script setup>
// <html lang>, and links to the page in the other language for search engines.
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
