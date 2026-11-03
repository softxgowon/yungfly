import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCompareStore, MAX_COMPARE } from '../../stores/compare'

describe('useCompareStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('starts empty and allows adding more', () => {
    const store = useCompareStore()
    expect(store.count).toBe(0)
    expect(store.canAddMore).toBe(true)
  })

  it('adds up to MAX_COMPARE items and then refuses', () => {
    const store = useCompareStore()

    for (let i = 0; i < MAX_COMPARE; i++) {
      expect(store.toggle(`city-${i}`)).toBe(true)
    }
    expect(store.count).toBe(MAX_COMPARE)
    expect(store.canAddMore).toBe(false)

    const accepted = store.toggle('one-too-many')
    expect(accepted).toBe(false)
    expect(store.count).toBe(MAX_COMPARE)
  })

  it('toggling an already-selected id removes it', () => {
    const store = useCompareStore()
    store.toggle('tokyo')
    expect(store.isSelected('tokyo')).toBe(true)

    store.toggle('tokyo')
    expect(store.isSelected('tokyo')).toBe(false)
  })

  it('clear() empties the selection', () => {
    const store = useCompareStore()
    store.toggle('tokyo')
    store.toggle('goa')

    store.clear()

    expect(store.count).toBe(0)
  })
})
