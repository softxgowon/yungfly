import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets'
import { Server } from 'socket.io'

// простой Socket.IO-шлюз (комнаты/авторизация пока не нужны): фронтенд просто слушает эти два события, чтобы показывать live-уведомления "кто-то только что забронировал / оставил отзыв" и обновлять списки без поллинга.
@WebSocketGateway({
  cors: { origin: process.env.FRONTEND_URL || '*' }
})
export class EventsGateway {
  @WebSocketServer()
  server!: Server

  emitNewBooking(payload: { bookingId: string; city?: string; travelersCount?: number }) {
    this.server?.emit('booking:created', payload)
  }

  emitNewReview(payload: { id: number; destinationSlug: string; authorName: string; rating: number }) {
    this.server?.emit('review:created', payload)
  }
}
