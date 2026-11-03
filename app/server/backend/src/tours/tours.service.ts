import { Injectable, NotFoundException } from '@nestjs/common'
import { DatabaseService } from '../database/database.service'

const SELECT_TOURS = `
  SELECT
    c.slug          AS id,
    c.id            AS country_id,
    c.city,
    c.name          AS country,
    c.region,
    c.lat, c.lon,
    c.image_url     AS image,
    c.description,
    c.rating,
    t.id            AS tour_id,
    t.price         AS "priceFrom",
    t.old_price     AS "oldPrice",
    t.duration_nights,
    t.badge
  FROM countries c
  JOIN tours t ON t.country_id = c.id AND t.is_active = true
  ORDER BY t.price ASC
`

@Injectable()
export class ToursService {
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const { rows } = await this.db.query<any>(SELECT_TOURS)
    return rows.map((r) => ({
      id: r.id,
      tourId: r.tour_id,
      city: r.city,
      country: r.country,
      region: r.region,
      lat: Number(r.lat),
      lon: Number(r.lon),
      image: r.image,
      priceFrom: r.priceFrom,
      oldPrice: r.oldPrice || undefined,
      rating: Number(r.rating),
      description: r.description,
      tags: r.badge ? [r.badge] : []
    }))
  }

  async findOne(tourId: string) {
    const { rows } = await this.db.query<any>(
      `SELECT t.*, c.slug, c.city, c.name AS country, c.description, c.image_url AS image
       FROM tours t JOIN countries c ON c.id = t.country_id
       WHERE t.id = $1`,
      [tourId]
    )
    if (!rows[0]) throw new NotFoundException('Тур не найден')
    return rows[0]
  }
}
