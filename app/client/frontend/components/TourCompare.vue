<script setup>
import { ref, computed } from 'vue'
import { destinations } from '../data/destinations.js'
import { hotelsFor } from '../data/hotels.js'
import { useCompare } from '../composables/useCompare.js'

const citySearch = ref('')
const compareDestinations = computed(() =>
  citySearch.value.trim()
    ? destinations.filter(d => d.city.toLowerCase().includes(citySearch.value.trim().toLowerCase()))
    : destinations
)
const activeDestination = ref(destinations[0]?.id)
const { isSelected, toggle, clear, MAX_COMPARE } = useCompare()

const list = computed(() => hotelsFor(activeDestination.value))
const selected = computed(() => list.value.filter(h => isSelected(h.id)))
const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n)

function switchDestination(id) {
  activeDestination.value = id
  clear()
}
</script>

<template>
  <section id="compare" class="section py-20">
    <div class="mb-8">
      <p class="eyebrow mb-2">До 3 отелей одновременно</p>
      <h2 class="text-3xl sm:text-4xl font-semibold text-ink">Сравнение отелей</h2>
      <p class="text-ink-muted mt-2 max-w-xl text-sm">Выберите направление и отметьте до {{ MAX_COMPARE }} отелей — сравним расстояние до пляжа, рейтинг и услуги в одной таблице.</p>
    </div>

    <div class="flex items-center gap-3 mb-4">
      <input
        v-model="citySearch" type="text" placeholder="Найти город…"
        class="bg-surface-2 border border-black rounded-lg px-3.5 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none sm:w-56"
      />
      <span class="text-xs text-ink-faint">{{ compareDestinations.length }} направлений</span>
    </div>

    <div class="flex flex-wrap gap-2 mb-6">
      <button v-for="d in compareDestinations" :key="d.id" @click="switchDestination(d.id)"
        class="px-4 py-1.5 rounded-full text-sm border transition-colors"
        :class="activeDestination === d.id ? 'bg-accent border-accent text-white' : 'border-surface-border text-ink-muted hover:text-ink hover:border-accent/50'">
        {{ d.city }}
      </button>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      <label v-for="h in list" :key="h.id"
        class="card-surface p-4 flex gap-3 cursor-pointer transition-colors"
        :class="isSelected(h.id) ? 'border-accent' : ''">
        <input type="checkbox" class="sr-only" :checked="isSelected(h.id)" @change="toggle(h.id)" />
        <img v-if="h.image" :src="h.image" class="w-16 h-16 rounded-lg object-cover shrink-0" :alt="h.name" />
        <div class="w-16 h-16 rounded-lg shrink-0 bg-gradient-to-br from-accent-dark to-rose-dark" v-else></div>
        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <span class="text-ink font-medium truncate">{{ h.name }}</span>
            <span class="w-4 h-4 rounded border shrink-0" :class="isSelected(h.id) ? 'bg-accent border-accent' : 'border-surface-border'"></span>
          </div>
          <p class="text-xs text-ink-faint mt-0.5">{{ '★'.repeat(h.stars) }} · {{ h.rating }}</p>
          <p class="text-sm text-ink-muted mt-1">{{ fmt(h.pricePerNight) }} ₽/ночь</p>
        </div>
      </label>
    </div>

    <p v-if="selected.length < 2" class="text-sm text-ink-faint">Отметьте минимум 2 отеля, чтобы увидеть таблицу сравнения.</p>

    <div v-else class="overflow-x-auto card-surface">
      <table class="w-full text-sm min-w-[560px]">
        <thead>
          <tr class="border-b border-surface-border">
            <th class="text-left p-4 text-ink-faint font-normal w-40">Параметр</th>
            <th v-for="h in selected" :key="h.id" class="text-left p-4 text-ink font-semibold">{{ h.name }}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-surface-border">
          <tr>
            <td class="p-4 text-ink-faint">Цена / ночь</td>
            <td v-for="h in selected" :key="h.id" class="p-4 text-ink font-medium">{{ fmt(h.pricePerNight) }} ₽</td>
          </tr>
          <tr>
            <td class="p-4 text-ink-faint">Рейтинг</td>
            <td v-for="h in selected" :key="h.id" class="p-4 text-ink">{{ h.rating }} / 5 · {{ '★'.repeat(h.stars) }}</td>
          </tr>
          <tr>
            <td class="p-4 text-ink-faint">До пляжа</td>
            <td v-for="h in selected" :key="h.id" class="p-4 text-ink">{{ h.beachDistanceM ? h.beachDistanceM + ' м' : '—' }}</td>
          </tr>
          <tr>
            <td class="p-4 text-ink-faint align-top">Услуги</td>
            <td v-for="h in selected" :key="h.id" class="p-4">
              <span v-for="a in h.amenities" :key="a" class="inline-block badge bg-surface-2 text-ink-muted mr-1.5 mb-1.5">{{ a }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
