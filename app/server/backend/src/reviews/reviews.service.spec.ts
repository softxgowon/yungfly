import { NotFoundException } from '@nestjs/common'
import { ReviewsService } from './reviews.service'
import { DatabaseService } from '../database/database.service'

describe('ReviewsService', () => {
  let service: ReviewsService
  let db: { query: jest.Mock }

  beforeEach(() => {
    db = { query: jest.fn() }
    service = new ReviewsService(db as unknown as DatabaseService)
  })

  it('rejects a review for an unknown destination', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })
    await expect(service.create({ destinationSlug: 'atlantis', authorName: 'Ann', rating: 5, text: 'great' }))
      .rejects.toBeInstanceOf(NotFoundException)
  })

  it('creates a review and returns its id', async () => {
    db.query
      .mockResolvedValueOnce({ rows: [{ id: 3 }] }) // поиск страны
      .mockResolvedValueOnce({ rows: [{ id: 42 }] }) // вставка

    const result = await service.create({ destinationSlug: 'tokyo', authorName: 'Ann', rating: 5, text: 'great' })

    expect(result).toEqual({ id: 42 })
    expect(db.query.mock.calls[1][1]).toEqual([3, 'Ann', 5, 'great', null])
  })
})
