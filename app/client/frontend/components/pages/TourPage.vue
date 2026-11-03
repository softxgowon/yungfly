<script setup>
import { computed } from 'vue'
import { destinations, getDestination } from '../../data/destinations.js'
import { reviewsFor } from '../../data/reviews.js'
import CityIllustration from '../CityIllustration.vue'
import InstallmentCalculator from '../InstallmentCalculator.vue'
import BookingForm from '../BookingForm.vue'
import DestinationCard from '../DestinationCard.vue'
import { useFavorites } from '../../composables/useFavorites.js'

const route = useRoute()
const tourId = route.query.id
const destination = computed(() => getDestination(tourId))
const { isFavorite, toggle } = useFavorites()

const reviews = computed(() => destination.value ? reviewsFor(destination.value.id, destination.value.city) : [])

function initials(name) {
  return name.split(' ')[0]?.[0] || '?'
}

const similar = computed(() => {
  if (!destination.value) return []
  return destinations
    .filter(d => d.id !== destination.value.id && d.region === destination.value.region)
    .slice(0, 3)
})

const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n)
</script>

<template>
  <div v-if="destination" class="pt-36 pb-20">
    <div class="section grid lg:grid-cols-[1.3fr_1fr] gap-10">
      <div>
        <div class="relative aspect-[16/10] rounded-xl2 overflow-hidden">
          <img v-if="destination.image" :src="destination.image" class="w-full h-full object-cover" :alt="destination.city" />
          <CityIllustration v-else :city="destination.illustration" class="w-full h-full" />
          <button
            type="button" @click="toggle(destination.id)"
            class="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 backdrop-blur flex items-center justify-center hover:bg-black/60"
            :aria-label="isFavorite(destination.id) ? 'Убрать из избранного' : 'В избранное'"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" :fill="isFavorite(destination.id) ? '#CBA0A4' : 'none'">
              <path d="M12 21s-7.5-4.6-10-9.1C.5 8.6 2 5 5.6 5c2 0 3.4 1 6.4 4 3-3 4.4-4 6.4-4C21.9 5 23.5 8.6 22 11.9 19.5 16.4 12 21 12 21Z"
                    :stroke="isFavorite(destination.id) ? '#CBA0A4' : '#F4EFF9'" stroke-width="1.6" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>

        <div class="flex gap-1.5 mt-4">
          <span v-for="t in destination.tags" :key="t" class="badge bg-surface-2 text-ink-muted">{{ t }}</span>
        </div>

        <h1 class="text-3xl sm:text-4xl font-display font-semibold text-ink mt-3">
          {{ destination.city }}<span class="text-ink-faint">, {{ destination.country }}</span>
        </h1>
        <p class="text-ink-muted mt-4 leading-relaxed">{{ destination.description }}</p>

        <div class="flex items-center gap-6 mt-6 text-sm text-ink-muted">
          <div class="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#C9A8F5"><path d="M12 2l2.9 6.6L22 9.3l-5 4.9 1.2 7.1L12 17.9l-6.2 3.4L7 14.2 2 9.3l7.1-.7L12 2Z"/></svg>
            {{ destination.rating }} рейтинг тура
          </div>
          <div>{{ destination.region }}</div>
        </div>
      </div>

      <aside class="card-surface p-6 h-max lg:sticky lg:top-28">
        <div class="flex items-baseline gap-2">
          <span class="text-3xl font-semibold text-ink">{{ fmt(destination.priceFrom) }} ₽</span>
          <span v-if="destination.oldPrice" class="text-ink-faint text-sm line-through">{{ fmt(destination.oldPrice) }} ₽</span>
        </div>
        <p class="text-ink-faint text-sm mt-1 mb-4">за человека, тур на 7 ночей</p>
        <InstallmentCalculator :price="destination.priceFrom" />
        <div class="mt-6 pt-6 border-t border-surface-border">
          <BookingForm :destination="destination" />
        </div>
      </aside>
    </div>

    <div class="section mt-20">
      <h2 class="text-2xl font-display font-semibold text-ink mb-1">Отзывы туристов</h2>
      <p class="text-ink-faint text-sm mb-6">{{ reviews.length }} отзывов о поездках в {{ destination.city }}</p>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <article v-for="r in reviews" :key="r.id" class="card-surface p-4">
          <div class="flex items-center gap-3 mb-2.5">
            <div class="w-9 h-9 rounded-full bg-surface-2 border-2 border-black flex items-center justify-center font-semibold text-white text-sm shrink-0">
              {{ initials(r.name) }}
            </div>
            <p class="text-ink font-medium leading-tight">{{ r.name }}</p>
            <span class="ml-auto text-sm shrink-0">{{ '★'.repeat(r.rating) }}</span>
          </div>
          <p class="text-sm text-ink-muted">{{ r.text }}</p>
        </article>
      </div>
    </div>

    <div v-if="similar.length" class="section mt-20">
      <h2 class="text-2xl font-display font-semibold text-ink mb-6">Похожие направления</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <DestinationCard v-for="d in similar" :key="d.id" :destination="d" />
      </div>
    </div>
  </div>

  <div v-else class="pt-48 pb-24 text-center section">
    <h1 class="text-2xl font-display font-semibold text-ink mb-3">Тур не найден</h1>
    <p class="text-ink-muted mb-6">Возможно, ссылка устарела — посмотрите другие направления.</p>
    <a :href="withBase('/destinations')" class="btn-primary">К каталогу</a>
  </div>
</template>
