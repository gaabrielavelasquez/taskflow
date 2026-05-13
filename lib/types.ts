export type Zone = 'hoy' | 'manana' | 'esta-semana' | 'despues'
export type Area = 'peru' | 'trabajo' | 'busqueda' | 'diseno' | 'diplomatura' | 'personal'

export interface Task {
  id: string
  user_id: string
  text: string
  area: Area
  zone: Zone
  done: boolean
  created_at: string
  updated_at: string
}

export const ZONES: { id: Zone; label: string; color: string; shortLabel: string }[] = [
  { id: 'hoy', label: 'Hoy', shortLabel: 'Hoy', color: '#EF4444' },
  { id: 'manana', label: 'Mañana', shortLabel: 'Mañana', color: '#F59E0B' },
  { id: 'esta-semana', label: 'Esta semana', shortLabel: 'Semana', color: '#22C55E' },
  { id: 'despues', label: 'Después', shortLabel: 'Después', color: '#9CA3AF' },
]

export const AREAS: {
  id: Area
  label: string
  emoji: string
  bg: string
  text: string
  border: string
}[] = [
  {
    id: 'peru',
    label: 'Perú',
    emoji: '✈️',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
  },
  {
    id: 'trabajo',
    label: 'Trabajo',
    emoji: '💼',
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
  },
  {
    id: 'busqueda',
    label: 'Búsqueda laboral',
    emoji: '🎯',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
  },
  {
    id: 'diseno',
    label: 'Diseño / UI',
    emoji: '🎨',
    bg: 'bg-pink-50',
    text: 'text-pink-700',
    border: 'border-pink-200',
  },
  {
    id: 'diplomatura',
    label: 'Diplomatura',
    emoji: '📚',
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    border: 'border-violet-200',
  },
  {
    id: 'personal',
    label: 'Personal',
    emoji: '🌱',
    bg: 'bg-stone-100',
    text: 'text-stone-600',
    border: 'border-stone-200',
  },
]
