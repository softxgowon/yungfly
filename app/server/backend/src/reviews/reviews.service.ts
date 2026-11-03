import { Injectable, NotFoundException } from '@nestjs/common'
import { DatabaseService } from '../database/database.service'
import { CreateReviewDto } from './dto-create-review.dto'

@Injectable()
export class ReviewsService {
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const { rows } = await this.db.query<any>(
      `SELECT r.id, c.slug AS "destinationId", r.author_name AS name,
              r.rating, r.text, r.photo_url AS photo, r.created_at
       FROM reviews r JOIN countries c ON c.id = r.country_id
       ORDER BY r.created_at DESC`
    )
    return rows
  }

  async create(dto: CreateReviewDto) {
    const country = await this.db.query<{ id: number }>('SELECT id FROM countries WHERE slug = $1', [dto.destinationSlug])
    if (!country.rows[0]) throw new NotFoundException('Направление не найдено')

    const { rows } = await this.db.query<{ id: number }>(
      `INSERT INTO reviews (country_id, author_name, rating, text, photo_url)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [country.rows[0].id, dto.authorName, dto.rating, dto.text, dto.photoUrl || null]
    )
    return { id: rows[0].id }
  }
}
