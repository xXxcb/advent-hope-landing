<script setup>
/**
 * The frame of the privacy, terms and delete-account pages: the top bar, the title and the date the
 * text last changed, the text itself (the slot, styled by .prose in main.css), and the footer.
 */
const props = defineProps({
  title: { type: String, required: true },
  // The day the text last changed, as YYYY-MM-DD. Change it with the text.
  updated: { type: String, required: true },
})

const { t, locale } = useI18n()

const date = computed(() => new Intl.DateTimeFormat(locale.value === 'fr' ? 'fr-CA' : 'en-CA', {
  dateStyle: 'long',
  timeZone: 'UTC',
}).format(new Date(`${props.updated}T00:00:00Z`)))
</script>

<template>
  <div class="legal">
    <header class="legal__top">
      <SiteNav minimal />
      <div class="legal__heading container">
        <h1 class="legal__title">{{ title }}</h1>
        <p class="legal__updated">{{ t('legal.updated', { date }) }}</p>
      </div>
    </header>
    <main class="legal__text container prose">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.legal { background: var(--cream); }

.legal__top {
  background: linear-gradient(180deg, var(--cream) 0%, var(--golden-sky) 100%);
}

/* The same column as the text (.prose), so the title lines up with it. */
.legal__heading {
  max-width: 760px;
  padding-top: 32px;
  padding-bottom: 56px;
}

.legal__title {
  margin: 0;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: clamp(34px, 4.5vw, 52px);
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--teal);
}

.legal__updated {
  margin: 14px 0 0;
  font-size: 15px;
}

.legal__text {
  padding-top: 48px;
  padding-bottom: 88px;
}

@media (max-width: 640px) {
  .legal__heading { padding-top: 16px; padding-bottom: 40px; }
  .legal__text { padding-top: 36px; padding-bottom: 64px; }
}
</style>
