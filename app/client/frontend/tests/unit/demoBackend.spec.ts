import { describe, it, expect, beforeEach } from 'vitest'
import { demoRegister, demoLogin, demoCreateBooking, demoListBookings } from '../../utils/demoBackend.js'
import { createDemoSocket } from '../../utils/demoSocket.js'

function memoryStorage() {
  const data = new Map<string, string>()
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v)
  }
}

describe('demo backend (GitHub Pages)', () => {
  let storage: ReturnType<typeof memoryStorage>
  beforeEach(() => { storage = memoryStorage() })

  it('registers a user and lets them log in again', async () => {
    const reg = await demoRegister(storage, { name: 'Ann', email: 'Ann@Test.com', password: 'secret1' })
    expect(reg.user.email).toBe('ann@test.com')

    const login = await demoLogin(storage, { email: 'ann@test.com', password: 'secret1' })
    expect(login.user.id).toBe(reg.user.id)
  })

  it('rejects duplicate emails and wrong passwords', async () => {
    await demoRegister(storage, { name: 'Ann', email: 'ann@test.com', password: 'secret1' })
    await expect(demoRegister(storage, { name: 'Ann2', email: 'ann@test.com', password: 'x' })).rejects.toThrow('уже существует')
    await expect(demoLogin(storage, { email: 'ann@test.com', password: 'wrong' })).rejects.toThrow('Неверный')
  })

  it('stores bookings per user', async () => {
    const a = await demoRegister(storage, { name: 'A', email: 'a@test.com', password: 'p' })
    const b = await demoRegister(storage, { name: 'B', email: 'b@test.com', password: 'p' })
    const payload = { city: 'Токио', price: 150000, travelerName: 'A', travelerEmail: 'a@test.com' }

    const res = demoCreateBooking(storage, payload, a.token)
    expect(res.status).toBe('confirmed')

    expect(demoListBookings(storage, a.token)).toHaveLength(1)
    expect(demoListBookings(storage, b.token)).toHaveLength(0)
    expect(demoListBookings(storage, undefined)).toEqual([])
  })
})

describe('demo socket', () => {
  it('delivers events to subscribed handlers until they are removed', () => {
    const socket = createDemoSocket()
    const seen: unknown[] = []
    const handler = (p: unknown) => seen.push(p)

    socket.on('booking:created', handler)
    socket.emit('booking:created', { bookingId: '1' })
    socket.off('booking:created', handler)
    socket.emit('booking:created', { bookingId: '2' })

    expect(seen).toEqual([{ bookingId: '1' }])
  })
})
