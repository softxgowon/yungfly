import { ConflictException, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcryptjs'
import { AuthService } from './auth.service'
import { DatabaseService } from '../database/database.service'

describe('AuthService', () => {
  let service: AuthService
  let db: { query: jest.Mock }
  let jwt: JwtService

  beforeEach(() => {
    db = { query: jest.fn() }
    jwt = { sign: jest.fn().mockReturnValue('signed.jwt.token') } as unknown as JwtService
    service = new AuthService(db as unknown as DatabaseService, jwt)
  })

  describe('register', () => {
    it('rejects when the email is already taken', async () => {
      db.query.mockResolvedValueOnce({ rows: [{ id: 'existing' }], rowCount: 1 })

      await expect(service.register({ name: 'Ann', email: 'ann@test.com', password: 'secret123' }))
        .rejects.toBeInstanceOf(ConflictException)
    })

    it('hashes the password and returns a signed token for a new user', async () => {
      db.query
        .mockResolvedValueOnce({ rows: [], rowCount: 0 }) // проверка существования
        .mockResolvedValueOnce({ rows: [{ id: 'u1', name: 'Ann', email: 'ann@test.com' }], rowCount: 1 }) // вставка

      const result = await service.register({ name: 'Ann', email: 'ann@test.com', password: 'secret123' })

      expect(result.token).toBe('signed.jwt.token')
      expect(result.user).toEqual({ id: 'u1', name: 'Ann', email: 'ann@test.com' })
      const insertCall = db.query.mock.calls[1]
      expect(insertCall[0]).toMatch(/INSERT INTO users/)
      const storedHash = insertCall[1][2]
      await expect(bcrypt.compare('secret123', storedHash)).resolves.toBe(true)
    })
  })

  describe('login', () => {
    it('rejects unknown emails', async () => {
      db.query.mockResolvedValueOnce({ rows: [], rowCount: 0 })
      await expect(service.login({ email: 'nobody@test.com', password: 'x' }))
        .rejects.toBeInstanceOf(UnauthorizedException)
    })

    it('rejects an incorrect password', async () => {
      const passwordHash = await bcrypt.hash('correct-password', 10)
      db.query.mockResolvedValueOnce({ rows: [{ id: 'u1', email: 'ann@test.com', password_hash: passwordHash }], rowCount: 1 })

      await expect(service.login({ email: 'ann@test.com', password: 'wrong' }))
        .rejects.toBeInstanceOf(UnauthorizedException)
    })

    it('returns a token and the public user fields on success', async () => {
      const passwordHash = await bcrypt.hash('correct-password', 10)
      db.query.mockResolvedValueOnce({
        rows: [{ id: 'u1', name: 'Ann', email: 'ann@test.com', password_hash: passwordHash }],
        rowCount: 1
      })

      const result = await service.login({ email: 'ann@test.com', password: 'correct-password' })

      expect(result.token).toBe('signed.jwt.token')
      expect(result.user).toEqual({ id: 'u1', name: 'Ann', email: 'ann@test.com' })
      expect((result.user as any).password_hash).toBeUndefined()
    })
  })
})
