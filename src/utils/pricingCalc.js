import { calculatorPresets } from '@/data/pricing'

export function estimateCleaningPrice(area, rooms, typeId) {
  const areaNum = Number(area) || 0
  const roomsNum = Math.max(1, Number(rooms) || 1)
  const type = calculatorPresets.types.find((t) => t.id === typeId)
  const multiplier = type?.multiplier ?? 1

  const roomFactor = 1 + Math.max(0, roomsNum - 1) * calculatorPresets.roomIncrement
  const raw = areaNum * calculatorPresets.basePerSqm * multiplier * roomFactor
  const rounded = Math.round(raw / 100) * 100
  return Math.max(rounded, areaNum > 0 ? 2900 : 0)
}
