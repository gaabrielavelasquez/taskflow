'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

const DIGITS = 8

type Step = 'email' | 'code'

export default function LoginPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('email')
  const [email, setEmail] = useState('')
  const [digits, setDigits] = useState<string[]>(Array(DIGITS).fill(''))
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const code = digits.join('')

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: true },
    })

    if (error) {
      setError(
        error.message.toLowerCase().includes('rate limit')
          ? 'Demasiados intentos. Esperá unos minutos e intentá de nuevo.'
          : 'No se pudo enviar el código. Intentá de nuevo.'
      )
      setLoading(false)
    } else {
      setStep('code')
      setLoading(false)
    }
  }

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: 'email',
    })

    if (error) {
      setError('Código incorrecto o vencido. Revisá el email.')
      setDigits(Array(DIGITS).fill(''))
      inputRefs.current[0]?.focus()
      setLoading(false)
    } else {
      router.push('/')
      router.refresh()
    }
  }

  const handleDigitChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[index] = digit
    setDigits(next)
    if (digit && index < DIGITS - 1) inputRefs.current[index + 1]?.focus()
  }

  const handleDigitKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, DIGITS)
    if (!pasted) return
    const next = [...digits]
    pasted.split('').forEach((d, i) => { next[i] = d })
    setDigits(next)
    const focusIndex = Math.min(pasted.length, DIGITS - 1)
    inputRefs.current[focusIndex]?.focus()
  }

  if (step === 'code') {
    return (
      <div className="min-h-screen bg-[#F7F7F5] flex items-center justify-center p-6">
        <div className="w-full max-w-sm animate-fadeIn">
          <div className="text-center mb-10">
            <div className="text-4xl mb-3">📬</div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">Revisá tu email</h1>
            <p className="text-gray-500 text-sm">
              Mandamos un código de 6 dígitos a{' '}
              <span className="font-medium text-gray-700">{email}</span>
            </p>
          </div>

          <form onSubmit={handleVerifyCode} className="space-y-3">
            <div className="flex gap-2 justify-center" onPaste={handlePaste}>
              {digits.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el }}
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  value={d}
                  onChange={(e) => handleDigitChange(i, e.target.value)}
                  onKeyDown={(e) => handleDigitKeyDown(i, e)}
                  autoFocus={i === 0}
                  className="w-11 h-14 bg-white rounded-xl border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-all text-center text-2xl font-mono"
                />
              ))}
            </div>
            {error && <p className="text-red-500 text-sm px-1">{error}</p>}
            <button
              type="submit"
              disabled={loading || code.length !== DIGITS}
              className="w-full py-3.5 bg-gray-900 text-white font-medium rounded-2xl hover:bg-gray-800 active:bg-gray-950 transition-all disabled:opacity-40 text-base"
            >
              {loading ? 'Verificando...' : 'Entrar'}
            </button>
          </form>

          <div className="mt-6 text-center space-y-2">
            <button
              onClick={() => handleSendCode({ preventDefault: () => {} } as React.FormEvent)}
              disabled={loading}
              className="text-xs text-gray-400 hover:text-gray-600 underline transition-colors disabled:opacity-40"
            >
              Reenviar código
            </button>
            <span className="text-gray-300 text-xs mx-2">·</span>
            <button
              onClick={() => { setStep('email'); setDigits(Array(DIGITS).fill('')); setError('') }}
              className="text-xs text-gray-400 hover:text-gray-600 underline transition-colors"
            >
              Cambiar email
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F7F7F5] flex items-center justify-center p-6">
      <div className="w-full max-w-sm animate-fadeIn">
        <div className="text-center mb-10">
          <div className="text-4xl mb-3">✅</div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-1">TaskFlow</h1>
          <p className="text-gray-500 text-sm">Tu gestor personal de tareas</p>
        </div>

        <form onSubmit={handleSendCode} className="space-y-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Tu email"
            required
            autoFocus
            className="w-full px-4 py-3.5 bg-white rounded-2xl border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-300 transition-all text-base"
          />
          {error && <p className="text-red-500 text-sm px-1">{error}</p>}
          <button
            type="submit"
            disabled={loading || !email}
            className="w-full py-3.5 bg-gray-900 text-white font-medium rounded-2xl hover:bg-gray-800 active:bg-gray-950 transition-all disabled:opacity-40 text-base"
          >
            {loading ? 'Enviando...' : 'Recibir código'}
          </button>
        </form>
      </div>
    </div>
  )
}
