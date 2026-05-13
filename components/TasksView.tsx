'use client'

import { useState } from 'react'
import type { Task, Zone, Area } from '@/lib/types'
import { ZONES, AREAS } from '@/lib/types'
import TaskCard from './TaskCard'
import AddTaskModal from './AddTaskModal'
import { clearCompleted } from '@/app/actions'

interface Props {
  initialTasks: Task[]
  dateStr: string
}

const zoneColors: Record<Zone, string> = {
  hoy: '#EF4444',
  manana: '#F59E0B',
  'esta-semana': '#22C55E',
  despues: '#9CA3AF',
}

export default function TasksView({ initialTasks, dateStr }: Props) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [activeArea, setActiveArea] = useState<Area | 'all'>('all')
  const [onlyPriority, setOnlyPriority] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [clearingDone, setClearingDone] = useState(false)

  const filteredTasks = tasks
    .filter((t) => activeArea === 'all' || t.area === activeArea)
    .filter((t) => !onlyPriority || t.priority)

  const tasksByZone = (zone: Zone) => {
    const zoneTasks = filteredTasks.filter((t) => t.zone === zone)
    const pending = zoneTasks.filter((t) => !t.done)
    const done = zoneTasks.filter((t) => t.done)
    return [...pending, ...done]
  }

  const hasCompleted = tasks.some((t) => t.done)
  const totalPending = tasks.filter((t) => !t.done).length

  const handleUpdate = (id: string, changes: Partial<Task>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)))
  }

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const handleAdd = (task: Task) => {
    setTasks((prev) => [...prev, task])
  }

  const handleClearCompleted = async () => {
    setClearingDone(true)
    setTasks((prev) => prev.filter((t) => !t.done))
    await clearCompleted()
    setClearingDone(false)
  }

  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      {/* Header */}
      <header className="sticky top-0 bg-[#F7F7F5]/90 backdrop-blur-sm z-10 px-5 pt-12 pb-3 border-b border-gray-100/50">
        <div className="flex items-end justify-between mb-1">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">TaskFlow</h1>
            <p className="text-sm text-gray-400 capitalize mt-0.5">{dateStr}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-200">{totalPending}</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">pendientes</p>
          </div>
        </div>

        {/* Area tabs */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pt-3 -mx-5 px-5 pb-1">
          <button
            onClick={() => setActiveArea('all')}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeArea === 'all'
                ? 'bg-gray-900 text-white'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-300'
            }`}
          >
            Todo
          </button>
          {AREAS.map((a) => (
            <button
              key={a.id}
              onClick={() => setActiveArea(activeArea === a.id ? 'all' : a.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeArea === a.id
                  ? `${a.bg} ${a.text} ring-1 ring-inset ${a.border}`
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-300'
              }`}
            >
              <span>{a.emoji}</span>
              <span>{a.label}</span>
            </button>
          ))}
          <button
            onClick={() => setOnlyPriority(!onlyPriority)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              onlyPriority
                ? 'bg-amber-400 text-white'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-300'
            }`}
          >
            <svg className="w-3 h-3" fill={onlyPriority ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            Prioritarias
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="px-5 pt-5 pb-28 space-y-7">
        {ZONES.map((zone) => {
          const zoneTasks = tasksByZone(zone.id)
          if (zoneTasks.length === 0) return null
          const pendingCount = zoneTasks.filter((t) => !t.done).length

          return (
            <section key={zone.id}>
              {/* Zone header */}
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="zone-dot"
                  style={{ backgroundColor: zoneColors[zone.id] }}
                />
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                  {zone.label}
                </h2>
                {pendingCount > 0 && (
                  <span className="text-xs text-gray-300 font-medium">{pendingCount}</span>
                )}
              </div>

              {/* Tasks */}
              <div className="space-y-2">
                {zoneTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </section>
          )
        })}

        {/* Empty state */}
        {filteredTasks.length === 0 && (
          <div className="text-center py-16 animate-fadeIn">
            <p className="text-4xl mb-3">✨</p>
            <p className="text-gray-400 text-sm">
              {activeArea === 'all' ? 'No tenés tareas todavía.' : 'No hay tareas en esta área.'}
            </p>
            <p className="text-gray-300 text-xs mt-1">Tocá + para agregar una.</p>
          </div>
        )}

        {/* Clear completed */}
        {hasCompleted && (
          <div className="text-center pt-2">
            <button
              onClick={handleClearCompleted}
              disabled={clearingDone}
              className="text-xs text-gray-400 hover:text-red-400 transition-colors disabled:opacity-50 underline underline-offset-2"
            >
              {clearingDone ? 'Limpiando...' : 'Limpiar completadas'}
            </button>
          </div>
        )}
      </main>

      {/* Floating add button */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-8 right-5 w-14 h-14 bg-gray-900 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl font-light hover:bg-gray-800 active:scale-95 transition-all z-30"
        aria-label="Agregar tarea"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </button>

      {/* Add task modal */}
      {showModal && <AddTaskModal onAdd={handleAdd} onClose={() => setShowModal(false)} />}
    </div>
  )
}
