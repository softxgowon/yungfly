import { Injectable } from '@nestjs/common'
import { mkdirSync, createWriteStream } from 'fs'
import { join } from 'path'
import * as PDFDocument from 'pdfkit'
import * as QRCode from 'qrcode'

const ACCENT = '#9A67E0'
const ACCENT_DARK = '#6C46A8'
const ROSE = '#CBA0A4'
const INK = '#1E1926'
const MUTED = '#6B6478'

export interface VoucherInput {
  bookingId: string
  travelerName: string
  travelerEmail: string
  city: string
  country?: string
  price: number
  travelersCount?: number
  durationNights?: number
  installmentMonths?: number | null
}

export interface VoucherResult {
  filePath: string
  relativePath: string
  qrPayload: string
}

function money(n: number) {
  return new Intl.NumberFormat('ru-RU').format(n) + ' ₽'
}

// рисует эмблему YungFly (кольцо-орбита + сложенная "N" в виде траектории полёта) только векторными примитивами, чтобы ваучер не зависел от внешнего файла изображения — перенесено как есть из Express-бэкенда.
function drawLogo(doc: PDFKit.PDFDocument, x: number, y: number, size: number) {
  const cx = x + size / 2
  const cy = y + size / 2
  const r = size / 2

  doc.save()
  doc.strokeColor(ACCENT).lineWidth(size * 0.03).opacity(0.5)
  doc.ellipse(cx, cy, r * 0.95, r * 0.95).stroke()
  doc.ellipse(cx, cy, r * 0.95, r * 0.42).stroke()
  doc.opacity(1)

  const path: [number, number][] = [
    [x + size * 0.28, y + size * 0.72],
    [x + size * 0.28, y + size * 0.30],
    [x + size * 0.72, y + size * 0.72],
    [x + size * 0.72, y + size * 0.30]
  ]
  doc.strokeColor(ACCENT_DARK).lineWidth(size * 0.09).lineJoin('round').lineCap('round')
  doc.moveTo(...path[0]).lineTo(...path[1]).lineTo(...path[2]).lineTo(...path[3]).stroke()

  doc.fillColor(ROSE).circle(x + size * 0.75, y + size * 0.24, size * 0.05).fill()
  doc.restore()
}

@Injectable()
export class VoucherService {
  private readonly vouchersDir = join(__dirname, '..', '..', 'uploads', 'vouchers')

  constructor() {
    mkdirSync(this.vouchersDir, { recursive: true })
  }

  async generate(booking: VoucherInput): Promise<VoucherResult> {
    const {
      bookingId, travelerName, travelerEmail, city, country,
      price, travelersCount = 1, durationNights = 7, installmentMonths
    } = booking

    const fileName = `${bookingId}.pdf`
    const filePath = join(this.vouchersDir, fileName)
    const relativePath = `/vouchers/${fileName}`

    const qrPayload = JSON.stringify({ bookingId, traveler: travelerName, city, price })
    const qrDataUrl = await QRCode.toDataURL(qrPayload, { margin: 1, color: { dark: '#1E1926', light: '#FFFFFF' } })
    const qrBuffer = Buffer.from(qrDataUrl.split(',')[1], 'base64')

    const doc = new (PDFDocument as any)({ size: 'A4', margin: 0 }) as PDFKit.PDFDocument
    const stream = createWriteStream(filePath)
    doc.pipe(stream)

    const grad = doc.linearGradient(0, 0, 595, 0)
    grad.stop(0, ACCENT_DARK).stop(0.6, ACCENT).stop(1, ROSE)
    doc.rect(0, 0, 595, 150).fill(grad as any)

    drawLogo(doc, 40, 40, 60)
    doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(26).text('YungFly', 112, 52)
    doc.font('Helvetica').fontSize(11).fillColor('#F4EFF9').text('Туристический ваучер · Booking voucher', 112, 84)

    doc.fontSize(10).fillColor('#F4EFF9').text(`№ ${bookingId}`, 400, 55, { width: 155, align: 'right' })
    doc.text(new Date().toLocaleDateString('ru-RU'), 400, 70, { width: 155, align: 'right' })

    let cursorY = 190
    doc.fillColor(INK).font('Helvetica-Bold').fontSize(20).text(`${city}${country ? ', ' + country : ''}`, 40, cursorY)
    cursorY += 32

    doc.font('Helvetica').fontSize(11).fillColor(MUTED)
    doc.text(`Тур на ${durationNights} ночей · ${travelersCount} ${travelersCount === 1 ? 'турист' : 'туриста'}`, 40, cursorY)
    cursorY += 40

    const row = (label: string, value: string, y: number) => {
      doc.font('Helvetica').fontSize(10).fillColor(MUTED).text(label, 40, y)
      doc.font('Helvetica-Bold').fontSize(12).fillColor(INK).text(value, 40, y + 14)
    }

    row('Турист', travelerName, cursorY)
    row('Email', travelerEmail, cursorY + 50)
    row('Стоимость тура', money(price), cursorY + 100)
    if (installmentMonths) {
      row('Рассрочка', `${installmentMonths} мес. · ${money(Math.ceil(price / installmentMonths / 100) * 100)}/мес`, cursorY + 150)
    } else {
      row('Оплата', 'Полная стоимость', cursorY + 150)
    }

    doc.image(qrBuffer, 400, cursorY - 6, { width: 130 })
    doc.font('Helvetica').fontSize(8).fillColor(MUTED).text('Покажите QR-код на регистрации', 400, cursorY + 128, { width: 130, align: 'center' })

    doc.moveTo(40, 560).lineTo(555, 560).strokeColor('#E7E0F0').lineWidth(1).stroke()
    doc.font('Helvetica').fontSize(9).fillColor(MUTED).text(
      'YungFly · Официальный туроператор · Реестр туроператоров РФ № РТО 019284\n' +
      'Служба поддержки 24/7: 8 (800) 123-45-67 · info@neofly.example',
      40, 575, { width: 515 }
    )

    doc.end()

    await new Promise<void>((resolve, reject) => {
      stream.on('finish', () => resolve())
      stream.on('error', reject)
    })

    return { filePath, relativePath, qrPayload }
  }
}
