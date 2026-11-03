import { destinations } from './destinations.js'

const PREFIXES = [
  'Гранд', 'Рояль', 'Централ', 'Панорама', 'Ла Плайя', 'Норд', 'Вилла',
  'Атлас', 'Аврора', 'Меридиан', 'Лазурный', 'Резиденс', 'Олимп', 'Юнион'
]
const SUFFIXES = ['Отель', 'Резорт', 'Сьютс', 'Плаза', 'Бутик-отель', 'Палас', 'Тауэрс', 'Лофт']

const AMENITIES_POOL = [
  'Завтрак включён', 'Спа', 'Бассейн', 'Фитнес-центр', 'Консьерж',
  'Трансфер из аэропорта', 'Панорамный вид', 'Ресторан', 'Парковка', 'Пет-френдли'
]

function hashSeed(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h
}

function rng(seed) {
  let s = seed || 1
  return () => {
    s = (s * 1103515245 + 12345) >>> 0
    return (s >>> 8) / 0xFFFFFF
  }
}

function shuffle(arr, rand) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function hotelsFor(destinationId) {
  const destination = destinations.find(d => d.id === destinationId)
  if (!destination) return []

  const rand = rng(hashSeed(destinationId))
  const hasBeach = rand() < 0.4 

  const prefixes = shuffle(PREFIXES, rand)
  const suffixes = shuffle(SUFFIXES, rand)

  const out = []
  for (let i = 0; i < 5; i++) {
    const name = `${prefixes[i]} ${suffixes[i]}`
    const stars = 3 + Math.floor(rand() * 3) 
    const rating = Math.round((4.2 + rand() * 0.7) * 10) / 10 
    const priceFactor = 0.06 + rand() * 0.09 
    const pricePerNight = Math.round((destination.priceFrom * priceFactor) / 100) * 100
    const amenities = shuffle(AMENITIES_POOL, rand).slice(0, 2 + Math.floor(rand() * 3))

    out.push({
      id: `${destinationId}-h${i}`,
      destinationId,
      name,
      image: destination.image || null,
      rating,
      stars,
      beachDistanceM: hasBeach ? 20 + Math.floor(rand() * 1400) : null,
      pricePerNight,
      amenities
    })
  }
  return out
}
