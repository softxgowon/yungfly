<script setup>
import { ref } from 'vue'
import { useAuth } from '../composables/useAuth.js'

const props = defineProps({
  open: { type: Boolean, default: false }
})
const emit = defineEmits(['close'])

const { login, register } = useAuth()

const mode = ref('login') // 'login' | 'register'
const name = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

function reset() {
  name.value = ''
  email.value = ''
  password.value = ''
  error.value = ''
  loading.value = false
}

function close() {
  reset()
  mode.value = 'login'
  emit('close')
}

async function submit() {
  error.value = ''
  if (!email.value.trim() || !password.value.trim() || (mode.value === 'register' && !name.value.trim())) {
    error.value = 'Заполните все поля'
    return
  }
  loading.value = true
  try {
    if (mode.value === 'login') {
      await login(email.value, password.value)
    } else {
      await register(name.value, email.value, password.value)
    }
    close()
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-[70] flex items-center justify-center p-4">
    <div class="absolute inset-0 bg-black/70 backdrop-blur-sm" @click="close"></div>

    <div class="relative w-full max-w-sm bg-surface border border-surface-border rounded-2xl p-6">
      <button @click="close" class="absolute top-4 right-4 text-ink-faint hover:text-ink">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
      </button>

      <div class="flex items-center gap-1 bg-surface-2 border border-surface-border rounded-full p-1 mb-6 w-max">
        <button @click="mode = 'login'; error = ''" class="px-4 py-1.5 rounded-full text-sm transition-colors" :class="mode === 'login' ? 'bg-accent text-white' : 'text-ink-muted'">Вход</button>
        <button @click="mode = 'register'; error = ''" class="px-4 py-1.5 rounded-full text-sm transition-colors" :class="mode === 'register' ? 'bg-accent text-white' : 'text-ink-muted'">Регистрация</button>
      </div>

      <h3 class="text-xl font-display font-semibold text-ink mb-1">
        {{ mode === 'login' ? 'С возвращением' : 'Создать аккаунт' }}
      </h3>
      <p class="text-sm text-ink-muted mb-5">
        {{ mode === 'login' ? 'Войдите, чтобы видеть свои брони и ваучеры.' : 'Понадобится для сохранения ваших туров и ваучеров.' }}
      </p>

      <form @submit.prevent="submit" class="flex flex-col gap-3">
        <input v-if="mode === 'register'" v-model="name" type="text" placeholder="Ваше имя"
               class="bg-surface-2 border border-surface-border rounded-lg px-4 py-2.5 text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60" />
        <input v-model="email" type="email" placeholder="Email"
               class="bg-surface-2 border border-surface-border rounded-lg px-4 py-2.5 text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60" />
        <input v-model="password" type="password" placeholder="Пароль"
               class="bg-surface-2 border border-surface-border rounded-lg px-4 py-2.5 text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60" />

        <p v-if="error" class="text-rose text-sm">{{ error }}</p>

        <button type="submit" :disabled="loading" class="btn-primary mt-1 disabled:opacity-60">
          {{ loading ? 'Секунду…' : mode === 'login' ? 'Войти' : 'Зарегистрироваться' }}
        </button>
      </form>

      <p class="text-xs text-ink-faint mt-4">
        Работает при запущенном backend/ (см. README). Без бэкенда авторизация вернёт понятную ошибку — остальной сайт при этом продолжает работать в демо-режиме.
      </p>
    </div>
  </div>
</template>
