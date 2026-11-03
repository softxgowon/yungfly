import { IsEmail, IsInt, IsOptional, IsString, Min, MinLength } from 'class-validator'

export class CreateBookingDto {
  @IsString()
  @MinLength(1)
  destinationId!: string // слаг страны, например 'tokyo'

  @IsOptional()
  @IsString()
  hotelId?: string

  @IsString()
  @MinLength(1)
  travelerName!: string

  @IsEmail()
  travelerEmail!: string

  @IsOptional()
  @IsInt()
  @Min(1)
  travelersCount?: number

  @IsOptional()
  @IsInt()
  installmentMonths?: number

  @IsOptional()
  @IsInt()
  price?: number // резервная цена, если тур не найден (чтобы демо продолжало работать)
}
