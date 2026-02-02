'use client'

import { useFormState } from 'react-dom'
import { submitContact } from '../actions'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const initialState = {
  message: '',
  status: '',
}

export default function ContactPage() {
  const [state, formAction] = useFormState(submitContact, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === 'success') {
      formRef.current?.reset()
      gsap.fromTo(".toast-success", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 })
    }
  }, [state])

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-slate-800 p-8 rounded-2xl border border-slate-700">
        <h1 className="text-3xl font-bold mb-6 text-blue-400">Hubungi HMIT</h1>

        <form ref={formRef} action={formAction} className="space-y-4">
          <input name="name" type="text" placeholder="Nama Lengkap" required className="w-full bg-slate-900 border border-slate-600 rounded p-3" />
          <input name="email" type="email" placeholder="Email" required className="w-full bg-slate-900 border border-slate-600 rounded p-3" />
          <input name="subject" type="text" placeholder="Subjek" className="w-full bg-slate-900 border border-slate-600 rounded p-3" />
          <textarea name="message" rows={4} placeholder="Pesan Anda..." required className="w-full bg-slate-900 border border-slate-600 rounded p-3"></textarea>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 font-bold py-3 rounded transition">
            Kirim Pesan
          </button>
        </form>

        {state.status === 'success' && (
          <div className="toast-success mt-4 p-3 bg-green-500/20 text-green-400 text-center rounded border border-green-500">
            ✅ {state.message}
          </div>
        )}
        {state.status === 'error' && (
          <div className="mt-4 p-3 bg-red-500/20 text-red-400 text-center rounded border border-red-500">
            ❌ {state.message}
          </div>
        )}
      </div>
    </div>
  )
}