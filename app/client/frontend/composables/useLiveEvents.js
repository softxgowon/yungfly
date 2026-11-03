import { onUnmounted, getCurrentInstance } from 'vue'

// небольшая обёртка над общим Socket.IO-клиентом (plugins/socket.client.ts) для двух событий, которые отправляет Nest-бэкенд: 'booking:created' и 'review:created'. слушатели автоматически снимаются при размонтировании, если вызвано внутри setup() компонента.
function on(event, handler) {
  const { $socket } = useNuxtApp()
  $socket.on(event, handler)
  if (getCurrentInstance()) {
    onUnmounted(() => $socket.off(event, handler))
  }
}

export function useLiveEvents() {
  return {
    onBookingCreated: (handler) => on('booking:created', handler),
    onReviewCreated: (handler) => on('review:created', handler)
  }
}
