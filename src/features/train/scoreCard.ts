import qrcode from 'qrcode-generator'
import { C } from './palette'

// The picture a student takes home: their level, name and highest score, and the lessons to review (the link, and
// a code to scan: a picture cannot be clicked). Drawn in the browser, nothing is sent.

export type ScoreCard = {
  dir: 'rtl' | 'ltr'
  brand: string
  game: string
  grade: string
  name: string
  scoreLabel: string
  score: string
  date: string
  reviewLabel: string
  lessons: { title: string; url: string }[]
}

const W = 1080
const BASE_H = 1350
const ROW = 176 // one lesson to review
const COVER = '/images/games/revision-train.jpg'
const FAMILY = "'IBM Plex Sans Arabic','Inter',sans-serif"

const loadImage = (src: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null) // the card is complete without the scene
    img.src = src
  })

export async function drawScoreCard(card: ScoreCard): Promise<Blob> {
  const [cover] = await Promise.all([
    loadImage(COVER),
    // a canvas does not wait for web fonts by itself
    document.fonts.load(`700 100px ${FAMILY}`, card.name + card.score).catch(() => []),
    document.fonts.load(`500 40px ${FAMILY}`, card.grade + card.date).catch(() => []),
  ])
  const reviewH = card.lessons.length ? 100 + card.lessons.length * ROW : 0
  const H = BASE_H + reviewH
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas unavailable')

  // a long name shrinks until it fits
  const text = (value: string, y: number, size: number, color: string, weight = 700) => {
    let px = size
    do ctx.font = `${weight} ${px}px ${FAMILY}`
    while (ctx.measureText(value).width > W - 200 && (px -= 4) > 24)
    ctx.fillStyle = color
    ctx.fillText(value, W / 2, y)
  }

  ctx.direction = card.dir
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#FBF7EE'
  ctx.fillRect(0, 0, W, H)

  // the scene of the game, with a curved lower edge
  const sceneH = 560
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.lineTo(W, 0)
  ctx.lineTo(W, sceneH - 40)
  ctx.quadraticCurveTo(W / 2, sceneH + 60, 0, sceneH - 40)
  ctx.closePath()
  ctx.clip()
  ctx.fillStyle = C.line
  ctx.fillRect(0, 0, W, sceneH + 60)
  if (cover) {
    const k = Math.max(W / cover.width, (sceneH + 20) / cover.height)
    ctx.drawImage(cover, (W - cover.width * k) / 2, 0, cover.width * k, cover.height * k)
  }
  ctx.restore()

  text(card.game, 660, 54, C.line)
  text(card.grade, 736, 44, C.sunD)
  text(card.name, 852, 104, C.ink)

  // the score
  ctx.fillStyle = C.line
  ctx.beginPath()
  ctx.roundRect(140, 945, W - 280, 250, 48)
  ctx.fill()
  ctx.strokeStyle = C.sun
  ctx.lineWidth = 6
  ctx.stroke()
  text(card.scoreLabel, 1000, 38, C.sun, 500)
  text(card.score, 1103, 132, '#FBF7EE')

  if (card.lessons.length) {
    text(card.reviewLabel, 1262, 44, C.line)
    card.lessons.forEach((lesson, i) => drawLesson(ctx, lesson, 1310 + i * ROW, card.dir))
  }

  text(card.brand, H - 106, 40, C.line)
  text(card.date, H - 56, 28, '#6B7370', 500)

  ctx.strokeStyle = C.sunD
  ctx.lineWidth = 14
  ctx.strokeRect(7, 7, W - 14, H - 14)

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('no image'))), 'image/png'))
}

/** One lesson to review: its title and address on the reading side, the code to scan on the other. */
function drawLesson(ctx: CanvasRenderingContext2D, { title, url }: ScoreCard['lessons'][number], y: number, dir: ScoreCard['dir']) {
  const left = 70
  const width = W - 2 * left
  const height = ROW - 16
  const rtl = dir === 'rtl'
  ctx.save()
  ctx.fillStyle = '#FFFFFF'
  ctx.strokeStyle = C.sun
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.roundRect(left, y, width, height, 28)
  ctx.fill()
  ctx.stroke()

  const qr = qrcode(0, 'L')
  qr.addData(url)
  qr.make()
  const n = qr.getModuleCount()
  const cell = Math.floor((height - 20) / n) // whole pixels: sharp edges
  const size = cell * n
  const qx = rtl ? left + 20 : left + width - 20 - size
  const qy = y + (height - size) / 2
  ctx.fillStyle = '#000000'
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect(qx + c * cell, qy + r * cell, cell, cell)

  const room = width - size - 80
  const x = rtl ? left + width - 30 : left + 30
  const line = (value: string, at: number, start: number, color: string, weight: number) => {
    let px = start
    do ctx.font = `${weight} ${px}px ${FAMILY}`
    while (ctx.measureText(value).width > room && (px -= 1) > 16)
    ctx.fillStyle = color
    ctx.fillText(value, x, at, room)
  }
  ctx.textAlign = rtl ? 'right' : 'left'
  line(title, y + 56, 36, C.ink, 700)
  ctx.direction = 'ltr'
  line(url.replace(/^https?:\/\//, ''), y + 112, 24, C.line, 500)
  ctx.restore()
}

export function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  document.body.append(a)
  a.click()
  a.remove()
  // the browser may still be reading it when click() returns
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
