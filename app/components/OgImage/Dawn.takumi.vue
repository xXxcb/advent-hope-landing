<script setup>
/**
 * The picture shown when a page is shared (og:image), 1200 by 630, in the hero's look: the dawn sky,
 * the title, and the sun over the hills. nuxt-og-image renders it to a PNG when the site is built.
 * Its text uses Inter, which the module brings; the site's own fonts don't reach the renderer.
 */
const props = defineProps({
  title: { type: String, default: 'A little hope, every morning.' },
  description: { type: String, default: 'A short devotion each day, and a prayer team who will pray for you by name.' },
})

// The sun and hills of DawnSky.vue, drawn for this size.
const sky = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="460" viewBox="0 0 1200 460">
<defs>
<radialGradient id="g" cx="930" cy="310" r="220" gradientUnits="userSpaceOnUse">
<stop offset="0.3" stop-color="#E3A33B" stop-opacity="0.42"/><stop offset="0.6" stop-color="#E3A33B" stop-opacity="0.18"/><stop offset="1" stop-color="#E3A33B" stop-opacity="0"/>
</radialGradient>
<radialGradient id="s" cx="930" cy="310" r="80" gradientUnits="userSpaceOnUse">
<stop offset="0.8" stop-color="#E3A33B"/><stop offset="1" stop-color="#E3A33B" stop-opacity="0"/>
</radialGradient>
</defs>
<circle cx="930" cy="310" r="220" fill="url(#g)"/>
<circle cx="930" cy="310" r="80" fill="url(#s)"/>
<path d="M0 330 C 220 280 400 315 600 338 C 800 360 980 295 1200 310 L 1200 460 L 0 460 Z" fill="#A9C2B8"/>
<path d="M0 374 C 200 338 430 374 630 388 C 830 402 1010 352 1200 366 L 1200 460 L 0 460 Z" fill="#7A8B4F"/>
<path d="M0 410 C 270 388 500 416 750 418 C 930 419 1080 396 1200 400 L 1200 460 L 0 460 Z" fill="#5E6E36"/>
<path d="M0 440 C 320 426 630 448 1200 431 L 1200 460 L 0 460 Z" fill="#1F4E5A"/>
</svg>`
const skySrc = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(sky)}`
</script>

<template>
  <div
    class="w-full h-full flex flex-col"
    style="position: relative; background: linear-gradient(180deg, #F7F5EE 0%, #F2DDB3 100%); font-family: Inter;"
  >
    <img :src="skySrc" width="1200" height="460" style="position: absolute; left: 0; bottom: 0; width: 1200px; height: 460px;">
    <div class="flex flex-col" style="padding: 64px 80px 0; gap: 28px;">
      <div class="flex items-center" style="gap: 16px;">
        <img src="/brand/dove-navy.png" width="35" height="48" style="width: 35px; height: 48px;">
        <span style="font-size: 34px; font-weight: 700; color: #1F4E5A; letter-spacing: -0.01em;">Advent Hope</span>
      </div>
      <div style="max-width: 900px; font-size: 68px; font-weight: 700; line-height: 1.08; letter-spacing: -0.02em; color: #1F4E5A;">
        {{ props.title }}
      </div>
      <div style="max-width: 760px; font-size: 28px; line-height: 1.45; color: #4E5A55;">
        {{ props.description }}
      </div>
    </div>
  </div>
</template>
