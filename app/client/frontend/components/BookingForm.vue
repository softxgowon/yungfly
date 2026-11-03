<script setup>
import { ref, watch } from 'vue'
import { createBooking } from '../composables/useApi.js'
import { useAuth } from '../composables/useAuth.js'

const props = defineProps({
  destination: { type: Object, required: true }
})

const { isAuthenticated, user } = useAuth()

const name = ref(user.value?.name || '')
const email = ref(user.value?.email || '')
const loading = ref(false)
const result = ref(null)
const error = ref('')

watch(() => props.destination?.id, () => {
  result.value = null
  error.value = ''
  loading.value = false
})

async function book() {
  if (!name.value.trim() || !email.value.trim()) {
    error.value = 'Укажите имя и email — они попадут в PDF-ваучер.'
    return
  }
  error.value = ''
  loading.value = true
  try {
    result.value = await createBooking({
      destinationId: props.destination.id,
      city: props.destination.city,
      price: props.destination.priceFrom,
      travelerName: name.value,
      travelerEmail: email.value
    })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <div v-if="!result" class="grid sm:grid-cols-2 gap-3">
      <p v-if="isAuthenticated" class="sm:col-span-2 text-xs text-ink-faint -mb-1">Бронируем на аккаунт {{ user?.email }} — поля можно изменить.</p>
      <input v-model="name" type="text" placeholder="Ваше имя" class="bg-surface-2 border border-surface-border rounded-lg px-4 py-2.5 text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60" />
      <input v-model="email" type="email" placeholder="Email для ваучера" class="bg-surface-2 border border-surface-border rounded-lg px-4 py-2.5 text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60" />
      <button @click="book" :disabled="loading" class="btn-primary sm:col-span-2 disabled:opacity-60">
        {{ loading ? 'Оформляем бронь…' : 'Забронировать и получить PDF-ваучер' }}
      </button>
      <p v-if="error" class="sm:col-span-2 text-rose text-sm">{{ error }}</p>
    </div>

    <div v-else class="rounded-xl border border-accent/40 bg-accent-soft p-5">
      <p class="text-ink font-medium mb-1">Бронирование {{ result.status === 'confirmed' ? 'подтверждено' : 'создано' }} · №{{ result.bookingId }}</p>
      <p class="text-sm text-ink-muted mb-4">{{ result.note || 'Ваучер с QR-кодом для регистрации сформирован и отправлен на почту.' }}</p>
      <a v-if="result.voucherUrl" :href="result.voucherUrl" target="_blank" class="btn-secondary">Скачать PDF-ваучер</a>
      <p v-else class="text-xs text-ink-faint">Запустите backend/ (Node.js + PostgreSQL), чтобы получить настоящий PDF с логотипом и QR-кодом — см. backend/README.</p>
    </div>
  </div>
</template>
