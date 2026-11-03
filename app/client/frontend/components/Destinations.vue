<script setup>
import { ref, computed, onMounted } from 'vue'
import { destinations } from '../data/destinations.js'
import DestinationCard from './DestinationCard.vue'

const props = defineProps({
  limit: { type: Number, default: null },
  showFilters: { type: Boolean, default: true }
})

const activeRegion = ref('Все')
const search = ref('')
const maxBudget = ref(220000)

onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  if (params.get('q')) search.value = params.get('q')
  if (params.get('budget')) maxBudget.value = Number(params.get('budget')) || maxBudget.value
})

const regions = computed(() => ['Все', ...new Set(destinations.map(d => d.region))])

const filtered = computed(() => {
  let list = destinations
  if (activeRegion.value !== 'Все') list = list.filter(d => d.region === activeRegion.value)
  if (search.value.trim()) {
    const q = search.value.trim().toLowerCase()
    list = list.filter(d => d.city.toLowerCase().includes(q) || d.country.toLowerCase().includes(q))
  }
  list = list.filter(d => d.priceFrom <= maxBudget.value)
  return props.limit ? list.slice(0, props.limit) : list
})

const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n)
</script>

<template>
  <section id="destinations" class="section py-20">
    <div class="mb-8 flex items-end justify-between flex-wrap gap-3">
      <div>
        <p class="eyebrow mb-2">Куда полетим</p>
        <h2 class="text-3xl sm:text-4xl font-semibold text-ink">Наши направления</h2>
      </div>
      <a v-if="limit" :href="withBase('/destinations')" class="btn-secondary text-sm">Смотреть все {{ destinations.length }} →</a>
    </div>

    <div v-if="showFilters" class="flex flex-col sm:flex-row sm:items-center gap-3 mb-8">
      <div class="flex flex-wrap gap-2">
        <button v-for="r in regions" :key="r" @click="activeRegion = r"
          class="px-4 py-1.5 rounded-full text-sm border transition-colors"
          :class="activeRegion === r ? 'bg-accent border-accent text-white' : 'border-surface-border text-ink-muted hover:text-ink hover:border-accent/50'">
          {{ r }}
        </button>
      </div>
      <div class="flex items-center gap-3 sm:ml-auto">
        <input v-model="search" type="text" placeholder="Поиск по городу…"
               class="bg-surface-2 border border-surface-border rounded-lg px-3.5 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 sm:w-44" />
        <label class="text-xs text-ink-faint whitespace-nowrap hidden md:block">до {{ fmt(maxBudget) }} ₽</label>
        <input v-model.number="maxBudget" type="range" min="80000" max="220000" step="5000" class="w-28 accent-accent" />
      </div>
    </div>

    <div v-if="filtered.length" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <DestinationCard v-for="d in filtered" :key="d.id" :destination="d" />
    </div>
    <p v-else class="text-ink-faint text-sm py-10 text-center">Ничего не нашли — измените фильтры.</p>
  </section>
</template>
