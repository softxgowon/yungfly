import { ConflictException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcryptjs'
import { DatabaseService } from '../database/database.service'
import { RegisterDto } from './dto/register.dto'
import { LoginDto } from './dto/login.dto'

export interface AuthUser {
  id: string
  name: string
  email: string
}

@Injectable()
export class AuthService {
  constructor(private readonly db: DatabaseService, private readonly jwt: JwtService) {}

  private sign(user: { id: string; email: string }) {
    return this.jwt.sign({ id: user.id, email: user.email })
  }

  async register(dto: RegisterDto): Promise<{ token: string; user: AuthUser }> {
    const existing = await this.db.query('SELECT id FROM users WHERE email = $1', [dto.email])
    if (existing.rowCount && existing.rowCount > 0) {
      throw new ConflictException('Пользователь с таким email уже существует')
    }

    try {
      const passwordHash = await bcrypt.hash(dto.password, 10)
      const { rows } = await this.db.query<AuthUser>(
        'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email',
        [dto.name, dto.email, passwordHash]
      )
      const user = rows[0]
      return { token: this.sign(user), user }
    } catch (err) {
      throw new InternalServerErrorException('Не удалось зарегистрировать пользователя')
    }
  }

  async login(dto: LoginDto): Promise<{ token: string; user: AuthUser }> {
    const { rows } = await this.db.query<any>('SELECT * FROM users WHERE email = $1', [dto.email])
    const user = rows[0]
    if (!user || !(await bcrypt.compare(dto.password, user.password_hash))) {
      throw new UnauthorizedException('Неверный email или пароль')
    }
    const safeUser: AuthUser = { id: user.id, name: user.name, email: user.email }
    return { token: this.sign(safeUser), user: safeUser }
  }
}
