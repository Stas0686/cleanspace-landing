import { Building2, Home, Sparkles, Briefcase, Truck, ShieldCheck } from 'lucide-react'

export const serviceHighlights = [
  {
    id: 'apartment',
    title: 'Уборка квартир',
    description:
      'Поддерживающая и генеральная уборка с деликатным уходом за мебелью и техникой.',
    icon: Home,
    badge: 'Хит',
  },
  {
    id: 'office',
    title: 'Офисы и коворкинги',
    description:
      'Стабильный график, слаженная бригада и соблюдение корпоративных стандартов.',
    icon: Building2,
    badge: 'B2B',
  },
  {
    id: 'post-renovation',
    title: 'После ремонта',
    description:
      'Удаление строительной пыли, мытьё окон и финишная полировка поверхностей.',
    icon: Sparkles,
    badge: 'Премиум',
  },
]

export const extendedServices = [
  {
    id: 'regular',
    title: 'Регулярное обслуживание',
    description:
      'Фиксированные слоты, персональный супервайзер и отчёт после каждого визита.',
    icon: Briefcase,
  },
  {
    id: 'move',
    title: 'Переезд под ключ',
    description:
      'Упаковка зон, бережная транспортировка вещей и финальная уборка на новом адресе.',
    icon: Truck,
  },
  {
    id: 'eco',
    title: 'Эко-протокол',
    description: 'Гипоаллергенные средства и сертифицированный расходник по запросу.',
    icon: ShieldCheck,
  },
]
