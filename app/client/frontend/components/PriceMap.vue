<script setup>
import { ref, computed, onMounted } from 'vue'
import { destinations } from '../data/destinations.js'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'

function open(p) { window.location.href = withBase(`/tour?id=${p.id}`) }

const view = ref('map') // 'map' | 'list'
const hovered = ref(null)
const maxBudget = ref(220000)
const query = ref('')

const BANDS = [
  { id: 'low', label: 'до 100 000 ₽', color: '#7FE0C9', test: (p) => p <= 100000 },
  { id: 'mid', label: '100 000 – 160 000 ₽', color: '#C9A8F5', test: (p) => p > 100000 && p <= 160000 },
  { id: 'high', label: 'от 160 000 ₽', color: '#CBA0A4', test: (p) => p > 160000 }
]
const activeBands = ref(new Set(BANDS.map(b => b.id)))
function toggleBand(id) {
  const next = new Set(activeBands.value)
  if (next.has(id)) {
    if (next.size === 1) return // оставляем видимым хотя бы один диапазон цен
    next.delete(id)
  } else {
    next.add(id)
  }
  activeBands.value = next
}

function bandFor(price) {
  return BANDS.find(b => b.test(price)) || BANDS[BANDS.length - 1]
}

// настоящая картографическая основа: границы стран Natural Earth 1:110m (набор данных в общественном достоянии, отдаётся как TopoJSON через CDN jsDelivr — те же данные, что используются в большинстве стандартных примеров карт на D3). загружается на клиенте, поэтому для отображения карты посетителю всё ещё нужен доступ к сети.
const WORLD_TOPOLOGY_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'
const WIDTH = 960
const HEIGHT = 500

const countryPaths = ref([])
const mapReady = ref(false)
const mapError = ref(false)
const hub = ref({ x: 0, y: 0 })
let projectionFn = null

const HUB = { lat: 55.75, lon: 37.62 } // Москва — точка вылета

// числовые коды ISO 3166-1 для наших направлений — используются только чтобы подсветить эти страны на базовой карте и выделить их. (пропущенный/неверный id здесь просто уберёт подсветку для этой одной страны — больше ни на что не влияет.)
const DESTINATION_ISO = new Set([
  '392', '410', '250', '528', '208', '578', '752', '840', '784', '032',
  '352', '246', '440', '428', '233', '372', '442', '470', '702', '764',
  '458', '040', '380', '484', '643'
])

onMounted(async () => {
  try {
    const res = await fetch(WORLD_TOPOLOGY_URL)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const topology = await res.json()
    const geo = feature(topology, topology.objects.countries)

    const projection = geoNaturalEarth1().fitSize([WIDTH, HEIGHT], geo)
    projectionFn = projection
    const pathGen = geoPath(projection)

    countryPaths.value = geo.features.map(f => ({
      id: String(f.id),
      d: pathGen(f),
      isDestination: DESTINATION_ISO.has(String(f.id))
    }))

    const hubXY = projection([HUB.lon, HUB.lat])
    if (hubXY) hub.value = { x: hubXY[0], y: hubXY[1] }

    mapReady.value = true
  } catch (err) {
    console.error('World map failed to load:', err)
    mapError.value = true
  }
})

// подписи сдвигаются в один из нескольких слотов вокруг метки, чтобы не перекрывать соседей (в одной только Европе — 15+ наших направлений на небольшой площади) — но сама метка всегда остаётся в своей истинной спроецированной координате, поэтому города никогда не выглядят "переместившимися" не туда.
const LABEL_SLOTS = [
  [0, 12], [0, -12], [34, 4], [-34, 4], [34, -14], [-34, -14],
  [54, 12], [-54, 12], [0, 26], [0, -26]
]

function placeLabels(pts) {
  const minDx = 40
  const minDy = 13
  const placed = []

  return pts.map((p) => {
    let slot = LABEL_SLOTS[0]
    for (const candidate of LABEL_SLOTS) {
      const lx = p.x + candidate[0]
      const ly = p.y + candidate[1]
      const collides = placed.some((q) => Math.abs(q.x - lx) < minDx && Math.abs(q.y - ly) < minDy)
      if (!collides) { slot = candidate; break }
    }
    placed.push({ x: p.x + slot[0], y: p.y + slot[1] })
    return { ...p, labelDx: slot[0], labelDy: slot[1] }
  })
}

