<script setup>
/**
 * The App Store and Google Play buttons.
 * badge: dark buttons with the store's name, for the hero and the download page.
 * pill: plain "Download for iPhone / Android" buttons, for the end of the page.
 */
const props = defineProps({
  variant: { type: String, default: 'badge', validator: (value) => ['badge', 'pill'].includes(value) },
  // A QR card's campaign code, passed on to Google Play.
  code: { type: String, default: null },
  // Show only one store (the download page, once it knows the phone).
  only: { type: String, default: null, validator: (value) => [null, 'ios', 'android'].includes(value) },
})

const links = useStoreLinks(() => props.code)
</script>

<template>
  <div class="stores" :class="`stores--${variant}`" role="group" :aria-label="$t('stores.label')">
    <a v-if="only !== 'android'" :href="links.appStore" class="store store--primary">
      <template v-if="variant === 'badge'">
        <AppIcon name="apple" :size="26" />
        <span class="store__text">
          <span class="store__small">{{ $t('stores.appStoreSmall') }}</span>
          <span class="store__name">{{ $t('stores.appStore') }}</span>
        </span>
      </template>
      <template v-else>{{ $t('stores.iphone') }}</template>
    </a>
    <a v-if="only !== 'ios'" :href="links.playStore" class="store store--secondary">
      <template v-if="variant === 'badge'">
        <AppIcon name="google-play" :size="24" />
        <span class="store__text">
          <span class="store__small">{{ $t('stores.playSmall') }}</span>
          <span class="store__name">{{ $t('stores.play') }}</span>
        </span>
      </template>
      <template v-else>{{ $t('stores.android') }}</template>
    </a>
  </div>
</template>

<style scoped>
.stores {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.store {
  min-height: 58px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.store:hover { transform: translateY(-1px); }

.stores--badge .store {
  padding: 0 24px 0 18px;
  border-radius: 16px;
  background: var(--teal-deep);
  color: var(--cream);
}

.stores--badge .store:hover { background: var(--teal); color: var(--cream); }

.store__text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.15;
}

.store__small { font-size: 12px; }

.store__name {
  font-family: var(--font-heading);
  font-size: 19px;
  font-weight: 700;
}

.stores--pill .store {
  padding: 0 26px;
  border-radius: 29px;
  font-size: 17px;
  font-weight: 600;
}

.stores--pill .store--primary { background: var(--olive-deep); color: #FFFFFF; }
.stores--pill .store--primary:hover { background: var(--teal); color: #FFFFFF; }

.stores--pill .store--secondary {
  border: 1.5px solid var(--teal);
  color: var(--teal);
}

.stores--pill .store--secondary:hover { background: var(--teal); color: var(--cream); }
</style>
