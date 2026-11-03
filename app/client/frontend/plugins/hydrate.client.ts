import { useAuthStore } from '../stores/auth'
import { useFavoritesStore } from '../stores/favorites'

// запускается один раз на клиенте до монтирования приложения, восстанавливая auth и избранное из localStorage — тот же эффект, что и у старых module-level вызовов load() в композаблах, просто вынесено в явный шаг запуска теперь, когда состояние живёт в Pinia-хранилищах.
export default defineNuxtPlugin(() => {
  useAuthStore().hydrate()
  useFavoritesStore().hydrate()
})
