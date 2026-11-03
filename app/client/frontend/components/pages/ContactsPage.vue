<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')
const sent = ref(false)

function submit() {
  if (!name.value.trim() || !email.value.trim() || !message.value.trim()) return
  // для сообщений с контактной формы пока нет эндпоинта на бэкенде — это подтверждение только на уровне интерфейса. подключите настоящий роут /api/contacts, если нужна реальная доставка сообщений.
  sent.value = true
  name.value = ''
  email.value = ''
  message.value = ''
}
</script>

<template>
  <div class="pt-40 pb-24 section grid lg:grid-cols-2 gap-12">
    <div>
      <p class="eyebrow mb-3">Свяжитесь с нами</p>
      <h1 class="text-3xl sm:text-4xl font-semibold text-ink mb-6">Готовы к новому приключению?</h1>
      <ul class="space-y-3 text-ink-muted">
        <li><a href="mailto:neofly@mail.ru" class="hover:text-white font-medium">neofly@mail.ru</a></li>
        <li><a href="tel:+79094855601" class="hover:text-white font-medium">+7 909 485-56-01</a></li>
        <li>г. Каспийск, ул. Ильяшенко, 2</li>
        <li>Пн-Вс, 09:00-21:00 (МСК)</li>
      </ul>
    </div>

    <form v-if="!sent" @submit.prevent="submit" class="card-surface p-6 flex flex-col gap-3">
      <input v-model="name" type="text" placeholder="Ваше имя" required
             class="bg-white border-2 border-black rounded-lg px-4 py-2.5 text-black placeholder:text-ink-faint focus:outline-none" />
      <input v-model="email" type="email" placeholder="Ваш Email" required
             class="bg-white border-2 border-black rounded-lg px-4 py-2.5 text-black placeholder:text-ink-faint focus:outline-none" />
      <textarea v-model="message" placeholder="Ваше сообщение" rows="4" required
                class="bg-white border-2 border-black rounded-lg px-4 py-2.5 text-black placeholder:text-ink-faint focus:outline-none resize-none"></textarea>
      <button type="submit" class="btn-primary">Отправить</button>
    </form>

    <div v-else class="card-surface p-6 flex items-center justify-center text-center">
      <p class="text-ink">Спасибо! Мы получили ваше сообщение и свяжемся с вами в ближайшее время.</p>
    </div>
  </div>
</template>
