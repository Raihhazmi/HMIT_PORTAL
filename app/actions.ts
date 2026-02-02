'use server'

import { createClient } from '@/utils/supabase/server'
import { z } from 'zod'

// --- LOGIKA 1: CEK SERTIFIKAT ---
const certificateSchema = z.object({
  code: z.string().min(3, "Kode terlalu pendek"),
})

export async function checkCertificate(formData: FormData) {
  const code = formData.get('code')
  
  const parsed = certificateSchema.safeParse({ code })
  if (!parsed.success) {
    return { error: "Format kode tidak valid." }
  }

  // PERBAIKAN DI SINI: Tambahkan 'await' sebelum createClient()
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('certificate_code', parsed.data.code)
    .single()

  if (error || !data) {
    return { error: "Sertifikat tidak ditemukan." }
  }

  if (data.is_revoked) {
    return { error: "Sertifikat ini telah DICABUT/DIBATALKAN." }
  }

  return { 
    success: true, 
    data: {
      recipient: data.recipient_name,
      course: data.course_name,
      date: data.issue_date
    }
  }
}

// --- LOGIKA 2: KIRIM KONTAK ---
const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().optional(),
  message: z.string().min(5),
})

export async function submitContact(prevState: any, formData: FormData) {
  const rawData = {
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
  }

  const parsed = contactSchema.safeParse(rawData)
  
  if (!parsed.success) {
    return { message: "Data tidak lengkap.", status: "error" }
  }

  // PERBAIKAN DI SINI: Tambahkan 'await' sebelum createClient()
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('contacts')
    .insert(parsed.data)

  if (error) {
    return { message: "Gagal mengirim pesan.", status: "error" }
  }

  return { message: "Pesan berhasil dikirim!", status: "success" }
}