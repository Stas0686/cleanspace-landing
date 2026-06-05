/** Спрайты на листе 1024×682 (JPEG) */
export const SHEET_SIZE = { w: 1024, h: 682 }

export const SPRITE_RECTS = {
  window: { x: 58, y: 52, w: 252, h: 288 },
  sofa: { x: 342, y: 18, w: 322, h: 342 },
  table: { x: 702, y: 42, w: 296, h: 296 },
  chair: { x: 52, y: 358, w: 368, h: 318, trimPad: 6 },
  rug: { x: 478, y: 400, w: 522, h: 268 },
}

/** Масштаб мебели относительно рамки (0.7 = на 30% меньше) */
export const FURNITURE_SCALE = 0.7

/** Расстановка в комнате: x,y + maxW,maxH — рамка, изображение вписывается без искажений */
export const FURNITURE_LAYOUT = [
  { id: 'rug', x: 0.16, y: 0.58, maxW: 0.68, maxH: 0.38, align: 'bottom-center', z: 0 },
  { id: 'sofa', x: -0.02, y: 0.34, maxW: 0.56, maxH: 0.44, align: 'bottom-center', z: 1 },
  { id: 'table', x: 0.54, y: 0.38, maxW: 0.44, maxH: 0.4, align: 'bottom-center', z: 2 },
  { id: 'chair', x: 0.38, y: 0.48, maxW: 0.28, maxH: 0.38, align: 'bottom-center', z: 3 },
  { id: 'window', x: 0.24, y: 0.01, maxW: 0.52, maxH: 0.3, align: 'center', z: 4 },
]

/** Зоны для генерации грязи (нормализованные координаты) */
export const DIRT_ZONES = {
  window: { x: 0.26, y: 0.04, w: 0.48, h: 0.24 },
  sofa: { x: 0.04, y: 0.4, w: 0.5, h: 0.3 },
  table: { x: 0.56, y: 0.4, w: 0.38, h: 0.22 },
  chair: { x: 0.4, y: 0.52, w: 0.24, h: 0.24 },
  rug: { cx: 0.5, cy: 0.74, rx: 0.3, ry: 0.15 },
}

export function getLayoutBounds(id) {
  return FURNITURE_LAYOUT.find((p) => p.id === id)
}
