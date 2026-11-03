import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAuthStore } from '../../stores/auth'

describe('useAuthStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('starts signed out', () => {
    const store = useAuthStore()
    expect(store.isAuthenticated).toBe(false)
    expect(store.user).toBeNull()
  })

  it('becomes authenticated once a session is set', () => {
    const store = useAuthStore()
    store.setSession('jwt-token', { id: 'u1', name: 'Ann', email: 'ann@test.com' })

    expect(store.isAuthenticated).toBe(true)
    expect(store.token).toBe('jwt-token')
    expect(store.user).toEqual({ id: 'u1', name: 'Ann', email: 'ann@test.com' })
  })

  it('clears the session on logout', () => {
    const store = useAuthStore()
    store.setSession('jwt-token', { id: 'u1', name: 'Ann', email: 'ann@test.com' })

    store.logout()

    expect(store.isAuthenticated).toBe(false)
    expect(store.token).toBeNull()
    expect(store.user).toBeNull()
  })
})
