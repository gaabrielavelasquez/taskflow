'use client'

import { useState } from 'react'
import type { Task, Zone } from '@/lib/types'
import { ZONES, AREAS } from '@/lib/types'
import { updateTaskDone, updateTaskZone, deleteTask, updateTaskPriority } from '@/app/actions'

interface Props {
  task: Task
  onUpdate: (id: string, changes: Partial<Task>) => void
  onDelete: (id: string) => void
}

const zoneColors: Record<Zone, string> = {
  hoy: '#EF4444',
  manana: '#F59E0B',
  'esta-semana': '#22C55E',
  despues: '#9CA3AF',
}

export default function TaskCard({ task, onUpdate, onDelete }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const area = AREAS.find((a) => a.id === task.area)!

  const handleToggleDone = async () => {
    onUpdate(task.id, { done: !task.done })
    await updateTaskDone(task.id, !task.done)
  }

  const handleMoveZone = async (zone: Zone) => {
    setMenuOpen(false)
    onUpdate(task.id, { zone })
    await updateTaskZone(task.id, zone)
  }

  const handleDelete = async () => {
    setMenuOpen(false)
    onDelete(task.id)
    await deleteTask(task.id)
  }

  const handleTogglePriority = async () => {
    onUpdate(task.id, { priority: !task.priority })
    await updateTaskPriority(task.id, !task.priority)
  }

  return (
    <div className="relative animate-fadeIn">
      <div
        className={`bg-white rounded-2xl px-4 py-3.5 flex items-start gap-3 shadow-sm border border-gray-100 transition-opacity duration-300 overflow-hidden ${
          task.done ? 'opacity-60' : ''
        }`}
      >
        {/* Zone indicator strip */}
        <div
          className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
          style={{ backgroundColor: zoneColors[task.zone] }}
        />

        {/* Checkbox */}
        <button
          onClick={handleToggleDone}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200 ${
            task.done
              ? 'bg-gray-400 border-gray-400'
              : 'border-gray-300 hover:border-gray-500 active:scale-90'
          }`}
          aria-label={task.done ? 'Marcar como pendiente' : 'Marcar como hecha'}
        >
          {task.done && (
            <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p
            className={`text-sm text-gray-800 leading-relaxed transition-all duration-300 ${
              task.done ? 'line-through text-gray-400' : ''
            }`}
          >
            {task.text}
          </p>
          <span className={`area-badge mt-1.5 ${area.bg} ${area.text}`}>
            <span>{area.emoji}</span>
            <span>{area.label}</span>
          </span>
        </div>

        {/* Priority button */}
        <button
          onClick={handleTogglePriority}
          className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-xl transition-colors -mr-1 ${
            task.priority
              ? 'text-amber-400 hover:text-amber-300'
              : 'text-gray-200 hover:text-amber-300'
          }`}
          aria-label={task.priority ? 'Quitar prioridad' : 'Marcar como prioritaria'}
        >
          <svg className="w-4 h-4" fill={task.priority ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        </button>

        {/* Menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors -mr-1"
          aria-label="Opciones"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <circle cx="10" cy="4" r="1.5" />
            <circle cx="10" cy="10" r="1.5" />
            <circle cx="10" cy="16" r="1.5" />
          </svg>
        </button>
      </div>

      {/* Zone move menu */}
      {menuOpen && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setMenuOpen(false)} />
          <div className="absolute right-0 top-full mt-2 z-30 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 animate-fadeIn min-w-max">
            <p className="text-xs text-gray-400 font-medium px-2 py-1 mb-1">Mover a zona</p>
            <div className="flex gap-1.5 mb-2">
              {ZONES.map((zone) => (
                <button
                  key={zone.id}
                  onClick={() => handleMoveZone(zone.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-xl transition-all ${
                    task.zone === zone.id
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 active:scale-95'
                  }`}
                >
                  {zone.shortLabel}
                </button>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-1">
              <button
                onClick={handleDelete}
                className="w-full text-left px-2 py-1.5 text-xs text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium"
              >
                Eliminar tarea
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
