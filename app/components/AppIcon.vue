<script setup>
/**
 * Line icons, 24×24 with a 1.8 stroke, in currentColor (apple and play are filled).
 * Decorative only: label the button or link itself.
 */
const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 24 },
})

const solid = computed(() => props.name === 'apple' || props.name === 'play')
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="solid ? 'currentColor' : 'none'"
    :stroke="solid ? 'none' : 'currentColor'"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <template v-if="name === 'sun'">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
    </template>
    <template v-else-if="name === 'book'">
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z" />
      <path d="M12 6.5v13" />
    </template>
    <template v-else-if="name === 'candle'">
      <path d="M12 3c1.6 2 2.6 3.6 2.6 5.2a2.6 2.6 0 0 1-5.2 0C9.4 6.6 10.4 5 12 3z" />
      <rect x="8.5" y="12" width="7" height="9" rx="1.5" />
      <path d="M12 10.8V12" />
    </template>
    <template v-else-if="name === 'person'">
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21c.8-4 3.8-6 7.5-6s6.7 2 7.5 6" />
    </template>
    <template v-else-if="name === 'car'">
      <path d="M5 11l1.5-4a2 2 0 0 1 1.9-1.3h7.2a2 2 0 0 1 1.9 1.3L19 11" />
      <rect x="3" y="11" width="18" height="6" rx="1.5" />
      <path d="M6 17v2M18 17v2M6.5 14h1.5M16 14h1.5" />
    </template>
    <path v-else-if="name === 'heart'" d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z" />
    <path v-else-if="name === 'church'" d="M12 3v4M10 5h4M5 21V11l7-4 7 4v10M10 21v-5h4v5" />
    <template v-else-if="name === 'google-play'">
      <path d="M5 3.2v17.6L20 12z" />
      <path d="M5 3.2l9.6 13.2M5 20.8l9.6-13.2" />
    </template>
    <path v-else-if="name === 'play'" d="M8 5v14l11-7z" />
    <path
      v-else-if="name === 'apple'"
      d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.47.83-.72 0-1.82-.81-2.99-.79-1.54.02-2.96.9-3.75 2.27-1.6 2.78-.41 6.88 1.15 9.13.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.39-.92-2.4-3.65zM14.1 5.85c.63-.77 1.06-1.83.94-2.89-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.28z"
    />
  </svg>
</template>
