<script setup>
import Features from '../Features.vue'

const stats = [
  { value: '12', label: 'направлений' },
  { value: '2019', label: 'год основания' },
  { value: '24/7', label: 'поддержка в поездке' },
  { value: '98%', label: 'бронируют снова' }
]
</script>

<template>
  <div class="pt-40 pb-10">
    <div class="section max-w-3xl">
      <p class="eyebrow mb-3">О компании</p>
      <h1 class="text-3xl sm:text-4xl font-semibold text-ink mb-6">YungFly — туроператор нового поколения</h1>
      <p class="text-ink-muted leading-relaxed mb-4">
        Мы создаём персонализированные путешествия, которые вдохновляют и меняют взгляд на мир.
        Наша миссия — сделать каждое приключение незабываемым: только проверенные маршруты,
        честные цены и внимание к деталям на каждом шаге — от выбора направления до возвращения домой.
      </p>
      <p class="text-ink-muted leading-relaxed">
        Мы официальный туроператор с полной финансовой и юридической защитой сделки, а наши
        технологии — карта цен, сравнение отелей, рассрочка и мгновенные PDF-ваучеры — экономят
        ваше время на каждом этапе планирования.
      </p>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
        <div v-for="s in stats" :key="s.label" class="card-surface p-5 text-center">
          <p class="text-2xl font-display font-semibold text-white">{{ s.value }}</p>
          <p class="text-xs text-ink-faint mt-1">{{ s.label }}</p>
        </div>
      </div>
    </div>

    <Features />
  </div>
</template>
