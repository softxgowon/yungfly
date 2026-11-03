import { NotFoundException } from '@nestjs/common'
import { BookingsService } from './bookings.service'
import { DatabaseService } from '../database/database.service'
import { VoucherService } from './voucher.service'
import { EventsGateway } from '../events/events.gateway'

describe('BookingsService', () => {
  let service: BookingsService
  let db: { query: jest.Mock }
  let voucher: { generate: jest.Mock }
  let events: { emitNewBooking: jest.Mock }

  beforeEach(() => {
    db = { query: jest.fn() }
    voucher = { generate: jest.fn().mockResolvedValue({ relativePath: '/vouchers/b1.pdf', qrPayload: '{}' }) }
    events = { emitNewBooking: jest.fn() }
    service = new BookingsService(
      db as unknown as DatabaseService,
      voucher as unknown as VoucherService,
      events as unknown as EventsGateway
    )
  })

  it('rejects when no tour matches and no fallback price was supplied', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })
    await expect(
      service.create({ destinationId: 'atlantis', travelerName: 'Ann', travelerEmail: 'a@test.com' }, undefined, 'http://api')
    ).rejects.toBeInstanceOf(NotFoundException)
  })

  it('falls back to the supplied price when no active tour is found', async () => {
    db.query
      .mockResolvedValueOnce({ rows: [] }) // тур не найден
      .mockResolvedValueOnce({ rows: [{ id: 'b1' }] }) // вставка
      .mockResolvedValueOnce({ rows: [] }) // обновление пути к ваучеру

    const result = await service.create(
      { destinationId: 'demo-city', travelerName: 'Ann', travelerEmail: 'a@test.com', price: 55000 },
      undefined,
      'http://api'
    )

    expect(result).toEqual({ bookingId: 'b1', status: 'confirmed', voucherUrl: 'http://api/vouchers/b1.pdf' })
    expect(voucher.generate).toHaveBeenCalledWith(expect.objectContaining({ price: 55000, city: 'demo-city' }))
    expect(events.emitNewBooking).toHaveBeenCalledWith(expect.objectContaining({ bookingId: 'b1' }))
  })

  it('prefers the active tour price over a supplied fallback price', async () => {
    db.query
      .mockResolvedValueOnce({ rows: [{ tour_id: 10, price: 120000, city: 'Токио', country: 'Япония' }] })
      .mockResolvedValueOnce({ rows: [{ id: 'b2' }] })
      .mockResolvedValueOnce({ rows: [] })

    await service.create(
      { destinationId: 'tokyo', travelerName: 'Ann', travelerEmail: 'a@test.com', price: 1 },
      'user-1',
      'http://api'
    )

    const insertParams = db.query.mock.calls[1][1]
    expect(insertParams[6]).toBe(120000) // колонка price берёт цену тура, а не резервную
    expect(insertParams[0]).toBe('user-1')
  })

  it('throws NotFoundException for an unknown booking id', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })
    await expect(service.findOne('missing')).rejects.toBeInstanceOf(NotFoundException)
  })
})
