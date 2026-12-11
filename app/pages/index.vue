<script setup>
const { t, locale } = useI18n()

// English page only: redirect French browsers to /fr before hydration (see utils/language.js).
if (import.meta.server && locale.value === 'en') {
  useHead({ script: [{ innerHTML: languageRedirectScript(), tagPriority: 'critical' }] })
}

// Brand first on the home page. OG/Twitter tags are filled in by nuxt-seo-utils.
useHead({ titleTemplate: '%siteName %separator %s' })
useSeoMeta({
  title: () => t('meta.title'),
  description: () => t('meta.description'),
})
defineOgImage('Dawn', { title: t('hero.title'), description: t('hero.body') })

// Before launch the closing section says "coming soon" (see nuxt.config.js)
const { launched } = useRuntimeConfig().public

const features = computed(() => [
  { icon: 'book', title: t('inside.devotionTitle'), body: t('inside.devotionBody') },
  { icon: 'car', title: t('inside.carTitle'), body: t('inside.carBody') },
  { icon: 'candle', title: t('inside.prayerTitle'), body: t('inside.prayerBody') },
  { icon: 'heart', title: t('inside.talkTitle'), body: t('inside.talkBody') },
  { icon: 'church', title: t('inside.churchTitle'), body: t('inside.churchBody') },
])

const steps = computed(() => [1, 2, 3].map((number) => ({
  number,
  title: t(`prayer.step${number}Title`),
  body: t(`prayer.step${number}Body`),
})))
</script>

<template>
  <div>
    <header class="hero">
      <DawnSky />
      <SiteNav />
      <div class="hero__content container">
        <p class="eyebrow">{{ t('hero.eyebrow') }}</p>
        <h1 class="hero__title">{{ t('hero.title') }}</h1>
        <p class="hero__body">{{ t('hero.body') }}</p>
        <StoreButtons class="hero__stores" />
        <p class="hero__note">{{ t('hero.note') }}</p>
      </div>
    </header>

    <main>
      <section id="inside" class="inside" aria-labelledby="inside-title">
        <div class="inside__layout container">
          <PhoneToday />
          <div class="inside__text">
            <div class="inside__heading">
              <p class="eyebrow inside__eyebrow">{{ t('inside.eyebrow') }}</p>
              <h2 id="inside-title" class="section-title inside__title">{{ t('inside.title') }}</h2>
            </div>
            <ul class="features">
              <li v-for="feature in features" :key="feature.icon" class="feature">
                <span class="feature__icon"><AppIcon :name="feature.icon" :size="22" /></span>
                <div class="feature__text">
                  <h3 class="feature__title">{{ feature.title }}</h3>
                  <p class="feature__body">{{ feature.body }}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="prayer" class="prayer" aria-labelledby="prayer-title">
        <div class="prayer__layout container">
          <div class="prayer__heading">
            <h2 id="prayer-title" class="section-title">{{ t('prayer.title') }}</h2>
            <p class="prayer__intro">{{ t('prayer.body') }}</p>
          </div>
          <ol class="steps">
            <li v-for="step in steps" :key="step.number" class="step">
              <span class="step__number" aria-hidden="true">{{ step.number }}</span>
              <h3 class="step__title">{{ step.title }}</h3>
              <p class="step__body">{{ step.body }}</p>
            </li>
          </ol>
        </div>
      </section>

      <section class="cta" aria-labelledby="cta-title">
        <div class="cta__layout container">
          <img src="/brand/dove-navy.png" alt="" width="58" height="80" class="cta__dove">
          <h2 id="cta-title" class="section-title">{{ launched ? t('cta.title') : t('cta.soonTitle') }}</h2>
          <p class="cta__body">{{ launched ? t('cta.body') : t('cta.soonBody') }}</p>
          <StoreButtons variant="pill" class="cta__stores" />
        </div>
      </section>
    </main>

    <div class="page-end">
      <SiteFooter />
    </div>
  </div>
</template>

<style scoped>
/* Hero */
.hero {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, var(--cream) 0%, var(--golden-sky) 100%);
  padding-bottom: 444px;
}

.hero__content {
  position: relative;
  max-width: 880px;
  padding-top: 72px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  text-align: center;
  animation: up 1.2s cubic-bezier(0.2, 0.7, 0.2, 1) 0.2s both;
}

.hero__title {
  margin: 0;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: clamp(44px, 5.4vw, 78px);
  line-height: 1.04;
  letter-spacing: -0.03em;
  color: var(--teal);
  text-wrap: balance;
}

.hero__body {
  margin: 0;
  max-width: 600px;
  font-size: 20px;
  line-height: 1.6;
  text-wrap: pretty;
}

.hero__stores { margin-top: 12px; }

.hero__note { margin: 0; font-size: 15px; }

@keyframes up {
  from { transform: translateY(24px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* Inside the app */
.inside {
  background: var(--teal);
  color: var(--mist);
}

.inside__layout {
  padding-top: 120px;
  padding-bottom: 120px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 96px;
}

.inside__text {
  flex: 1 1 420px;
  max-width: 560px;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.inside__heading {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.inside__eyebrow { color: var(--gold-light); }
.inside__title { color: var(--cream); }

.features {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.feature {
  display: flex;
  gap: 18px;
}

.feature__icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 24px;
  border: 1.5px solid var(--divider-teal);
  color: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
}

.feature__text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.feature__title {
  margin: 0;
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 700;
  color: var(--cream);
}

.feature__body {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
}

/* Asking for prayer */
.prayer { background: var(--pale-olive); }

.prayer__layout {
  padding-top: 120px;
  padding-bottom: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 56px;
}

.prayer__heading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  text-align: center;
}

.prayer__intro {
  margin: 0;
  font-size: 19px;
  line-height: 1.6;
}

.steps {
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  gap: 24px;
}

.step {
  background: var(--cream);
  border-radius: 28px;
  padding: 36px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.step__number {
  width: 44px;
  height: 44px;
  border-radius: 22px;
  background: var(--gold);
  color: var(--teal-deep);
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.step__title {
  margin: 8px 0 0;
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 700;
  color: var(--teal);
}

.step__body {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
}

/* CTA + footer */
.cta,
.page-end { background: var(--cream); }

.cta__layout {
  max-width: 760px;
  padding-top: 120px;
  padding-bottom: 96px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
  text-align: center;
}

.cta__dove { width: 58px; height: 80px; }

.cta__body {
  margin: 0;
  font-size: 19px;
  line-height: 1.6;
  text-wrap: pretty;
}

.cta__stores { margin-top: 8px; }

@media (max-width: 640px) {
  .hero { padding-bottom: 284px; }
  .hero__content { padding-top: 40px; }
  .hero__body { font-size: 18px; }
  .inside__layout,
  .prayer__layout { padding-top: 80px; padding-bottom: 80px; gap: 56px; }
  .cta__layout { padding-top: 80px; padding-bottom: 72px; }
  .step { padding: 28px; }
}
</style>
