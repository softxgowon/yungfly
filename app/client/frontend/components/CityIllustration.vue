<script setup>
import { computed } from 'vue'

// генеративная дуотон-иллюстрация "открытка" — используется вместо фото для направлений без лицензированной фотографии. детерминирована по id города, поэтому у каждого направления свой, но стабильный силуэт города в палитре сайта.
const props = defineProps({
  city: { type: String, required: true }
})

function hashSeed(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h
}

function rng(seed) {
  let s = seed || 1
  return () => {
    s = (s * 1103515245 + 12345) >>> 0
    return (s >>> 8) / 0xFFFFFF
  }
}

const seed = computed(() => hashSeed(props.city || 'city'))

const buildings = computed(() => {
  const rand = rng(seed.value)
  const count = 9
  const out = []
  let x = -10
  for (let i = 0; i < count; i++) {
    const w = 28 + rand() * 26
    const h = 60 + rand() * 150
    out.push({ x, y: 340 - h, w, h, opacity: 0.55 + rand() * 0.35 })
    x += w + rand() * 6
  }
  return out
})

// вариант силуэта достопримечательности — перебирает 4 простых архетипа по seed
const landmark = computed(() => seed.value % 4)
</script>

<template>
  <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" class="w-full h-full">
    <defs>
      <linearGradient :id="`sky-${city}`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#E6E6FA"/>
        <stop offset="1" stop-color="#B39EB5"/>
      </linearGradient>
    </defs>
    <rect width="600" height="400" :fill="`url(#sky-${city})`"/>

    <!-- диск солнца / луны -->
    <circle cx="470" cy="90" r="46" fill="#C79AA0" opacity="0.6"/>
    <circle cx="470" cy="90" r="46" fill="none" stroke="#000000" stroke-width="1.5" opacity="0.5"/>

    <!-- силуэт города -->
    <g fill="#000000">
      <rect v-for="(b, i) in buildings" :key="i" :x="b.x" :y="b.y" :width="b.w" :height="b.h" :opacity="b.opacity" />
    </g>

    <!-- силуэт достопримечательности, по центру -->
    <g fill="#000000">
      <template v-if="landmark === 0">
        <!-- обелиск / башня -->
        <polygon points="285,340 275,340 280,120 300,120" />
        <polygon points="280,120 300,120 290,90" />
      </template>
      <template v-else-if="landmark === 1">
        <!-- собор с куполом -->
        <rect x="255" y="240" width="90" height="100" />
        <circle cx="300" cy="215" r="40" />
        <rect x="292" y="150" width="16" height="55" />
        <circle cx="300" cy="145" r="8" />
      </template>
      <template v-else-if="landmark === 2">
        <!-- два шпиля -->
        <polygon points="255,340 255,180 270,150 285,180 285,340" />
        <polygon points="315,340 315,190 330,162 345,190 345,340" />
      </template>
      <template v-else>
        <!-- современная башня со шпилем -->
        <rect x="270" y="180" width="60" height="160" />
        <polygon points="270,180 330,180 300,110" />
        <rect x="296" y="70" width="8" height="42" />
      </template>
    </g>

    <rect x="0" y="332" width="600" height="68" fill="#000000" opacity="0.85"/>
  </svg>
</template>
