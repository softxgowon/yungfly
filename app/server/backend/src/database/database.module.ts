import { Global, Module } from '@nestjs/common'
import { DatabaseService } from './database.service'

// @Global — чтобы любой модуль мог получить DatabaseService через DI без повторного импорта DatabaseModule (аналог общего db/pool.js из старого бэкенда).
@Global()
@Module({
  providers: [DatabaseService],
  exports: [DatabaseService]
})
export class DatabaseModule {}
