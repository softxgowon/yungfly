import { Injectable, NotFoundException } from '@nestjs/common'
import { DatabaseService } from '../database/database.service'
import { VoucherService } from './voucher.service'
import { CreateBookingDto } from './dto-create-booking.dto'
import { EventsGateway } from '../events/events.gateway'

@Injectable()
export class BookingsService {
  constructor(
    private readonly db: DatabaseService,
    private readonly voucher: VoucherService,
    private readonly events: EventsGateway
  ) {}

  async findForUser(userId: string, baseUrl: string) {
    const { rows } = await this.db.query<any>(
      `SELECT b.id, b.price, b.status, b.installment_months, b.voucher_path, b.created_at,
              c.slug AS "destinationId", c.city, c.name AS country, c.image_url AS image
       FROM bookings b
       LEFT JOIN tours t ON t.id = b.tour_id
       LEFT JOIN countries c ON c.id = t.country_id
       WHERE b.user_id = $1
       ORDER BY b.created_at DESC`,
      [userId]
    )
    return rows.map((r) => ({ ...r, voucherUrl: r.voucher_path ? `${baseUrl}${r.voucher_path}` : null }))
  }

  async findOne(id: string) {
    const { rows } = await this.db.query<any>('SELECT * FROM bookings WHERE id = $1', [id])
    if (!rows[0]) throw new NotFoundException('Бронирование не найдено')
    return rows[0]
  }

  async create(dto: CreateBookingDto, userId: string | undefined, baseUrl: string) {
    const tourRes = await this.db.query<any>(
      `SELECT t.id AS tour_id, t.price, c.city, c.name AS country
       FROM tours t JOIN countries c ON c.id = t.country_id
       WHERE c.slug = $1 AND t.is_active = true
       ORDER BY t.price ASC LIMIT 1`,
      [dto.destinationId]
    )
    const tour = tourRes.rows[0]
    const finalPrice = tour?.price ?? dto.price
    if (!finalPrice) throw new NotFoundException('Тур не найден')

    const insert = await this.db.query<{ id: string }>(
      `INSERT INTO bookings
        (user_id, tour_id, hotel_id, traveler_name, traveler_email, travelers_count, price, installment_months, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'confirmed')
       RETURNING id`,
      [
        userId || null,
        tour?.tour_id || null,
        dto.hotelId || null,
        dto.travelerName,
        dto.travelerEmail,
        dto.travelersCount || 1,
        finalPrice,
        dto.installmentMonths || null
      ]
    )
    const bookingId = insert.rows[0].id

    const { relativePath, qrPayload } = await this.voucher.generate({
      bookingId,
      travelerName: dto.travelerName,
      travelerEmail: dto.travelerEmail,
      city: tour?.city || dto.destinationId,
      country: tour?.country,
      price: finalPrice,
      travelersCount: dto.travelersCount,
      installmentMonths: dto.installmentMonths
    })

    await this.db.query('UPDATE bookings SET voucher_path = $1, qr_payload = $2 WHERE id = $3', [relativePath, qrPayload, bookingId])

    this.events.emitNewBooking({ bookingId, city: tour?.city || dto.destinationId, travelersCount: dto.travelersCount })

    return { bookingId, status: 'confirmed', voucherUrl: `${baseUrl}${relativePath}` }
  }
}
