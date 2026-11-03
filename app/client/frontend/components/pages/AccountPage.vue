<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAuth } from '../../composables/useAuth.js'
import { useFavorites } from '../../composables/useFavorites.js'
import { fetchMyBookings } from '../../composables/useApi.js'
import { destinations } from '../../data/destinations.js'
import DestinationCard from '../DestinationCard.vue'
import AuthModal from '../AuthModal.vue'
import ConfirmDialog from '../ConfirmDialog.vue'
import { useLiveEvents } from '../../composables/useLiveEvents.js'

const { isAuthenticated, user, logout } = useAuth()
const { ids: favoriteIds } = useFavorites()

const favoriteDestinations = computed(() =>
  destinations.filter(d => favoriteIds.value.includes(d.id))
)

const bookings = ref([])
const loadingBookings = ref(false)
const authOpen = ref(false)
const logoutConfirmOpen = ref(false)

function confirmLogout() {
  logoutConfirmOpen.value = false
  logout()
}

async function loadBookings() {
  if (!isAuthenticated.value) return
  loadingBookings.value = true
  bookings.value = await fetchMyBookings()
  loadingBookings.value = false
}

onMounted(loadBookings)

// live-обновление: когда сокет сообщает о новом бронировании (например, подтверждённом только что в другой вкладке), список тихо обновляется, не дожидаясь следующей загрузки страницы. это только обновление данных — без изменений интерфейса/поведения.
const { onBookingCreated } = useLiveEvents()
onBookingCreated(() => loadBookings())

const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n)
const fmtDate = (iso) => new Date(iso).toLocaleDateString('ru-RU')
</script>

<template>
  <div class="pt-40 pb-24 section">
    <div v-if="!isAuthenticated" class="max-w-md mx-auto text-center py-16">
      <p class="eyebrow mb-3">Личный кабинет</p>
      <h1 class="text-2xl font-display font-semibold text-ink mb-3">Войдите, чтобы продолжить</h1>
      <p class="text-ink-muted mb-6">Здесь будут ваши брони, ваучеры и избранные направления.</p>
      <button @click="authOpen = true" class="btn-primary">Войти или зарегистрироваться</button>
      <AuthModal :open="authOpen" @close="authOpen = false" />
    </div>

    <div v-else>
      <div class="flex items-start justify-between flex-wrap gap-3 mb-10">
        <div>
          <p class="eyebrow mb-2">Личный кабинет</p>
          <h1 class="text-3xl font-semibold text-ink mb-1">{{ user?.name }}</h1>
          <p class="text-ink-faint">{{ user?.email }}</p>
        </div>
        <button @click="logoutConfirmOpen = true" class="btn-secondary text-sm">Выйти</button>
      </div>

      <section class="mb-16">
        <h2 class="text-xl font-display font-semibold text-ink mb-5">Мои бронирования</h2>
        <p v-if="loadingBookings" class="text-ink-faint text-sm">Загружаем…</p>
        <p v-else-if="bookings.length === 0" class="text-ink-faint text-sm">
          Пока нет броней — <a :href="withBase('/destinations')" class="text-accent-light hover:underline">выберите тур</a>.
        </p>
        <div v-else class="space-y-3">
          <div v-for="b in bookings" :key="b.id" class="card-surface p-4 flex items-center justify-between flex-wrap gap-3">
            <div>
              <p class="text-ink font-medium">{{ b.city || 'Тур' }}<span v-if="b.country" class="text-ink-faint">, {{ b.country }}</span></p>
              <p class="text-xs text-ink-faint mt-0.5">№{{ b.id }} · {{ fmtDate(b.created_at) }} · {{ fmt(b.price) }} ₽</p>
            </div>
            <a v-if="b.voucherUrl" :href="b.voucherUrl" target="_blank" class="btn-secondary text-sm">Ваучер PDF</a>
          </div>
        </div>
        <p class="text-xs text-ink-faint mt-3">Без запущенного backend/ история броней недоступна — на фронтенде брони не сохраняются.</p>
      </section>

      <section>
        <h2 class="text-xl font-display font-semibold text-ink mb-5">Избранное</h2>
        <p v-if="favoriteDestinations.length === 0" class="text-ink-faint text-sm">
          Пока пусто — нажимайте на сердечко на карточках направлений.
        </p>
        <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <DestinationCard v-for="d in favoriteDestinations" :key="d.id" :destination="d" />
        </div>
      </section>
    </div>

    <ConfirmDialog
      :open="logoutConfirmOpen"
      title="Вы действительно хотите выйти?"
      message="Понадобится снова войти, чтобы увидеть брони и избранное."
      confirm-label="Выйти"
      cancel-label="Отмена"
      @confirm="confirmLogout"
      @cancel="logoutConfirmOpen = false"
    />
  </div>
</template>
