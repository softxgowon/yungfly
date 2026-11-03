<script setup>
import CityIllustration from './CityIllustration.vue'
import InstallmentCalculator from './InstallmentCalculator.vue'
import { useFavorites } from '../composables/useFavorites.js'

const props = defineProps({
  destination: { type: Object, required: true },
  compact: { type: Boolean, default: false }
})

function open() { window.location.href = withBase(`/tour?id=${props.destination.id}`) }

const { isFavorite, toggle } = useFavorites()

const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n)

function badgeClass(tag) {
  if (tag.startsWith('-')) return 'bg-rose text-black'
  if (tag === 'Хит продаж') return 'bg-accent text-white'
  if (tag === 'Новинка') return 'bg-mauve-light text-black'
  return 'bg-surface-2 text-ink-muted'
}
</script>

<template>
  <article
    class="group card-surface overflow-hidden hover:border-accent/50 transition-colors cursor-pointer"
    @click="open"
  >
    <div class="relative aspect-[4/3] overflow-hidden">
      <img v-if="destination.image" :src="destination.image" :alt="`${destination.city}, ${destination.country}`"
           class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
      <CityIllustration v-else :city="destination.illustration" class="w-full h-full" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"></div>

      <div class="absolute top-3 left-3 flex gap-1.5">
        <span v-for="t in destination.tags" :key="t" class="badge" :class="badgeClass(t)">{{ t }}</span>
      </div>

      <button
        type="button"
        @click.stop="toggle(destination.id)"
        :aria-label="isFavorite(destination.id) ? 'Убрать из избранного' : 'В избранное'"
        class="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur flex items-center justify-center transition-colors hover:bg-black/60"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" :fill="isFavorite(destination.id) ? '#CBA0A4' : 'none'">
          <path d="M12 21s-7.5-4.6-10-9.1C.5 8.6 2 5 5.6 5c2 0 3.4 1 6.4 4 3-3 4.4-4 6.4-4C21.9 5 23.5 8.6 22 11.9 19.5 16.4 12 21 12 21Z"
                :stroke="isFavorite(destination.id) ? '#CBA0A4' : '#F4EFF9'" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>
      </button>

      <div class="absolute bottom-3 left-3 right-3 flex items-end justify-between">
        <div>
          <h3 class="text-lg font-display font-semibold text-white leading-tight">{{ destination.city }}</h3>
          <p class="text-xs text-white/70">{{ destination.country }}</p>
        </div>
        <div class="flex items-center gap-1 text-xs text-white bg-black/40 backdrop-blur px-2 py-1 rounded-full">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="#C9A8F5"><path d="M12 2l2.9 6.6L22 9.3l-5 4.9 1.2 7.1L12 17.9l-6.2 3.4L7 14.2 2 9.3l7.1-.7L12 2Z"/></svg>
          {{ destination.rating }}
        </div>
      </div>
    </div>

    <div class="p-4">
      <p v-if="!compact" class="text-sm text-ink-muted line-clamp-2 mb-3">{{ destination.description }}</p>

      <div class="flex items-baseline gap-2 mb-2">
        <span class="text-ink-faint text-xs">от</span>
        <span class="text-xl font-semibold text-ink">{{ fmt(destination.priceFrom) }} ₽</span>
        <span v-if="destination.oldPrice" class="text-ink-faint text-xs line-through">{{ fmt(destination.oldPrice) }} ₽</span>
      </div>

      <InstallmentCalculator :price="destination.priceFrom" />
    </div>
  </article>
</template>
