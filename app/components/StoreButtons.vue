<script setup>
/**
 * App Store / Google Play buttons. `badge` is the dark store-badge style, `pill` the plain one
 * used in the CTA. Before launch (runtime config `launched`) they are plain "Coming soon" labels.
 */
const props = defineProps({
  variant: { type: String, default: 'badge', validator: (value) => ['badge', 'pill'].includes(value) },
  // QR campaign code, forwarded to Google Play as the referrer
  code: { type: String, default: null },
  // Show a single store (download page, once the platform is known)
  only: { type: String, default: null, validator: (value) => [null, 'ios', 'android'].includes(value) },
})

const links = useStoreLinks(() => props.code)
const { launched } = useRuntimeConfig().public
const tag = launched ? 'a' : 'span'
</script>

<template>
  <div
    class="stores"
    :class="[`stores--${variant}`, { 'stores--soon': !launched }]"
    role="group"
    :aria-label="launched ? $t('stores.label') : $t('stores.soonLabel')"
  >
    <component :is="tag" v-if="only !== 'android'" :href="launched ? links.appStore : undefined" class="store store--primary">
      <template v-if="variant === 'badge'">
        <AppIcon name="apple" :size="26" />
        <span class="store__text">
          <span class="store__small">{{ launched ? $t('stores.appStoreSmall') : $t('stores.appStoreSoon') }}</span>
          <span class="store__name">{{ $t('stores.appStore') }}</span>
        </span>
      </template>
      <template v-else>{{ launched ? $t('stores.iphone') : $t('stores.iphoneSoon') }}</template>
    </component>
    <component :is="tag" v-if="only !== 'ios'" :href="launched ? links.playStore : undefined" class="store store--secondary">
      <template v-if="variant === 'badge'">
        <AppIcon name="google-play" :size="24" />
        <span class="store__text">
          <span class="store__small">{{ launched ? $t('stores.playSmall') : $t('stores.playSoon') }}</span>
          <span class="store__name">{{ $t('stores.play') }}</span>
        </span>
      </template>
      <template v-else>{{ launched ? $t('stores.android') : $t('stores.androidSoon') }}</template>
    </component>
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

/* Before launch: labels, not buttons */
.stores--soon .store,
.stores--soon .store:hover {
  transform: none;
  border: 1.5px dashed var(--teal);
  background: transparent;
  color: var(--teal);
  cursor: default;
}
</style>
