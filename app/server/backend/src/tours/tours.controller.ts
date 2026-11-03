import { Controller, Get, Param } from '@nestjs/common'
import { ToursService } from './tours.service'

@Controller('tours')
export class ToursController {
  constructor(private readonly toursService: ToursService) {}

  @Get()
  findAll() {
    return this.toursService.findAll()
  }

  @Get(':tourId')
  findOne(@Param('tourId') tourId: string) {
    return this.toursService.findOne(tourId)
  }
}
