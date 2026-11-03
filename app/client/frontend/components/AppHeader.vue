<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import AppLogo from './AppLogo.vue'
import AuthModal from './AuthModal.vue'
import { useCompare } from '../composables/useCompare.js'
import { useFavorites } from '../composables/useFavorites.js'
import { useAuth } from '../composables/useAuth.js'

const scrolled = ref(false)
const mobileOpen = ref(false)
const authOpen = ref(false)
const { count } = useCompare()
const { count: favoritesCount } = useFavorites()
const { isAuthenticated, user, logout } = useAuth()

function initials(fullName) {
  return (fullName || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase()).join('')
}

function onScroll() { scrolled.value = window.scrollY > 12 }
onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

// маршруты — обычные клиентские ссылки <a> через vue-router (см. nuxt.config.ts, ssr: false), а не одностраничное приложение с клиентским роутингом.
const links = [
  { href: withBase('/'), label: 'Главная' },
  { href: withBase('/destinations'), label: 'Направления' },
  { href: withBase('/map'), label: 'Карта цен' },
  { href: withBase('/about'), label: 'О нас' },
  { href: withBase('/contacts'), label: 'Контакты' }
]
</script>

<template>
  <header
    class="fixed top-0 inset-x-0 z-50 bg-black transition-shadow duration-300"
    :class="scrolled ? 'shadow-[0_2px_10px_rgba(0,0,0,0.4)]' : ''"
  >
    <div class="section flex items-center justify-between h-24">
      <a :href="withBase('/')" class="shrink-0"><AppLogo :size="44" /></a>

      <nav class="hidden lg:flex items-center gap-10">
        <a v-for="l in links" :key="l.label" :href="l.href"
           class="text-base font-bold tracking-wide text-accent-light hover:text-white transition-colors">{{ l.label }}</a>
      </nav>

      <div class="flex items-center gap-3">
        <a :href="withBase('/account')" class="relative hidden sm:flex text-accent-light hover:text-white transition-colors" aria-label="Избранное">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 21s-7.5-4.6-10-9.1C.5 8.6 2 5 5.6 5c2 0 3.4 1 6.4 4 3-3 4.4-4 6.4-4C21.9 5 23.5 8.6 22 11.9 19.5 16.4 12 21 12 21Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
          <span v-if="favoritesCount > 0" class="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-white text-black text-[9px] font-bold flex items-center justify-center">{{ favoritesCount }}</span>
        </a>

        <a :href="withBase('/destinations#compare')" v-if="count > 0" class="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-white bg-surface-2 border-2 border-black rounded-full px-3 py-1.5">
          Сравнение · {{ count }}
        </a>

        <a :href="withBase('/destinations')" class="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-bold border-2 border-black bg-accent-light text-black hover:bg-white transition-colors">Забронировать</a>

        <button v-if="!isAuthenticated" @click="authOpen = true" class="btn-secondary !py-2 !px-3 text-xs sm:text-sm">Войти</button>

        <div v-else class="relative">
          <a :href="withBase('/account')" class="w-10 h-10 rounded-full bg-surface-2 border-2 border-black text-white text-xs font-semibold flex items-center justify-center">
            {{ initials(user?.name) }}
          </a>
        </div>

        <button class="lg:hidden text-accent-light" @click="mobileOpen = !mobileOpen" aria-label="Меню">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" class="lg:hidden bg-surface border-t-2 border-black">
      <div class="section py-4 flex flex-col gap-4">
        <a v-for="l in links" :key="l.label" :href="l.href"
           class="text-base font-bold text-ink-muted hover:text-white">{{ l.label }}</a>
        <a :href="withBase('/account')" class="text-base font-bold text-ink-muted hover:text-white">Избранное / Кабинет</a>
      </div>
    </div>
  </header>

  <AuthModal :open="authOpen" @close="authOpen = false" />
</template>
