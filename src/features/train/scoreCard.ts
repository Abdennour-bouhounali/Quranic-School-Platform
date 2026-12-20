import { C } from './palette'

// The picture a student takes home: their name and their highest score, drawn in the browser (nothing is sent).

export type ScoreCard = {
  dir: 'rtl' | 'ltr'
  brand: string
  game: string
  grade: string
  name: string
  scoreLabel: string
  score: string
  date: string
}

const W = 1080
const H = 1350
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
  text(card.grade, 728, 36, '#6B7370', 500)
  text(card.name, 850, 104, C.ink)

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

  text(`${card.brand}  ·  ${card.date}`, 1265, 32, '#6B7370', 500)

  ctx.strokeStyle = C.sunD
  ctx.lineWidth = 14
  ctx.strokeRect(7, 7, W - 14, H - 14)

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('no image'))), 'image/png'))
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
