export const templates = [
  { id: '1', name: 'The Classic', category: 'Classic' },
  { id: '2', name: 'Modern Romance', category: 'Modern' },
  { id: '3', name: 'Eternal Bloom', category: 'Floral' },
  { id: '4', name: 'Minimal Elegance', category: 'Minimalist' },
  { id: '5', name: 'Golden Memories', category: 'Luxury' },
  { id: '6', name: 'Soft Garden', category: 'Garden' },
]

// ilustrasi pasangan sebagai pengganti foto pada contoh
const demo = (from, to) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="600" height="800" fill="url(#g)"/><circle cx="430" cy="210" r="130" fill="#fff" opacity=".18"/><g transform="translate(-40 0)"><g fill="#1f1a18"><path d="M150 800c0-190 30-330 105-352 75 22 105 162 105 352z"/><ellipse cx="258" cy="372" rx="56" ry="68"/></g><g fill="#f4ebe0"><path d="M270 800c20-180 50-290 110-318 70 24 120 150 150 318z"/></g><g fill="#3a2a22"><ellipse cx="358" cy="418" rx="50" ry="60"/><path d="M370 364c60 0 66 90 36 130 8-60-6-92-36-130z"/></g></g></svg>`)}`

// satu orang, tepat di tengah (untuk foto mempelai)
const person = (from, to, body) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="600" height="800" fill="url(#g)"/><g fill="${body}"><path d="M120 800c0-200 80-320 180-320s180 120 180 320z"/><ellipse cx="300" cy="350" rx="92" ry="112"/></g></svg>`)}`

export const sample = {
  heroPhoto: demo('#c9b29b', '#6f5a4c'),
  groomPhoto: person('#a9b4bd', '#4d5a66', '#1f1a18'),
  bridePhoto: person('#d8bab3', '#865f5c', '#f4ebe0'),
  gallery: [demo('#b9bfa6', '#5f664c'), demo('#d9c3a0', '#7b6544'), demo('#aab5c4', '#4f5969'), demo('#c9aec0', '#6c5064')].join('\n'),
  story: 'Kenalan | Januari 2025 | Pertama bertemu di acara teman.\nLamaran | Maret 2026 | Dua keluarga sepakat melangkah bersama.',
  groomFamily: 'Keluarga Bapak Santoso',
  brideFamily: 'Keluarga Ibu Lestari',
  id: 'contoh',
  music: 'canon',
  groom: 'Aditya',
  bride: 'Anindya',
  date: '2027-06-20',
  time: '09:00',
  venue: 'Semarang, Indonesia',
  address: 'Semarang, Jawa Tengah',
  description: 'Dengan penuh rasa syukur, kami mengundang Anda untuk hadir di hari bahagia kami.',
}
