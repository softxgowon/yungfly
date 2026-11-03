import { Module } from '@nestjs/common'
import { BookingsController } from './bookings.controller'
import { BookingsService } from './bookings.service'
import { VoucherService } from './voucher.service'
import { AuthModule } from '../auth/auth.module'
import { EventsModule } from '../events/events.module'

@Module({
  imports: [AuthModule, EventsModule],
  controllers: [BookingsController],
  providers: [BookingsService, VoucherService]
})
export class BookingsModule {}
