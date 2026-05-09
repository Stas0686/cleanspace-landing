export const pricingPlans = [
  {
    id: 'light',
    name: 'Light',
    tagline: 'Для небольших квартир',
    priceFrom: 4_900,
    currency: '₽',
    period: 'за визит',
    features: [
      'До 45 м², 1 санузел',
      'Сухая и влажная уборка',
      'Кухонный фартук и техника снаружи',
      'Вынос мусора до 2 пакетов',
    ],
    highlighted: false,
    cta: 'Выбрать Light',
  },
  {
    id: 'pro',
    name: 'Pro Care',
    tagline: 'Оптимальный баланс',
    priceFrom: 7_400,
    currency: '₽',
    period: 'за визит',
    features: [
      'До 85 м², 2 санузла',
      'Генеральные зоны + детализация',
      'Мытьё окон внутри рам',
      'Обработка парогенератором по запросу',
    ],
    highlighted: true,
    cta: 'Забронировать Pro',
  },
  {
    id: 'elite',
    name: 'Elite',
    tagline: 'Максимум внимания',
    priceFrom: 11_200,
    currency: '₽',
    period: 'за визит',
    features: [
      'Любая площадь, детализация премиум-уровня',
      'Команда из 3+ специалистов',
      'Химчистка мягкой мебели опционально',
      'Персональный менеджер 24/7',
    ],
    highlighted: false,
    cta: 'Запросить Elite',
  },
]

export const calculatorPresets = {
  basePerSqm: 95,
  roomIncrement: 0.04,
  types: [
    { id: 'support', label: 'Поддерживающая', multiplier: 1 },
    { id: 'general', label: 'Генеральная', multiplier: 1.55 },
    { id: 'renovation', label: 'После ремонта', multiplier: 2.25 },
  ],
}
