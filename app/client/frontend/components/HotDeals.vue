<script setup>
import { computed } from 'vue'
import { destinations } from '../data/destinations.js'
import DestinationCard from './DestinationCard.vue'

// горящие туры/акции: только направления из тарифа "75 000 ₽" (Литва/Латвия/Эстония/Таиланд).
const deals = computed(() => destinations.filter(d => d.priceFrom === 75000))
</script>

<template>
  <section id="deals" class="section py-20">
    <div class="flex items-end justify-between mb-8 flex-wrap gap-3">
      <div>
        <p class="eyebrow mb-2">Ограниченное предложение</p>
        <h2 class="text-3xl sm:text-4xl font-semibold text-ink">Горящие туры и акции</h2>
      </div>
      <p class="text-ink-muted max-w-sm text-sm">Скидки до 30% на подтверждённые вылеты в ближайшие 45 дней. Количество мест ограничено.</p>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <DestinationCard v-for="d in deals" :key="d.id" :destination="d" compact />
    </div>
  </section>
</template>
