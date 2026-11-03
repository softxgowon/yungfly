import { Module, Controller, Get } from '@nestjs/common'
import { DatabaseModule } from './database/database.module'
import { AuthModule } from './auth/auth.module'
import { ToursModule } from './tours/tours.module'
import { HotelsModule } from './hotels/hotels.module'
import { ReviewsModule } from './reviews/reviews.module'
import { BookingsModule } from './bookings/bookings.module'
import { EventsModule } from './events/events.module'

@Controller()
class HealthController {
  @Get('health')
  health() {
    return { status: 'ok', time: new Date().toISOString() }
  }
}

@Module({
  imports: [DatabaseModule, AuthModule, ToursModule, HotelsModule, ReviewsModule, BookingsModule, EventsModule],
  controllers: [HealthController]
})
export class AppModule {}
