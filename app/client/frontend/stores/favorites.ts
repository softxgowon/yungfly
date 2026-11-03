import { defineStore } from 'pinia'

const STORAGE_KEY = 'neofly_favorites'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({ ids: [] as string[] }),

  getters: {
    count: (state) => state.ids.length
  },

  actions: {
    hydrate() {
      if (!import.meta.client) return
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        this.ids = raw ? JSON.parse(raw) : []
      } catch {
        this.ids = []
      }
    },

    persist() {
      if (!import.meta.client) return
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.ids))
      } catch {
        // localStorage недоступен — избранное всё равно работает в памяти в рамках этой сессии
      }
    },

    isFavorite(id: string) {
      return this.ids.includes(id)
    },

    toggle(id: string) {
      this.ids = this.ids.includes(id) ? this.ids.filter((x) => x !== id) : [...this.ids, id]
      this.persist()
    }
  }
})
