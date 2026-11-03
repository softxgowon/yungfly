<script setup>
import { computed } from 'vue'
import { destinations } from '../data/destinations.js'
import { reviewsFor } from '../data/reviews.js'

// подборка для главной страницы: по одному отзыву от нескольких направлений, чтобы страница оставалась лёгкой. полные 8-15 отзывов по каждому направлению — на /tour/:id.
const featured = ['tokyo', 'dubai', 'paris', 'rome', 'singapore', 'vilnius']

const preview = computed(() =>
  featured.map(id => {
    const d = destinations.find(dest => dest.id === id)
    const r = reviewsFor(id, d.city)[0]
    return { ...r, city: d.city, country: d.country }
  })
)

function initials(name) {
  return name.split(' ')[0]?.[0] || '?'
}
</script>

<template>
  <section id="reviews" class="section py-20">
    <div class="mb-10 flex items-end justify-between flex-wrap gap-3">
      <div>
        <p class="eyebrow mb-2">Реальные истории</p>
        <h2 class="text-3xl sm:text-4xl font-semibold text-ink">Отзывы туристов</h2>
      </div>
      <p class="text-ink-muted text-sm max-w-sm">У каждого направления — от 8 до 15 отзывов. Полный список смотрите на странице тура.</p>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <article v-for="r in preview" :key="r.id" class="card-surface p-5">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-full bg-surface-2 border-2 border-black flex items-center justify-center font-semibold text-white">
            {{ initials(r.name) }}
          </div>
          <div>
            <p class="text-ink font-medium leading-tight">{{ r.name }}</p>
            <p class="text-xs text-ink-faint">{{ r.city }}, {{ r.country }}</p>
          </div>
          <span class="ml-auto text-sm">{{ '★'.repeat(r.rating) }}</span>
        </div>
        <p class="text-sm text-ink-muted">{{ r.text }}</p>
      </article>
    </div>
  </section>
</template>
