import { ExecutionContext, Injectable } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'

// добавляет req.user, если передан валидный Bearer-токен, но никогда не блокирует запрос при его отсутствии — бронирование доступно и гостям, как и в старом middleware/auth.js (`optionalAuth`).
@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    return super.canActivate(context) as any
  }

  handleRequest(_err: any, user: any) {
    return user || undefined
  }
}
