import { IsInt, IsOptional, IsString, Max, Min, MinLength } from 'class-validator'

export class CreateReviewDto {
  @IsString()
  @MinLength(1)
  destinationSlug!: string

  @IsString()
  @MinLength(1)
  authorName!: string

  @IsInt()
  @Min(1)
  @Max(5)
  rating!: number

  @IsString()
  @MinLength(1)
  text!: string

  @IsOptional()
  @IsString()
  photoUrl?: string
}
