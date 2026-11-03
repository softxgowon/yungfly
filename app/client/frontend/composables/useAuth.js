// тонкая обёртка над Pinia
import { computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { demoLogin, demoRegister } from '../utils/demoBackend.js'

const API_BASE = () => useRuntimeConfig().public.apiBase

async function request(path, body) {
  const store = useAuthStore()
  try {
    const data = await $fetch(`${API_BASE()}${path}`, {
      method: 'POST',
      body
    })
    return data
  } catch (err) {
    const message = err?.data?.error || err?.data?.message || 'Бэкенд недоступен. Запустите бэкенд, чтобы включить настоящую авторизацию.'
    throw new Error(message)
  }
}

export function useAuth() {
  const store = useAuthStore()
  const isAuthenticated = computed(() => store.isAuthenticated)
  const user = computed(() => store.user)

  async function login(email, password) {
    if (useRuntimeConfig().public.demo) {
      const data = await demoLogin(localStorage, { email, password })
      store.setSession(data.token, data.user)
      return
    }
    const data = await request('/auth/login', { email, password })
    store.setSession(data.token, data.user)
  }

  async function register(name, email, password) {
    if (useRuntimeConfig().public.demo) {
      const data = await demoRegister(localStorage, { name, email, password })
      store.setSession(data.token, data.user)
      return
    }
    const data = await request('/auth/register', { name, email, password })
    store.setSession(data.token, data.user)
  }

  function logout() {
    store.logout()
  }

  function authHeader() {
    return store.token ? { Authorization: `Bearer ${store.token}` } : {}
  }

  return { isAuthenticated, user, login, register, logout, authHeader }
}
