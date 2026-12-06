<script setup>
/** The ministry's email address (runtimeConfig.public.contactEmail), as a link. */
const email = useRuntimeConfig().public.contactEmail
</script>

<template>
  <a :href="`mailto:${email}`">{{ email }}</a>
</template>
