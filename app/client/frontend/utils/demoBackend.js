// демо-«бэкенд» для статической публикации на GitHub Pages: там нет ни NestJS, ни PostgreSQL, поэтому регистрация, вход и брони сохраняются в localStorage браузера. включается только флагом NUXT_PUBLIC_DEMO=true, с настоящим бэкендом (docker compose, nginx) не используется.
const USERS_KEY = 'yungfly_demo_users'
const BOOKINGS_KEY = 'yungfly_demo_bookings'

function read(storage, key) {
  try { return JSON.parse(storage.getItem(key)) || [] } catch { return [] }
}
function write(storage, key, value) {
  try { storage.setItem(key, JSON.stringify(value)) } catch { /* приватный режим — работаем без сохранения */ }
}

async function hash(text) {
  const data = new TextEncoder().encode(`yungfly-demo:${text}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('')
}

const uid = () => Math.random().toString(36).slice(2, 10)

export async function demoRegister(storage, { name, email, password }) {
  const users = read(storage, USERS_KEY)
  const mail = String(email).trim().toLowerCase()
  if (users.some(u => u.email === mail)) throw new Error('Пользователь с таким email уже существует')
  const user = { id: uid(), name, email: mail, passwordHash: await hash(password) }
  write(storage, USERS_KEY, [...users, user])
  return { token: `demo.${user.id}`, user: { id: user.id, name: user.name, email: user.email } }
}

export async function demoLogin(storage, { email, password }) {
  const mail = String(email).trim().toLowerCase()
  const user = read(storage, USERS_KEY).find(u => u.email === mail)
  if (!user || user.passwordHash !== await hash(password)) throw new Error('Неверный email или пароль')
  return { token: `demo.${user.id}`, user: { id: user.id, name: user.name, email: user.email } }
}

export function demoCreateBooking(storage, payload, token) {
  const id = `DEMO-${Date.now().toString(36).toUpperCase()}`
  const booking = {
    id,
    userId: token ? token.replace('demo.', '') : null,
    city: payload.city,
    price: payload.price,
    travelerName: payload.travelerName,
    travelerEmail: payload.travelerEmail,
    status: 'confirmed',
    voucherUrl: null,
    created_at: new Date().toISOString()
  }
  write(storage, BOOKINGS_KEY, [booking, ...read(storage, BOOKINGS_KEY)])
  return {
    bookingId: id,
    status: 'confirmed',
    voucherUrl: null,
    note: 'Демо-режим GitHub Pages: бронь сохранена в вашем браузере. PDF-ваучер формирует NestJS-бэкенд — запустите проект через docker compose.'
  }
}

export function demoListBookings(storage, token) {
  if (!token) return []
  const userId = token.replace('demo.', '')
  return read(storage, BOOKINGS_KEY).filter(b => b.userId === userId)
}
