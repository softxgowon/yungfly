import { destinations } from '../data/destinations.js'
import { useAuth } from './useAuth.js'
import { demoCreateBooking, demoListBookings } from '../utils/demoBackend.js'

// демо-режим (GitHub Pages): сервера нет, всё хранится в localStorage — см. utils/demoBackend.js
const isDemo = () => !!useRuntimeConfig().public.demo

async function tryFetch(path, options) {
  if (isDemo()) return null
  const apiBase = useRuntimeConfig().public.apiBase
  try {
    return await $fetch(`${apiBase}${path}`, options)
  } catch (err) {
    return null // бэкенд не запущен — вызывающий код переходит на мок-данные
  }
}

export async function fetchDestinations() {
  const remote = await tryFetch('/tours')
  return remote ?? destinations
}

// создаёт бронирование на бэкенде, который генерирует PDF-ваучер (см. backend-nest/src/bookings/voucher.service.ts) и возвращает ссылку на скачивание. при недоступности бэкенда возвращает имитацию ответа, чтобы интерфейс оставался демонстрируемым офлайн.
export async function createBooking(payload) {
  const { authHeader } = useAuth()
  if (isDemo()) {
    const token = authHeader().Authorization?.replace('Bearer ', '')
    const result = demoCreateBooking(localStorage, payload, token)
    useNuxtApp().$socket.emit('booking:created', { bookingId: result.bookingId, city: payload.city })
    return result
  }
  const remote = await tryFetch('/bookings', {
    method: 'POST',
    headers: authHeader(),
    body: payload
  })
  if (remote) return remote

  return {
    bookingId: `DEMO-${Date.now().toString(36).toUpperCase()}`,
    status: 'confirmed_demo',
    voucherUrl: null,
    note: 'Бэкенд не запущен — это демо-ответ на фронтенде. Запустите backend-nest/, чтобы получить настоящий PDF-ваучер.'
  }
}

// получает историю бронирований текущего пользователя для страницы аккаунта. требует авторизованной сессии; возвращает [], если бэкенд/авторизация недоступны.
export async function fetchMyBookings() {
  const { authHeader, isAuthenticated } = useAuth()
  if (!isAuthenticated.value) return []
  if (isDemo()) return demoListBookings(localStorage, authHeader().Authorization?.replace('Bearer ', ''))
  const remote = await tryFetch('/bookings', { headers: authHeader() })
  return remote ?? []
}
