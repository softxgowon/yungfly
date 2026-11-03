import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useFavoritesStore } from '../../stores/favorites'

describe('useFavoritesStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('starts empty', () => {
    const store = useFavoritesStore()
    expect(store.count).toBe(0)
    expect(store.isFavorite('tokyo')).toBe(false)
  })

  it('toggling adds and then removes an id', () => {
    const store = useFavoritesStore()

    store.toggle('tokyo')
    expect(store.isFavorite('tokyo')).toBe(true)
    expect(store.count).toBe(1)

    store.toggle('tokyo')
    expect(store.isFavorite('tokyo')).toBe(false)
    expect(store.count).toBe(0)
  })

  it('tracks multiple favorites independently', () => {
    const store = useFavoritesStore()
    store.toggle('tokyo')
    store.toggle('goa')

    expect(store.count).toBe(2)
    expect(store.isFavorite('tokyo')).toBe(true)
    expect(store.isFavorite('goa')).toBe(true)
    expect(store.isFavorite('bali')).toBe(false)
  })
})
