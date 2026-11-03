import { Injectable } from '@nestjs/common'
import { DatabaseService } from '../database/database.service'

@Injectable()
export class HotelsService {
  constructor(private readonly db: DatabaseService) {}

  async findAll(destination?: string) {
    const params: any[] = []
    let where = ''
    if (destination) {
      params.push(destination)
      where = 'WHERE c.slug = $1'
    }
    const { rows } = await this.db.query<any>(
      `SELECT h.id, c.slug AS "destinationId", h.name, h.image_url AS image,
              h.rating, h.stars, h.beach_distance_m AS "beachDistanceM",
              h.price_per_night AS "pricePerNight", h.amenities
       FROM hotels h JOIN countries c ON c.id = h.country_id
       ${where}
       ORDER BY h.price_per_night ASC`,
      params
    )
    return rows
  }
}
