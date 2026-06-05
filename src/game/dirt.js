import { DIRT_ZONES } from '@/game/furnitureLayout'

let spotCounter = 0

function nextId(prefix) {
  spotCounter += 1
  return `${prefix}-${spotCounter}-${Math.random().toString(36).slice(2, 7)}`
}

function randomInRect({ x, y, w, h }, padding = 0.12) {
  return {
    x: x + w * padding + Math.random() * w * (1 - padding * 2),
    y: y + h * padding + Math.random() * h * (1 - padding * 2),
  }
}

function randomOnRug() {
  const { cx, cy, rx, ry } = DIRT_ZONES.rug
  for (let i = 0; i < 16; i += 1) {
    const angle = Math.random() * Math.PI * 2
    const dist = Math.random() * 0.92
    const x = cx + Math.cos(angle) * rx * dist
    const y = cy + Math.sin(angle) * ry * dist
    if (x > 0.04 && x < 0.96 && y > 0.52) return { x, y }
  }
  return { x: cx, y: cy }
}

function randomOnFloor() {
  const sources = [
    () => randomInRect({ x: 0.03, y: 0.62, w: 0.35, h: 0.32 }),
    () => randomInRect({ x: 0.38, y: 0.78, w: 0.24, h: 0.18 }),
    () => randomInRect({ x: 0.72, y: 0.65, w: 0.25, h: 0.28 }),
    () => randomOnRug(),
    () => ({
      x: 0.08 + Math.random() * 0.84,
      y: 0.62 + Math.random() * 0.32,
    }),
  ]
  return sources[Math.floor(Math.random() * sources.length)]()
}

function makeBlobs(id, count) {
  const blobs = []
  for (let i = 0; i < count; i += 1) {
    blobs.push({
      dx: (Math.random() * 2 - 1) * 1.1,
      dy: (Math.random() * 2 - 1) * 1.1,
      rx: 0.35 + Math.random() * 0.55,
      ry: 0.25 + Math.random() * 0.65,
    })
  }
  return blobs
}

function addStain(spots, pos, surface) {
  const id = nextId(`stain-${surface}`)
  spots.push({
    id,
    type: 'cloth',
    x: pos.x,
    y: pos.y,
    radius: 0.018 + Math.random() * 0.028,
    rotation: Math.random() * Math.PI * 2,
    blobs: makeBlobs(id, 2 + Math.floor(Math.random() * 3)),
    surface,
    cleaned: 0,
  })
}

function addCrumbCluster(spots) {
  const anchors = [
    () => randomOnRug(),
    () => randomInRect(DIRT_ZONES.table, 0.08),
    () => randomOnFloor(),
    () => randomInRect(DIRT_ZONES.sofa, 0.15),
    () => randomInRect({ x: 0.5, y: 0.62, w: 0.4, h: 0.3 }, 0.1),
  ]
  const center = anchors[Math.floor(Math.random() * anchors.length)]()
  const count = 3 + Math.floor(Math.random() * 4)
  const spread = 0.025 + Math.random() * 0.07

  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2
    const dist = Math.random() * spread
    spots.push({
      id: nextId('crumb'),
      type: 'vacuum',
      x: Math.min(0.97, Math.max(0.03, center.x + Math.cos(angle) * dist)),
      y: Math.min(0.96, Math.max(0.52, center.y + Math.sin(angle) * dist * 0.75)),
      radius: 0.007 + Math.random() * 0.012,
      rotation: Math.random() * Math.PI * 2,
      cleaned: 0,
    })
  }
}

function pickRandomPositions(getPos, countMin, countMax) {
  const count = countMin + Math.floor(Math.random() * (countMax - countMin + 1))
  const positions = []
  for (let i = 0; i < count; i += 1) {
    positions.push(getPos())
  }
  return positions
}

export function generateDirtSpots() {
  spotCounter = 0
  const spots = []

  pickRandomPositions(() => randomInRect(DIRT_ZONES.table, 0.1), 2, 4).forEach((pos) =>
    addStain(spots, pos, 'table'),
  )
  pickRandomPositions(() => randomInRect(DIRT_ZONES.sofa, 0.12), 2, 4).forEach((pos) =>
    addStain(spots, pos, 'sofa'),
  )
  pickRandomPositions(() => randomOnRug(), 2, 3).forEach((pos) => addStain(spots, pos, 'rug'))
  pickRandomPositions(() => randomInRect(DIRT_ZONES.chair, 0.15), 1, 2).forEach((pos) =>
    addStain(spots, pos, 'chair'),
  )
  pickRandomPositions(() => randomOnFloor(), 3, 6).forEach((pos) => addStain(spots, pos, 'floor'))

  const clusterCount = 5 + Math.floor(Math.random() * 3)
  for (let i = 0; i < clusterCount; i += 1) {
    addCrumbCluster(spots)
  }

  const glassCount = 5 + Math.floor(Math.random() * 4)
  for (let i = 0; i < glassCount; i += 1) {
    const pos = randomInRect(DIRT_ZONES.window, 0.08)
    spots.push({
      id: nextId('glass'),
      type: 'glass',
      x: pos.x,
      y: pos.y,
      radius: 0.014 + Math.random() * 0.02,
      rotation: (Math.random() - 0.5) * 1.6,
      streaks: [
        { dx: Math.random() - 0.5, dy: Math.random() - 0.5 },
        { dx: Math.random() - 0.5, dy: Math.random() - 0.5 },
      ],
      cleaned: 0,
    })
  }

  return spots
}

export function calcProgress(spots) {
  if (!spots.length) return 0
  const total = spots.reduce((sum, spot) => sum + spot.cleaned, 0)
  return Math.round((total / spots.length) * 100)
}

export function getDiscount(progress) {
  if (progress >= 95) return { percent: 15, prefix: 'CLEAN15' }
  if (progress >= 85) return { percent: 10, prefix: 'CLEAN10' }
  return { percent: 5, prefix: 'CLEAN5' }
}

export function generatePromoCode(prefix) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let suffix = ''
  for (let i = 0; i < 4; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)]
  }
  return `${prefix}-${suffix}`
}
