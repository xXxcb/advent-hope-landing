<script setup>
/**
 * The sunrise over the hills from the app's Today screen, along the bottom of its parent (which
 * must be position: relative). The sun rises once when the page opens; never with reduced motion.
 * The front hill takes --sky-ground (teal by default), so it can meet the section below.
 */
</script>

<template>
  <div class="sky" aria-hidden="true">
    <svg class="sky__sun" viewBox="0 0 520 300">
      <defs>
        <!-- The light around the sun fades out smoothly, with no rings. -->
        <radialGradient id="dawn-glow" cx="260" cy="250" r="260" gradientUnits="userSpaceOnUse">
          <stop class="sky__gold" offset="0.3" stop-opacity="0.42" />
          <stop class="sky__gold" offset="0.55" stop-opacity="0.2" />
          <stop class="sky__gold" offset="0.8" stop-opacity="0.07" />
          <stop class="sky__gold" offset="1" stop-opacity="0" />
        </radialGradient>
        <!-- The sun itself, with a soft edge. -->
        <radialGradient id="dawn-sun" cx="260" cy="250" r="96" gradientUnits="userSpaceOnUse">
          <stop class="sky__gold" offset="0.8" />
          <stop class="sky__gold" offset="1" stop-opacity="0" />
        </radialGradient>
      </defs>
      <g class="sky__rise">
        <circle cx="260" cy="250" r="260" fill="url(#dawn-glow)" />
        <circle cx="260" cy="250" r="96" fill="url(#dawn-sun)" />
      </g>
    </svg>
    <svg class="sky__hills" viewBox="0 0 1440 420" preserveAspectRatio="none">
      <path class="sky__hill sky__hill--back" d="M0 240 C 260 170 480 220 720 250 C 960 280 1180 190 1440 210 L1440 420 L0 420 Z" />
      <path class="sky__hill sky__hill--middle" d="M0 300 C 240 250 520 300 760 320 C 1000 340 1220 270 1440 290 L1440 420 L0 420 Z" />
      <path class="sky__hill sky__hill--near" d="M0 350 C 320 320 600 360 900 362 C 1120 364 1300 330 1440 336 L1440 420 L0 420 Z" />
      <path class="sky__hill sky__hill--ground" d="M0 392 C 380 372 760 404 1440 380 L1440 420 L0 420 Z" />
    </svg>
  </div>
</template>

<style scoped>
.sky {
  --sky-h: 420px;
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: var(--sky-h);
  pointer-events: none;
}

/* The sun sits on the back hill: its centre is 170/420 of the sky's height above the bottom. */
.sky__sun {
  position: absolute;
  left: 50%;
  bottom: calc(var(--sky-h) * 120 / 420);
  width: calc(var(--sky-h) * 520 / 420);
  height: calc(var(--sky-h) * 300 / 420);
  transform: translateX(-50%);
  overflow: visible;
}

.sky__gold { stop-color: var(--gold); }

.sky__hills {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.sky__hill--back { fill: var(--sage); }
.sky__hill--middle { fill: var(--olive); }
.sky__hill--near { fill: var(--olive-deep); }
.sky__hill--ground { fill: var(--sky-ground, var(--teal)); }

.sky__rise { animation: rise 3.2s cubic-bezier(0.2, 0.7, 0.2, 1) both; }

@keyframes rise {
  from { transform: translateY(90px); }
  to { transform: translateY(0); }
}

@media (max-width: 640px) {
  .sky { --sky-h: 260px; }
}
</style>
