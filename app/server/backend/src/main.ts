import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { NestExpressApplication } from '@nestjs/platform-express'
import { join } from 'path'
import { mkdirSync } from 'fs'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule)

  app.enableCors({ origin: process.env.FRONTEND_URL || '*' })
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))
  app.setGlobalPrefix('api', { exclude: ['vouchers/(.*)'] })

  // сгенерированные PDF-ваучеры отдаются статически по адресу /vouchers/<id>.pdf — точно так же, как это делало старое Express-приложение.
  const uploadsDir = join(__dirname, '..', 'uploads')
  mkdirSync(join(uploadsDir, 'vouchers'), { recursive: true })
  app.useStaticAssets(join(uploadsDir, 'vouchers'), { prefix: '/vouchers' })

  const port = process.env.PORT || 4000
  await app.listen(port)
  // eslint-disable-next-line no-console
  console.log(`YungFly API (Nest) running on http://localhost:${port}`)
}
bootstrap()
