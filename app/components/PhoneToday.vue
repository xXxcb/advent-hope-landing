<script setup>
/**
 * A picture of the app's Today screen (CombinedHome in the app's designs) in a phone, as one image
 * for screen readers. The date is today's, filled in once the page is open.
 */
const { t, locale } = useI18n()

const date = ref('')
onMounted(() => {
  date.value = new Intl.DateTimeFormat(locale.value, { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date())
})

const tabs = computed(() => [
  { icon: 'sun', label: t('phone.tabToday'), current: true },
  { icon: 'book', label: t('phone.tabDevotions') },
  { icon: 'candle', label: t('phone.tabPrayer') },
  { icon: 'person', label: t('phone.tabYou') },
])
</script>

<template>
  <div class="phone" role="img" :aria-label="t('phone.label')">
    <div class="phone__screen" aria-hidden="true">
      <svg class="phone__sky" viewBox="0 0 390 560">
        <defs>
          <linearGradient id="phone-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#F7F5EE" />
            <stop offset="1" stop-color="#F2DDB3" />
          </linearGradient>
          <!-- The light around the sun fades out smoothly, like the hero's (DawnSky). -->
          <radialGradient id="phone-glow" cx="300" cy="300" r="140" gradientUnits="userSpaceOnUse">
            <stop offset="0.3" stop-color="#E3A33B" stop-opacity="0.4" />
            <stop offset="0.6" stop-color="#E3A33B" stop-opacity="0.16" />
            <stop offset="1" stop-color="#E3A33B" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="phone-sun" cx="300" cy="300" r="50" gradientUnits="userSpaceOnUse">
            <stop offset="0.78" stop-color="#E3A33B" />
            <stop offset="1" stop-color="#E3A33B" stop-opacity="0" />
          </radialGradient>
        </defs>
        <rect width="390" height="560" fill="url(#phone-sky)" />
        <circle cx="300" cy="300" r="140" fill="url(#phone-glow)" />
        <circle cx="300" cy="300" r="50" fill="url(#phone-sun)" />
        <path d="M 0 320 C 80 272 150 292 210 310 C 270 328 330 278 390 288 L 390 560 L 0 560 Z" fill="#A9C2B8" />
        <path d="M 0 362 C 70 332 140 350 200 365 C 270 382 330 338 390 350 L 390 560 L 0 560 Z" fill="#7A8B4F" />
        <path d="M 0 404 C 90 382 160 406 240 412 C 300 417 350 396 390 392 L 390 560 L 0 560 Z" fill="#5E6E36" />
        <path d="M 0 444 C 110 424 210 452 390 430 L 390 560 L 0 560 Z" fill="#1F4E5A" />
      </svg>

      <div class="phone__top">
        <div class="phone__header">
          <span class="phone__brand"><img src="/brand/dove-navy.png" alt="" width="16" height="22">Advent Hope</span>
          <span class="phone__date">{{ date }}</span>
        </div>
        <p class="phone__verse">{{ t('phone.verse') }}</p>
        <p class="phone__reference">{{ t('phone.reference') }}</p>
      </div>

      <div class="phone__sheet">
        <p class="phone__greeting">{{ t('phone.greeting') }}</p>
        <div class="phone__card">
          <span class="phone__label">{{ t('phone.devotionLabel') }}</span>
          <span class="phone__title">{{ t('phone.devotionTitle') }}</span>
          <span class="phone__text">{{ t('phone.devotionStart') }}</span>
          <span class="phone__actions">
            <span class="phone__read">{{ t('phone.continue') }}</span>
            <span class="phone__play"><AppIcon name="play" :size="13" /></span>
          </span>
        </div>
      </div>

      <div class="phone__tabs">
        <span v-for="tab in tabs" :key="tab.icon" class="phone__tab" :class="{ 'phone__tab--current': tab.current }">
          <AppIcon :name="tab.icon" :size="15" />{{ tab.label }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.phone {
  width: 300px;
  height: 620px;
  flex-shrink: 0;
  border: 10px solid var(--teal-deep);
  border-radius: 48px;
  background: var(--teal);
  color: var(--slate);
  overflow: hidden;
  box-shadow: 0 50px 90px -40px rgba(0, 0, 0, 0.6);
}

.phone__screen {
  position: relative;
  height: 100%;
}

.phone__sky {
  position: absolute;
  left: 0;
  top: 0;
  width: 280px;
  height: 402px;
}

.phone__top {
  position: relative;
  padding: 34px 20px 0;
}

.phone__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.phone__brand {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 13px;
  color: var(--teal);
}

.phone__brand img { width: 16px; height: 22px; }

.phone__date { font-size: 10px; }

.phone__verse {
  margin: 24px 0 0;
  font-family: var(--font-scripture);
  font-style: italic;
  font-weight: 500;
  font-size: 23px;
  line-height: 1.18;
  color: var(--teal);
}

.phone__reference {
  margin: 8px 0 0;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--olive-deep);
}

.phone__sheet {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 76px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.phone__greeting {
  margin: 0 6px;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 18px;
  color: var(--cream);
}

.phone__card {
  background: var(--cream);
  border-radius: 20px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.phone__label {
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--olive-deep);
}

.phone__title {
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 16px;
  color: var(--teal);
}

.phone__text { font-size: 11px; line-height: 1.5; }

.phone__actions {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}

.phone__read {
  flex: 1;
  height: 34px;
  border-radius: 17px;
  background: var(--teal);
  color: var(--cream);
  font-size: 11px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.phone__play {
  width: 34px;
  height: 34px;
  border-radius: 17px;
  background: var(--gold);
  color: var(--teal-deep);
  display: flex;
  align-items: center;
  justify-content: center;
}

.phone__tabs {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 16px;
  height: 48px;
  padding: 0 6px;
  border-radius: 24px;
  background: var(--cream);
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: center;
  color: var(--teal);
  font-size: 8px;
  font-weight: 600;
}

.phone__tab {
  height: 40px;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
}

.phone__tab--current { background: var(--teal); color: var(--cream); }
</style>
