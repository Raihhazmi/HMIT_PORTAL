import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center gap-8">
      <h1 className="text-5xl font-bold text-blue-400">HMIT Portal</h1>
      <div className="flex gap-4">
        <Link href="/sertifikat" className="px-6 py-3 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 hover:border-blue-500 transition">
          🏆 Cek Sertifikat
        </Link>
        <Link href="/kontak" className="px-6 py-3 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 hover:border-blue-500 transition">
          📩 Hubungi Kami
        </Link>
      </div>
    </main>
  )
}