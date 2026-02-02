'use client'

import { useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { checkCertificate } from '../actions'

export default function CertificatePage() {
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setResult(null)

    const formData = new FormData(event.currentTarget)
    const res = await checkCertificate(formData)

    setLoading(false)
    setResult(res)
  }

  useGSAP(() => {
    if (result) {
      gsap.fromTo("#result-card", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 })
    }
  }, [result])

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Cek Validitas Sertifikat</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="code" type="text" placeholder="Masukkan Kode Sertifikat" required 
            className="w-full p-3 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded font-bold hover:bg-blue-700 transition">
            {loading ? 'Memeriksa...' : 'Cek Sekarang'}
          </button>
        </form>

        {result?.error && (
          <div id="result-card" className="mt-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded">
            🚫 {result.error}
          </div>
        )}

        {result?.success && (
          <div id="result-card" className="mt-6 p-6 bg-green-50 text-green-900 border border-green-200 rounded text-center">
            <div className="text-4xl mb-2">🏆</div>
            <h3 className="text-xl font-bold">{result.data.recipient}</h3>
            <p className="text-sm text-slate-500">Telah Menyelesaikan:</p>
            <p className="font-semibold text-lg">{result.data.course}</p>
            <p className="text-xs text-slate-400 mt-4">Tanggal: {result.data.date}</p>
          </div>
        )}
      </div>
    </div>
  )
}