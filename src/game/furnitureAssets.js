import furnitureSheet from '@/assets/game/furniture-sheet.jpg'
import { FURNITURE_LAYOUT, FURNITURE_SCALE, SHEET_SIZE, SPRITE_RECTS } from '@/game/furnitureLayout'

let sprites = null
let loadPromise = null

function alphaFromBlack(r, g, b) {
  const max = Math.max(r, g, b)
  const avg = (r + g + b) / 3

  if (max <= 18) return 0
  if (max <= 55) return Math.round(((max - 18) / 37) ** 1.4 * 180)
  if (avg <= 70 && max <= 90) return Math.round(160 + ((max - 55) / 35) * 95)

  return 255
}

function decontaminate(r, g, b, alpha) {
  if (alpha <= 0) return [0, 0, 0, 0]
  const factor = 255 / alpha
  return [
    Math.min(255, Math.round(r * factor)),
    Math.min(255, Math.round(g * factor)),
    Math.min(255, Math.round(b * factor)),
    alpha,
  ]
}

function removeDarkFringe(data, w, h) {
  const alphaAt = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return 0
    return data[(y * w + x) * 4 + 3]
  }

  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const i = (y * w + x) * 4
      if (data[i + 3] === 0) continue

      const max = Math.max(data[i], data[i + 1], data[i + 2])
      if (max > 62) continue

      let touchesTransparent = false
      for (let oy = -1; oy <= 1; oy += 1) {
        for (let ox = -1; ox <= 1; ox += 1) {
          if (ox === 0 && oy === 0) continue
          if (alphaAt(x + ox, y + oy) < 20) touchesTransparent = true
        }
      }

      if (touchesTransparent || max < 28) {
        data[i + 3] = 0
      }
    }
  }
}

function trimCanvas(source, pad = 1) {
  const ctx = source.getContext('2d')
  const { width, height } = source
  const { data } = ctx.getImageData(0, 0, width, height)

  let top = height
  let left = width
  let right = 0
  let bottom = 0

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (data[(y * width + x) * 4 + 3] > 8) {
        top = Math.min(top, y)
        left = Math.min(left, x)
        right = Math.max(right, x)
        bottom = Math.max(bottom, y)
      }
    }
  }

  if (right <= left || bottom <= top) return source

  const tw = right - left + 1 + pad * 2
  const th = bottom - top + 1 + pad * 2
  const trimmed = document.createElement('canvas')
  trimmed.width = tw
  trimmed.height = th
  trimmed
    .getContext('2d')
    .drawImage(source, left - pad, top - pad, tw, th, 0, 0, tw, th)

  return trimmed
}

function makeTransparentSprite(source, rect) {
  const pad = rect.trimPad ?? 1
  const sx = Math.max(0, rect.x - pad)
  const sy = Math.max(0, rect.y - pad)
  const sw = rect.w + (rect.x - sx) + pad
  const sh = rect.h + (rect.y - sy) + pad

  const canvas = document.createElement('canvas')
  canvas.width = sw
  canvas.height = sh
  const ctx = canvas.getContext('2d')
  ctx.drawImage(source, sx, sy, sw, sh, 0, 0, sw, sh)

  const imageData = ctx.getImageData(0, 0, sw, sh)
  const { data } = imageData

  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = decontaminate(
      data[i],
      data[i + 1],
      data[i + 2],
      alphaFromBlack(data[i], data[i + 1], data[i + 2]),
    )
    data[i] = r
    data[i + 1] = g
    data[i + 2] = b
    data[i + 3] = a
  }

  removeDarkFringe(data, sw, sh)
  ctx.putImageData(imageData, 0, 0)

  return trimCanvas(canvas, pad)
}

export function loadFurnitureSprites() {
  if (sprites) return Promise.resolve(sprites)
  if (loadPromise) return loadPromise

  loadPromise = new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      sprites = {}
      Object.entries(SPRITE_RECTS).forEach(([id, rect]) => {
        sprites[id] = makeTransparentSprite(img, rect)
      })
      resolve(sprites)
    }
    img.onerror = reject
    img.src = furnitureSheet
  })

  return loadPromise
}

export function getFurnitureSprites() {
  return sprites
}

function fitSpriteInBox(sprite, boxX, boxY, boxW, boxH, align = 'bottom-center') {
  const scale = Math.min(boxW / sprite.width, boxH / sprite.height)
  const drawW = sprite.width * scale
  const drawH = sprite.height * scale

  let dx = boxX + (boxW - drawW) / 2
  let dy = boxY + boxH - drawH

  if (align === 'center') {
    dy = boxY + (boxH - drawH) / 2
  } else if (align === 'top-center') {
    dy = boxY
  }

  return { dx, dy, drawW, drawH }
}

export function drawFurniture(ctx, width, height) {
  if (!sprites) return

  const sorted = [...FURNITURE_LAYOUT].sort((a, b) => a.z - b.z)

  sorted.forEach(({ id, x, y, maxW, maxH, align }) => {
    const sprite = sprites[id]
    if (!sprite) return

    const boxX = x * width
    const boxY = y * height
    const boxW = maxW * width
    const boxH = maxH * height
    const scaledW = boxW * FURNITURE_SCALE
    const scaledH = boxH * FURNITURE_SCALE

    const offsetX = (boxW - scaledW) / 2
    const offsetY = align === 'center' ? (boxH - scaledH) / 2 : boxH - scaledH

    const { dx, dy, drawW, drawH } = fitSpriteInBox(
      sprite,
      boxX + offsetX,
      boxY + offsetY,
      scaledW,
      scaledH,
      align,
    )

    ctx.drawImage(sprite, dx, dy, drawW, drawH)
  })
}

export { SHEET_SIZE }
