<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  price: { type: Number, required: true }
})

const open = ref(false)
const months = ref(6)
const options = [3, 6, 12]

const monthly = computed(() => Math.ceil(props.price / months.value / 100) * 100)
const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n)
</script>

<template>
  <div class="text-sm">
    <button type="button" @click.stop="open = !open" class="flex items-center gap-1.5 text-ink hover:opacity-70 transition-opacity font-medium">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M3 10h18M7 15h4M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Или в рассрочку от {{ fmt(Math.ceil(price / 12 / 100) * 100) }} ₽/мес
    </button>

    <div v-if="open" @click.stop class="mt-2 p-3 rounded-lg bg-surface-2 border border-black">
      <div class="flex gap-1.5 mb-2">
        <button v-for="m in options" :key="m" type="button" @click="months = m"
          class="flex-1 rounded-md py-1.5 text-xs font-semibold transition-colors border border-black/40"
          :class="months === m ? 'bg-accent text-white' : 'bg-surface text-ink-muted hover:text-white'">
          {{ m }} мес.
        </button>
      </div>
      <p class="text-ink">
        <span class="text-lg font-semibold">{{ fmt(monthly) }} ₽</span>
        <span class="text-ink-faint">/мес · без переплат</span>
      </p>
    </div>
  </div>
</template>
