<script setup>
const email = useRuntimeConfig().public.contactEmail
</script>

<template>
  <a :href="`mailto:${email}`">{{ email }}</a>
</template>
