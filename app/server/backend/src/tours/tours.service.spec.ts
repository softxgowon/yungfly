import { NotFoundException } from '@nestjs/common'
import { ToursService } from './tours.service'
import { DatabaseService } from '../database/database.service'

describe('ToursService', () => {
  let service: ToursService
  let db: { query: jest.Mock }

  beforeEach(() => {
    db = { query: jest.fn() }
    service = new ToursService(db as unknown as DatabaseService)
  })

  it('shapes each row into the frontend tour card format', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{
        id: 'tokyo', country_id: 1, city: 'Токио', country: 'Япония', region: 'Азия',
        lat: '35.6800', lon: '139.7700', image: 'tokyo.jpg', description: 'desc',
        rating: '4.8', tour_id: 10, priceFrom: 120000, oldPrice: 150000,
        duration_nights: 7, badge: 'Хит продаж'
      }]
    })

    const result = await service.findAll()

    expect(result).toEqual([{
      id: 'tokyo', tourId: 10, city: 'Токио', country: 'Япония', region: 'Азия',
      lat: 35.68, lon: 139.77, image: 'tokyo.jpg', priceFrom: 120000, oldPrice: 150000,
      rating: 4.8, description: 'desc', tags: ['Хит продаж']
    }])
  })

  it('omits oldPrice and tags when absent', async () => {
    db.query.mockResolvedValueOnce({
      rows: [{
        id: 'goa', country_id: 2, city: 'Гоа', country: 'Индия', region: 'Азия',
        lat: '15.3', lon: '74.0', image: 'goa.jpg', description: 'desc',
        rating: '4.2', tour_id: 11, priceFrom: 80000, oldPrice: null,
        duration_nights: 10, badge: null
      }]
    })

    const [tour] = await service.findAll()

    expect(tour.oldPrice).toBeUndefined()
    expect(tour.tags).toEqual([])
  })

  it('throws NotFoundException when a tour id does not exist', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })
    await expect(service.findOne('999')).rejects.toBeInstanceOf(NotFoundException)
  })

  it('returns the raw row for an existing tour', async () => {
    const row = { id: 10, slug: 'tokyo', city: 'Токио' }
    db.query.mockResolvedValueOnce({ rows: [row] })
    await expect(service.findOne('10')).resolves.toEqual(row)
  })
})
