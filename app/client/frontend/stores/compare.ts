import { defineStore } from 'pinia'

export const MAX_COMPARE = 3

export const useCompareStore = defineStore('compare', {
  state: () => ({ ids: [] as string[] }),

  getters: {
    count: (state) => state.ids.length,
    canAddMore: (state) => state.ids.length < MAX_COMPARE
  },

  actions: {
    isSelected(id: string) {
      return this.ids.includes(id)
    },

    // возвращает false, если список сравнения уже заполнен 
    toggle(id: string): boolean {
      if (this.ids.includes(id)) {
        this.ids = this.ids.filter((x) => x !== id)
      } else {
        if (this.ids.length >= MAX_COMPARE) return false
        this.ids = [...this.ids, id]
      }
      return true
    },

    clear() {
      this.ids = []
    }
  }
})
