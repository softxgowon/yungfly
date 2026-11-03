import { defineStore } from 'pinia'

export interface AuthUser {
  id: string
  name: string
  email: string
}

interface AuthState {
  token: string | null
  user: AuthUser | null
}

const STORAGE_KEY = 'neofly_auth'

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({ token: null, user: null }),

  getters: {
    isAuthenticated: (state) => !!state.token
  },

  actions: {
    // вызывается один раз на клиенте (см. plugins/hydrate.client.ts) для восстановления сессии из localStorage — аналог `load()` из старого useAuth.js.
    hydrate() {
      if (!import.meta.client) return
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (raw) {
          const { token, user } = JSON.parse(raw)
          this.token = token
          this.user = user
        }
      } catch {
        // localStorage недоступен (приватный режим и т.п.) — начинаем неавторизованными
      }
    },

    persist() {
      if (!import.meta.client) return
      try {
        if (this.token) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: this.token, user: this.user }))
        } else {
          localStorage.removeItem(STORAGE_KEY)
        }
      } catch {
        // localStorage недоступен — авторизация всё равно работает в памяти в рамках этой сессии
      }
    },

    setSession(token: string, user: AuthUser) {
      this.token = token
      this.user = user
      this.persist()
    },

    logout() {
      this.token = null
      this.user = null
      this.persist()
    }
  }
})
