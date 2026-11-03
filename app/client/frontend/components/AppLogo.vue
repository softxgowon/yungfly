<script setup>
defineProps({
  size: { type: Number, default: 40 },
  withWordmark: { type: Boolean, default: true },
  // 'default' — "Yung" белым, "Fly" градиентом (для тёмной шапки). 'black' — весь логотип сплошным чёрным (для светлого футера).
  wordmarkColor: { type: String, default: 'default' }
})
</script>

<template>
  <div class="flex items-center gap-2.5 select-none">
    <svg :width="size" :height="size" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="shrink-0">
      <defs>
        <linearGradient id="nf-grad" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#C9A8F5"/>
          <stop offset="0.55" stop-color="#9A67E0"/>
          <stop offset="1" stop-color="#CBA0A4"/>
        </linearGradient>
        <radialGradient id="nf-dot" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(48 16) rotate(90) scale(6)">
          <stop stop-color="#F4EFF9"/>
          <stop offset="1" stop-color="#C9A8F5"/>
        </radialGradient>
      </defs>

      <!-- кольцо-орбита -->
      <ellipse cx="32" cy="32" rx="27" ry="27" stroke="url(#nf-grad)" stroke-width="1.4" opacity="0.35"/>
      <ellipse cx="32" cy="32" rx="27" ry="12" stroke="url(#nf-grad)" stroke-width="1.4" opacity="0.55"/>

      <!-- буква "y" образована сложенной траекторией полёта -->
      <path d="M18 44 L18 20 L46 44 L46 20" stroke="url(#nf-grad)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

      <!-- свечение вылета -->
      <circle cx="48" cy="16" r="3.2" fill="url(#nf-dot)"/>
    </svg>

    <span v-if="withWordmark" class="font-display font-semibold tracking-tight" :class="wordmarkColor === 'black' ? 'text-black' : 'text-white'" :style="{ fontSize: size * 0.52 + 'px' }">
      Yung<span :class="wordmarkColor === 'black' ? '' : 'text-transparent bg-clip-text bg-gradient-to-r from-accent-light to-rose'">Fly</span>
    </span>
  </div>
</template>
