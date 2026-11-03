import { HotelsService } from './hotels.service'
import { DatabaseService } from '../database/database.service'

describe('HotelsService', () => {
  let service: HotelsService
  let db: { query: jest.Mock }

  beforeEach(() => {
    db = { query: jest.fn().mockResolvedValue({ rows: [] }) }
    service = new HotelsService(db as unknown as DatabaseService)
  })

  it('queries without a WHERE clause when no destination is given', async () => {
    await service.findAll()
    const [sql, params] = db.query.mock.calls[0]
    expect(sql).not.toMatch(/WHERE/)
    expect(params).toEqual([])
  })

  it('filters by destination slug when provided', async () => {
    await service.findAll('tokyo')
    const [sql, params] = db.query.mock.calls[0]
    expect(sql).toMatch(/WHERE c\.slug = \$1/)
    expect(params).toEqual(['tokyo'])
  })
})
