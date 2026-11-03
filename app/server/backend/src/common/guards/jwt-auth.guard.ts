import { Injectable } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'

// аналог старого `requireAuth`: отклоняет запрос с 401, если валидный Bearer-токен отсутствует.
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
