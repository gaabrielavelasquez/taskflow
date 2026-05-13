'use client'

import { useState, useRef, useEffect } from 'react'
import type { Area, Zone, Task } from '@/lib/types'
import { AREAS, ZONES } from '@/lib/types'
import { createTask } from '@/app/actions'

interface Props {
  onAdd: (task: Task) => void
  onClose: () => void
}

export default function AddTaskModal({ onAdd, onClose }: Props) {
  const [text, setText] = useState('')
  const [area, setArea] = useState<Area>('personal')
  const [zone, setZone] = useState<Zone>('hoy')
  const [priority, setPriority] = useState(false)
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!text.trim() || loading) return

    setLoading(true)
    try {
      const newTask = await createTask(text.trim(), area, zone, priority)
      onAdd(newTask)
      onClose()
    } catch {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
    if (e.key === 'Escape') onClose()
  }

  return (
    <div
      className="fixed inset-0 bg-black/30 backdrop-blur-[2px] flex items-end z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-full rounded-t-3xl pb-safe animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1 bg-gray-200 rounded-full" />
        </div>

        <div className="px-5 pt-4 pb-8">
          {/* Text input */}
          <textarea
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="¿Qué tenés que hacer?"
            rows={2}
            className="w-full text-[17px] text-gray-900 placeholder-gray-300 bg-transparent border-none outline-none resize-none leading-snug mb-5"
          />

          {/* Area selector */}
          <div className="mb-4">
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Área
            </p>
            <div className="flex flex-wrap gap-2">
              {AREAS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setArea(a.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all active:scale-95 ${
                    area === a.id
                      ? `${a.bg} ${a.text} ring-1 ring-inset ${a.border}`
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-150'
                  }`}
                >
                  <span>{a.emoji}</span>
                  <span>{a.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Zone selector */}
          <div className="mb-5">
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Zona
            </p>
            <div className="flex gap-2">
              {ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setZone(z.id)}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all active:scale-95 ${
                    zone === z.id
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {z.shortLabel}
                </button>
              ))}
            </div>
          </div>

          {/* Priority toggle */}
          <button
            type="button"
            onClick={() => setPriority(!priority)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border transition-all mb-5 ${
              priority
                ? 'bg-amber-50 border-amber-200 text-amber-700'
                : 'bg-gray-50 border-gray-200 text-gray-500'
            }`}
          >
            <span className="text-sm font-medium">Marcar como prioritaria</span>
            <svg className="w-5 h-5" fill={priority ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </button>

          {/* Submit */}
          <button
            onClick={() => handleSubmit()}
            disabled={!text.trim() || loading}
            className="w-full py-3.5 bg-gray-900 text-white font-semibold rounded-2xl hover:bg-gray-800 active:bg-gray-950 active:scale-[0.98] transition-all disabled:opacity-30 text-sm"
          >
            {loading ? 'Guardando...' : 'Agregar tarea'}
          </button>
        </div>
      </div>
    </div>
  )
}