const points = computed(() => {
  if (!mapReady.value || !projectionFn) return []
  const raw = destinations
    .filter(d => d.priceFrom <= maxBudget.value)
    .filter(d => activeBands.value.has(bandFor(d.priceFrom).id))
    .filter(d => !query.value.trim() || `${d.city} ${d.country}`.toLowerCase().includes(query.value.trim().toLowerCase()))
    .map(d => {
      const xy = projectionFn([d.lon, d.lat]) || [WIDTH / 2, HEIGHT / 2]
      return { ...d, x: xy[0], y: xy[1], color: bandFor(d.priceFrom).color }
    })
  return placeLabels(raw)
})

// вспомогательные функции для перевода в проценты HTML-оверлея меток/подписей — точны, пока соотношение сторон контейнера точно соответствует WIDTH:HEIGHT (задано инлайново ниже), поэтому SVG внутри него никогда не получает "чёрные полосы".
const pct = (v, total) => (v / total) * 100

const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n)

function curve(x1, y1, x2, y2) {
  const mx = (x1 + x2) / 2
  const my = Math.min(y1, y2) - 28
  return `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`
}
</script>

<template>
  <section id="map" class="section py-20">
    <div class="flex items-end justify-between mb-8 flex-wrap gap-4">
      <div>
        <p class="eyebrow mb-2">Куда хватит бюджета</p>
        <h1 class="text-3xl sm:text-4xl font-semibold text-ink">Карта цен по миру</h1>
      </div>

      <div class="flex items-center gap-1 bg-surface-2 border border-surface-border rounded-full p-1">
        <button @click="view = 'map'" class="px-4 py-1.5 rounded-full text-sm transition-colors" :class="view === 'map' ? 'bg-accent text-white' : 'text-ink-muted'">Карта</button>
        <button @click="view = 'list'" class="px-4 py-1.5 rounded-full text-sm transition-colors" :class="view === 'list' ? 'bg-accent text-white' : 'text-ink-muted'">Список</button>
      </div>
    </div>

    <div class="card-surface p-5 sm:p-6">
      <div class="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
        <div class="flex items-center gap-4 flex-1">
          <label class="text-sm text-ink-muted shrink-0">Бюджет до <span class="text-ink font-semibold">{{ fmt(maxBudget) }} ₽</span></label>
          <input v-model.number="maxBudget" type="range" min="75000" max="220000" step="5000" class="w-full accent-accent" />
        </div>
        <input
          v-model="query" type="text" placeholder="Найти город…"
          class="bg-surface-2 border border-surface-border rounded-lg px-3.5 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 sm:w-48"
        />
      </div>

      <!-- вид карты -->
      <div
        v-if="view === 'map'"
        class="relative w-full rounded-xl overflow-hidden bg-bg-soft border border-surface-border"
        style="aspect-ratio: 960 / 500"
      >
        <p v-if="mapError" class="absolute inset-0 flex items-center justify-center text-center text-sm text-ink-faint px-8">
          Не удалось загрузить карту мира (нет соединения с CDN). Переключитесь на «Список» — цены и направления там доступны как обычно.
        </p>
        <p v-else-if="!mapReady" class="absolute inset-0 flex items-center justify-center text-sm text-ink-faint">
          Загружаем карту…
        </p>

        <template v-else>
          <svg class="absolute inset-0 w-full h-full" :viewBox="`0 0 ${WIDTH} ${HEIGHT}`" preserveAspectRatio="xMidYMid meet">
            <!-- реальные контуры стран, Natural Earth 1:110m -->
            <g>
              <path
                v-for="c in countryPaths" :key="c.id" :d="c.d"
                :fill="c.isDestination ? '#4A4650' : '#38373C'"
                stroke="#000000" stroke-width="0.6"
              />
            </g>

            <!-- маршруты перелётов -->
            <path v-for="p in points" :key="'route-'+p.id"
                  :d="curve(hub.x, hub.y, p.x, p.y)"
                  fill="none" :stroke="p.color" stroke-width="1" opacity="0.5" stroke-dasharray="3 3" />
            <circle :cx="hub.x" :cy="hub.y" r="4" fill="#F4EFF9" />
            <circle :cx="hub.x" :cy="hub.y" r="7.5" fill="none" stroke="#F4EFF9" stroke-width="1" opacity="0.5" />
          </svg>

          <div class="absolute -translate-x-1/2 text-[10px] text-ink-faint whitespace-nowrap"
               :style="{ left: pct(hub.x, WIDTH) + '%', top: pct(hub.y, HEIGHT) + '%', marginTop: '10px' }">Москва · вылет</div>

          <!-- метки + всегда видимые подписи (HTML-оверлей для чёткого текста/hover) -->
          <template v-for="p in points" :key="p.id">
            <button
              type="button"
              class="absolute -translate-x-1/2 -translate-y-1/2 group"
              :style="{ left: pct(p.x, WIDTH) + '%', top: pct(p.y, HEIGHT) + '%' }"
              @mouseenter="hovered = p.id" @mouseleave="hovered = null"
              @click="open(p)"
            >
              <span class="relative flex items-center justify-center">
                <span class="absolute rounded-full animate-ping-slow" :style="{ width: '9px', height: '9px', background: p.color, opacity: 0.5 }"></span>
                <span class="relative block rounded-full ring-2 ring-bg-soft transition-transform group-hover:scale-125"
                      :style="{ width: '9px', height: '9px', background: p.color }"></span>
              </span>
              <div v-if="hovered === p.id"
                   class="absolute z-10 left-1/2 -translate-x-1/2 bottom-full mb-4 w-max px-3 py-2 rounded-lg bg-surface-2 border border-surface-border text-left shadow-xl">
                <p class="text-xs font-semibold text-ink">{{ p.city }}</p>
                <p class="text-[11px] text-ink-muted">от {{ fmt(p.priceFrom) }} ₽</p>
              </div>
            </button>

            <span
              class="absolute -translate-x-1/2 -translate-y-1/2 text-[9px] font-medium text-ink whitespace-nowrap bg-bg-soft/80 px-1 rounded pointer-events-none"
              :style="{ left: pct(p.x + p.labelDx, WIDTH) + '%', top: pct(p.y + p.labelDy, HEIGHT) + '%' }"
            >{{ p.city }}</span>
          </template>

          <p v-if="points.length === 0" class="absolute inset-0 flex items-center justify-center text-sm text-ink-faint bg-bg-soft/90">
            Ничего не нашли — измените бюджет, фильтры или запрос
          </p>
        </template>
      </div>

      <!-- вид списком -->
      <ul v-else class="divide-y divide-surface-border">
        <li v-for="p in points" :key="p.id" class="flex items-center justify-between py-3 cursor-pointer hover:px-2 transition-all" @click="open(p)">
          <div class="flex items-center gap-3">
            <span class="w-2.5 h-2.5 rounded-full" :style="{ background: p.color }"></span>
            <span class="text-ink">{{ p.city }}</span>
            <span class="text-ink-faint text-sm">{{ p.country }}</span>
          </div>
          <span class="text-ink font-semibold">{{ fmt(p.priceFrom) }} ₽</span>
        </li>
        <li v-if="points.length === 0" class="py-6 text-center text-sm text-ink-faint">Ничего не нашли — измените бюджет, фильтры или запрос</li>
      </ul>

      <div class="flex flex-wrap gap-2 mt-6">
        <button
          v-for="b in BANDS" :key="b.id" type="button" @click="toggleBand(b.id)"
          class="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border transition-colors"
          :class="activeBands.has(b.id) ? 'border-surface-border text-ink-muted' : 'border-surface-border/40 text-ink-faint/50 line-through'"
        >
          <span class="w-2 h-2 rounded-full" :style="{ background: b.color }"></span>{{ b.label }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes ping-slow {
  0% { transform: scale(1); opacity: 0.5; }
  75%, 100% { transform: scale(2.4); opacity: 0; }
}
.animate-ping-slow {
  animation: ping-slow 2.2s cubic-bezier(0, 0, 0.2, 1) infinite;
}
</style>
