<script setup>
const features = [
  {
    title: 'Гарантия лучшей цены',
    text: 'Найдёте дешевле в течение 24 часов — вернём разницу или предложим равноценную альтернативу.',
    icon: 'price'
  },
  {
    title: '24/7 поддержка в путешествии',
    text: 'Личный менеджер на связи в мессенджерах весь тур — от вылета до возвращения домой.',
    icon: 'support'
  },
  {
    title: 'Официальный туроператор',
    text: 'Реестр туроператоров РФ, финансовое обеспечение и полная юридическая защита сделки.',
    icon: 'shield'
  }
]
</script>

<template>
  <section class="section py-20">
    <div class="mb-10">
      <p class="eyebrow mb-2">Почему YungFly</p>
      <h2 class="text-3xl sm:text-4xl font-semibold text-ink">Преимущества компании</h2>
    </div>

    <div class="grid sm:grid-cols-3 gap-5">
      <div v-for="f in features" :key="f.title" class="card-surface p-6 hover:border-accent/40 transition-colors">
        <div class="w-12 h-12 rounded-xl bg-black flex items-center justify-center mb-5">
          <svg v-if="f.icon === 'price'" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" stroke="#FFFFFF" stroke-width="1.6"/><path d="M12 8v8M9.5 10.5c0-1 1-1.8 2.5-1.8s2.5.7 2.5 1.7c0 2.3-5 1.4-5 3.7 0 1 1.1 1.7 2.5 1.7s2.5-.7 2.5-1.7" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/></svg>
          <svg v-else-if="f.icon === 'support'" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 13a8 8 0 0 1 16 0" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/><rect x="3" y="13" width="4" height="6" rx="1.5" stroke="#FFFFFF" stroke-width="1.6"/><rect x="17" y="13" width="4" height="6" rx="1.5" stroke="#FFFFFF" stroke-width="1.6"/><path d="M19 19v1a3 3 0 0 1-3 3h-3" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/></svg>
          <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3Z" stroke="#FFFFFF" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <h3 class="text-lg font-display font-semibold text-ink mb-2">{{ f.title }}</h3>
        <p class="text-sm text-ink-muted">{{ f.text }}</p>
      </div>
    </div>
  </section>
</template>
