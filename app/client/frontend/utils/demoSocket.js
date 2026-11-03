// локальная замена Socket.IO-клиента для демо-режима (GitHub Pages): тот же интерфейс on/off/emit, но события ходят только внутри вкладки — сервера с WebSocket там нет.
export function createDemoSocket() {
  const handlers = new Map()
  return {
    connected: false,
    on(event, fn) {
      if (!handlers.has(event)) handlers.set(event, new Set())
      handlers.get(event).add(fn)
    },
    off(event, fn) { handlers.get(event)?.delete(fn) },
    emit(event, payload) { handlers.get(event)?.forEach(fn => fn(payload)) }
  }
}
