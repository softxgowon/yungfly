import { Controller, Get, Query } from '@nestjs/common'
import { HotelsService } from './hotels.service'

@Controller('hotels')
export class HotelsController {
  constructor(private readonly hotelsService: HotelsService) {}

  @Get()
  findAll(@Query('destination') destination?: string) {
    return this.hotelsService.findAll(destination)
  }
}
