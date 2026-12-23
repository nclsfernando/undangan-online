import { supabase } from './supabase'

const BUCKET = 'invitation-photos'

// kecilkan foto HP sebelum diunggah (sisi terpanjang 1600px, JPEG)
async function shrink(file) {
  let bitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error('Format foto tidak didukung. Gunakan JPG atau PNG.')
  }
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const context = canvas.getContext('2d')
  context.fillStyle = '#fff'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve, reject) =>
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error('Foto gagal diproses.'))), 'image/jpeg', 0.82))
}

export async function uploadPhoto(file) {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.')
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Silakan login untuk mengunggah foto.')

  const path = `${user.id}/${globalThis.crypto.randomUUID()}.jpg`
  const { error } = await supabase.storage.from(BUCKET).upload(path, await shrink(file), { contentType: 'image/jpeg' })
  if (error) {
    throw new Error(/bucket not found/i.test(error.message)
      ? 'Penyimpanan foto belum dibuat di Supabase.'
      : `Gagal mengunggah: ${error.message}`)
  }
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
}
