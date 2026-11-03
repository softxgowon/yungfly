import { computed } from 'vue'
import { useCompareStore, MAX_COMPARE } from '../stores/compare'

export function useCompare() {
  const store = useCompareStore()
  return {
    ids: computed(() => store.ids),
    isSelected: (id) => store.isSelected(id),
    toggle: (id) => store.toggle(id),
    clear: () => store.clear(),
    count: computed(() => store.count),
    canAddMore: computed(() => store.canAddMore),
    MAX_COMPARE
  }
}
