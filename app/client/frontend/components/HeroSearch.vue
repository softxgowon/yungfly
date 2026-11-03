<script setup>
import { ref, computed } from 'vue'
import { destinations } from '../data/destinations.js'
import Hero3D from './Hero3D.vue'

const query = ref('')
const dateFrom = ref('')
const travelers = ref(2)
const budget = ref(150000)
const showSuggestions = ref(false)

const suggestions = computed(() => {
  if (!query.value.trim()) return []
  const q = query.value.toLowerCase()
  return destinations
    .filter(d => d.city.toLowerCase().includes(q) || d.country.toLowerCase().includes(q))
    .slice(0, 5)
})

function pick(d) {
  query.value = `${d.city}, ${d.country}`
  showSuggestions.value = false
}

function onSubmit() {
  const params = new URLSearchParams({ budget: budget.value })
  if (query.value) params.set('q', query.value)
  window.location.href = withBase(`/destinations?${params.toString()}`)
}

const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n)
</script>

<template>
  <section class="relative overflow-hidden pt-40 pb-20 sm:pt-48 sm:pb-28 bg-aurora bg-noise">
    <!-- декоративная траектория полёта -->
    <svg class="absolute inset-0 w-full h-full opacity-40 pointer-events-none" viewBox="0 0 1200 700" preserveAspectRatio="none">
      <path d="M-50,520 C250,420 420,560 620,360 S 980,140 1260,180" stroke="url(#hero-line)" stroke-width="1.5" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/>
      <defs>
        <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#9A67E0" stop-opacity="0"/>
          <stop offset="0.5" stop-color="#C9A8F5" stop-opacity="0.8"/>
          <stop offset="1" stop-color="#CBA0A4" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <circle cx="620" cy="360" r="4" fill="#EDE6F5"/>
    </svg>

    <div class="section relative grid lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-10 items-center">
      <div>
      <p class="eyebrow mb-4">YungFly · туроператор нового поколения</p>
      <h1 class="text-4xl sm:text-6xl font-semibold text-ink max-w-3xl leading-[1.05]">
        Найди своё <span class="text-transparent bg-clip-text bg-gradient-to-r from-accent-light via-accent to-rose italic font-medium bg-black px-2 rounded-lg">идеальное</span> путешествие
      </h1>
      <p class="mt-5 text-ink-muted text-lg max-w-xl">
        12 направлений, честные цены и поддержка 24/7 — от первого поиска до PDF-ваучера с QR-кодом на регистрации.
      </p>

      <!-- виджет поиска -->
      <form @submit.prevent="onSubmit" class="mt-10 card-surface p-3 sm:p-4 max-w-4xl shadow-glow">
        <div class="grid sm:grid-cols-[1.4fr_1fr_0.8fr_auto] gap-3">
          <div class="relative">
            <label class="block text-[11px] uppercase tracking-wide text-ink-faint px-3 pt-1">Куда</label>
            <input
              v-model="query"
              type="text"
              placeholder="Город или страна"
              class="w-full bg-transparent px-3 pb-2 pt-0.5 text-ink placeholder:text-ink-faint focus:outline-none"
              @focus="showSuggestions = true"
              @blur="setTimeout(() => showSuggestions = false, 150)"
            />
            <div v-if="showSuggestions && suggestions.length" class="absolute left-0 right-0 top-full mt-2 bg-surface-2 border border-surface-border rounded-xl overflow-hidden z-20 shadow-xl">
              <button type="button" v-for="d in suggestions" :key="d.id" @mousedown.prevent="pick(d)"
                class="w-full text-left px-4 py-2.5 text-sm text-ink hover:bg-accent-soft flex justify-between">
                <span>{{ d.city }}, {{ d.country }}</span>
                <span class="text-ink-faint">от {{ fmt(d.priceFrom) }} ₽</span>
              </button>
            </div>
          </div>

          <div class="sm:border-l border-black/20">
            <label class="block text-[11px] uppercase tracking-wide text-ink-faint px-3 pt-1">Когда</label>
            <input v-model="dateFrom" type="date" class="w-full bg-transparent px-3 pb-2 pt-0.5 text-ink focus:outline-none [color-scheme:dark]" />
          </div>

          <div class="sm:border-l border-black/20">
            <label class="block text-[11px] uppercase tracking-wide text-ink-faint px-3 pt-1">Туристы</label>
            <select v-model="travelers" class="w-full bg-transparent px-3 pb-2 pt-0.5 text-ink focus:outline-none [color-scheme:dark]">
              <option v-for="n in 6" :key="n" :value="n" class="text-black bg-white">{{ n }} {{ n === 1 ? 'чел.' : 'чел.' }}</option>
            </select>
          </div>

          <button type="submit" class="btn-primary sm:!rounded-xl2 self-stretch px-6">
            Найти тур
          </button>
        </div>

        <div class="px-3 pt-3 mt-1 border-t border-surface-border/70 flex items-center gap-4">
          <label class="text-[11px] uppercase tracking-wide text-ink-faint shrink-0">Бюджет до {{ fmt(budget) }} ₽</label>
          <input v-model.number="budget" type="range" min="60000" max="220000" step="5000"
                 class="w-full accent-accent h-1.5" />
        </div>
      </form>

      <div class="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-muted">
        <div><span class="text-ink font-semibold">12</span> направлений</div>
        <div><span class="text-ink font-semibold">24/7</span> поддержка в поездке</div>
        <div><span class="text-ink font-semibold">98%</span> туристов бронируют снова</div>
      </div>
      </div>

      <div class="h-[240px] sm:h-[340px] lg:h-[440px] order-first lg:order-none -mx-4 sm:mx-0">
        <Hero3D />
      </div>
    </div>
  </section>
</template>
