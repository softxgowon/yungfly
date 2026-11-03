import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common'
import { ReviewsService } from './reviews.service'
import { CreateReviewDto } from './dto-create-review.dto'
import { EventsGateway } from '../events/events.gateway'

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService, private readonly events: EventsGateway) {}

  @Get()
  findAll() {
    return this.reviewsService.findAll()
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateReviewDto) {
    const result = await this.reviewsService.create(dto)
    this.events.emitNewReview({ id: result.id, destinationSlug: dto.destinationSlug, authorName: dto.authorName, rating: dto.rating })
    return result
  }
}
