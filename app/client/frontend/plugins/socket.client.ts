import { io, type Socket } from 'socket.io-client'
import { createDemoSocket } from '../utils/demoSocket.js'

// единое общее Socket.IO-соединение для всего приложения, подключённое к тому же origin, что и REST API (см. `runtimeConfig.public.apiBase` в nuxt.config.ts и nginx.conf, который проксирует /socket.io/ на Nest-бэкенд).
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  // демо-режим (GitHub Pages): WebSocket-сервера нет, события работают локально внутри вкладки
  if (config.public.demo) {
    return { provide: { socket: createDemoSocket() as unknown as Socket } }
  }

  const socket: Socket = io(config.public.socketBase, {
    transports: ['websocket', 'polling'],
    autoConnect: true
  })

  return {
    provide: { socket }
  }
})
