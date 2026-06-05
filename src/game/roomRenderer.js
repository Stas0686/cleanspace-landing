import { drawFurniture } from '@/game/furnitureAssets'
import { DIRT_ZONES } from '@/game/furnitureLayout'

export function drawRoom(ctx, width, height) {
  ctx.clearRect(0, 0, width, height)

  const wallH = height * 0.32

  const wallGrad = ctx.createLinearGradient(0, 0, 0, wallH)
  wallGrad.addColorStop(0, '#f0ebe3')
  wallGrad.addColorStop(1, '#ede8df')
  ctx.fillStyle = wallGrad
  ctx.fillRect(0, 0, width, wallH)

  const floorGrad = ctx.createLinearGradient(0, wallH, 0, height)
  floorGrad.addColorStop(0, '#f4efe8')
  floorGrad.addColorStop(1, '#e8e0d6')
  ctx.fillStyle = floorGrad
  ctx.fillRect(0, wallH, width, height - wallH)

  ctx.strokeStyle = 'rgba(47, 74, 62, 0.05)'
  ctx.lineWidth = 1
  for (let i = 0; i < 10; i += 1) {
    const y = wallH + ((height - wallH) / 10) * i
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
  }

  ctx.fillStyle = 'rgba(28, 25, 23, 0.05)'
  ctx.fillRect(0, wallH - 1, width, 3)

  drawFurniture(ctx, width, height)
}

function drawOrganicStain(ctx, spot, r) {
  const blobs = spot.blobs || [{ dx: 0, dy: 0, rx: 1, ry: 0.75 }]

  blobs.forEach((blob, i) => {
    const bx = blob.dx * r
    const by = blob.dy * r
    const rx = r * blob.rx * (0.85 + (i % 3) * 0.08)
    const ry = r * blob.ry * (0.8 + (i % 2) * 0.12)
    const rot = spot.rotation + i * 0.4

    ctx.save()
    ctx.translate(bx, by)
    ctx.rotate(rot)

    const grad = ctx.createRadialGradient(0, 0, rx * 0.05, 0, 0, Math.max(rx, ry))
    grad.addColorStop(0, 'rgba(105, 72, 32, 0.78)')
    grad.addColorStop(0.45, 'rgba(88, 62, 28, 0.58)')
    grad.addColorStop(0.75, 'rgba(72, 52, 24, 0.25)')
    grad.addColorStop(1, 'rgba(72, 52, 24, 0)')

    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
    ctx.fill()

    ctx.restore()
  })

  ctx.fillStyle = 'rgba(130, 95, 45, 0.2)'
  ctx.beginPath()
  ctx.ellipse(r * 0.15, r * 0.1, r * 0.25, r * 0.18, spot.rotation * 0.5, 0, Math.PI * 2)
  ctx.fill()
}

function drawCrumb(ctx, r) {
  ctx.fillStyle = 'rgba(72, 62, 48, 0.75)'
  ctx.beginPath()
  ctx.ellipse(0, 0, r, r * 0.65, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = 'rgba(55, 48, 38, 0.45)'
  ctx.beginPath()
  ctx.arc(r * 0.25, r * 0.15, r * 0.35, 0, Math.PI * 2)
  ctx.fill()
}

export function drawDirtSpot(ctx, spot, width, height) {
  const alpha = 1 - spot.cleaned
  if (alpha <= 0.02) return

  const x = spot.x * width
  const y = spot.y * height
  const base = Math.min(width, height)
  const r = spot.radius * base

  ctx.save()
  ctx.globalAlpha = alpha * 0.92
  ctx.translate(x, y)
  ctx.rotate(spot.rotation)

  if (spot.type === 'cloth') {
    drawOrganicStain(ctx, spot, r)
  } else if (spot.type === 'vacuum') {
    drawCrumb(ctx, r)
  } else if (spot.type === 'glass') {
    ctx.save()
    const zone = DIRT_ZONES.window
    ctx.beginPath()
    ctx.rect(zone.x * width, zone.y * height, zone.w * width, zone.h * height)
    ctx.clip()

    const streaks = spot.streaks || [{ dx: 0, dy: 0 }]
    streaks.forEach((streak, i) => {
      ctx.globalAlpha = alpha * (i === 0 ? 0.85 : 0.45)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)'
      ctx.lineWidth = Math.max(1.5, r * 0.28)
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(-r + streak.dx * r, -r * 0.2 + streak.dy * r)
      ctx.lineTo(r * 0.9 + streak.dx * r * 0.5, r * 0.35 + streak.dy * r)
      ctx.stroke()
    })
    ctx.restore()
  }

  ctx.restore()
}

export function drawBrushHint(ctx, x, y, tool, active) {
  if (!active) return
  ctx.save()
  ctx.strokeStyle = 'rgba(47, 74, 62, 0.35)'
  ctx.lineWidth = 2
  ctx.setLineDash([4, 4])
  ctx.beginPath()
  ctx.arc(x, y, tool === 'vacuum' ? 52 : tool === 'glass' ? 38 : 42, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()
}
