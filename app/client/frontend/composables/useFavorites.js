import { computed } from 'vue'
import { useFavoritesStore } from '../stores/favorites'

export function useFavorites() {
  const store = useFavoritesStore()
  return {
    ids: computed(() => store.ids),
    isFavorite: (id) => store.isFavorite(id),
    toggle: (id) => store.toggle(id),
    count: computed(() => store.count)
  }
}
