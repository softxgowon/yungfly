import { Controller, Get, Post, Body, Param, Req, UseGuards, HttpCode, HttpStatus } from '@nestjs/common'
import { Request } from 'express'
import { BookingsService } from './bookings.service'
import { CreateBookingDto } from './dto-create-booking.dto'
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard'
import { OptionalJwtAuthGuard } from '../common/guards/optional-jwt-auth.guard'
import { CurrentUser } from '../common/decorators/current-user.decorator'

function baseUrlFor(req: Request) {
  return process.env.PUBLIC_BASE_URL || `${req.protocol}://${req.get('host')}`
}

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  findMine(@CurrentUser() user: { id: string }, @Req() req: Request) {
    return this.bookingsService.findForUser(user.id, baseUrlFor(req))
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateBookingDto, @CurrentUser() user: { id: string } | undefined, @Req() req: Request) {
    return this.bookingsService.create(dto, user?.id, baseUrlFor(req))
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookingsService.findOne(id)
  }
}
