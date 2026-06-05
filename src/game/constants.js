export const GAME_DURATION_SEC = 30

export const TOOLS = {
  cloth: {
    id: 'cloth',
    label: 'Тряпка',
    emoji: '🧽',
    hint: 'Пятна на полу',
  },
  vacuum: {
    id: 'vacuum',
    label: 'Пылесос',
    emoji: '🌀',
    hint: 'Крошки и пыль',
  },
  glass: {
    id: 'glass',
    label: 'Стекло',
    emoji: '✨',
    hint: 'Разводы на окне',
  },
}

export const TOOL_ORDER = ['cloth', 'vacuum', 'glass']

export const BRUSH_RADIUS = {
  cloth: 42,
  vacuum: 52,
  glass: 38,
}

export const CLEAN_RATE = 0.08
