// Lagu klasik domain publik, dibunyikan langsung di browser (nada kotak musik)
export const songs = [
  { id: '', name: 'Tanpa musik' },
  { id: 'canon', name: 'Canon in D (Pachelbel)' },
  { id: 'bridal', name: 'Bridal Chorus (Wagner)' },
  { id: 'ode', name: 'Ode to Joy (Beethoven)' },
  { id: 'custom', name: 'Lagu sendiri (URL MP3)' },
]

// [nada MIDI, ketukan]
const tracks = {
  canon: { beat: 0.62, notes: [[78, 2], [76, 2], [74, 2], [73, 2], [71, 2], [69, 2], [71, 2], [73, 2], [74, 1], [78, 1], [81, 1], [79, 1], [78, 1], [74, 1], [78, 1], [76, 1], [74, 1], [71, 1], [74, 1], [81, 1], [79, 1], [83, 1], [81, 1], [79, 1]], bass: [50, 45, 47, 42, 43, 38, 43, 45] },
  bridal: { beat: 0.6, notes: [[67, 1], [72, 0.75], [72, 0.25], [72, 2], [67, 1], [74, 0.75], [71, 0.25], [72, 2], [67, 1], [72, 0.75], [77, 0.25], [77, 1], [76, 0.75], [74, 0.25], [72, 1], [71, 0.75], [72, 0.25], [74, 2]], bass: [48, 55, 48, 53, 55] },
  ode: { beat: 0.55, notes: [[76, 1], [76, 1], [77, 1], [79, 1], [79, 1], [77, 1], [76, 1], [74, 1], [72, 1], [72, 1], [74, 1], [76, 1], [76, 1.5], [74, 0.5], [74, 2], [76, 1], [76, 1], [77, 1], [79, 1], [79, 1], [77, 1], [76, 1], [74, 1], [72, 1], [72, 1], [74, 1], [76, 1], [74, 1.5], [72, 0.5], [72, 2]], bass: [48, 43, 48, 43, 48, 43, 48, 48] },
}

function synth({ beat, notes, bass }) {
  const Context = window.AudioContext || window.webkitAudioContext
  if (!Context) return null
  let context
  let timer
  let end = 0

  function tone(midi, at, length, volume) {
    const gain = context.createGain()
    gain.gain.setValueAtTime(volume, at)
    gain.gain.exponentialRampToValueAtTime(0.001, at + length + 0.6)
    gain.connect(context.destination)
    for (const [ratio, level] of [[1, 1], [2, 0.25]]) {
      const oscillator = context.createOscillator()
      const partial = context.createGain()
      oscillator.frequency.value = ratio * 440 * 2 ** ((midi - 69) / 12)
      partial.gain.value = level
      oscillator.connect(partial).connect(gain)
      oscillator.start(at)
      oscillator.stop(at + length + 0.7)
    }
  }

  function loop() {
    const start = context.currentTime + 0.1
    let at = start
    for (const [midi, beats] of notes) {
      tone(midi, at, beats * beat, 0.12)
      at += beats * beat
    }
    const step = (at - start) / bass.length
    bass.forEach((midi, i) => tone(midi, start + i * step, step, 0.07))
    end = at
  }

  return {
    async play() {
      if (!context) {
        context = new Context()
        loop()
        // context.currentTime berhenti saat di-pause, jadi ulangan tidak menumpuk
        timer = setInterval(() => { if (context.currentTime > end - 0.3) loop() }, 200)
      }
      await context.resume()
    },
    pause() {
      context?.suspend()
    },
    stop() {
      clearInterval(timer)
      context?.close()
      context = null
    },
  }
}

export function createPlayer(music, url) {
  if (tracks[music]) return synth(tracks[music])
  if ((music === 'custom' || !music) && /^https?:\/\//i.test(url || '')) {
    const audio = new Audio(url)
    audio.loop = true
    return { play: () => audio.play(), pause: () => audio.pause(), stop: () => audio.pause() }
  }
  return null
}
