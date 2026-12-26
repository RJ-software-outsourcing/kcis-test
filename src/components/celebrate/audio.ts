// Shared Web Audio helpers: synthesized sounds, no audio files, works offline.

let ctx: AudioContext | null = null

// A context can be interrupted by speech, a tab switch or the iPad lock screen.
// Only replace it on a real gesture, after a previous resume had time to work.
let resumeStarted: number | undefined
let primed: AudioContext | null = null

function playbackSession() {
  try {
    const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession
    if (session && session.type !== 'playback') session.type = 'playback'
  } catch {
    // The browser may not allow choosing a session type.
  }
}

function resume(c: AudioContext) {
  if (c.state === 'running') {
    resumeStarted = undefined
    return
  }
  if (c.state === 'closed') return
  resumeStarted ??= performance.now()
  void c.resume().catch(() => {
    // A later user gesture can unlock audio.
  })
}

export function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null
  try {
    if (!ctx || ctx.state === 'closed') {
      const Context = window.AudioContext ??
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Context) return null
      playbackSession()
      ctx = new Context()
      resumeStarted = undefined
      ctx.onstatechange = () => {
        if (ctx?.state === 'running') resumeStarted = undefined
        else primed = null
      }
    }
    resume(ctx)
    return ctx
  } catch {
    return null
  }
}

/** Reconnect an existing session after speech or returning from the background. */
export function restoreAudio() {
  if (!ctx || ctx.state === 'closed' || document.hidden) return
  playbackSession()
  resume(ctx)
}

function unlock() {
  if (ctx && ctx.state !== 'running' && resumeStarted !== undefined &&
      performance.now() - resumeStarted > 1000) {
    const stalled = ctx
    stalled.onstatechange = null
    ctx = null
    if (stalled.state !== 'closed') void stalled.close().catch(() => {})
  }
  playbackSession()
  const c = audio()
  if (!c || primed === c) return
  const src = c.createBufferSource()
  src.buffer = c.createBuffer(1, 1, c.sampleRate)
  src.connect(c.destination)
  src.start()
  primed = c
}

if (typeof window !== 'undefined') {
  for (const type of ['pointerup', 'touchend', 'click', 'keydown'])
    window.addEventListener(type, unlock, { capture: true, passive: true })
  window.addEventListener('pageshow', restoreAudio)
  document.addEventListener('visibilitychange', restoreAudio)
}

export interface ToneOpts {
  type?: OscillatorType
  from: number
  to?: number
  start: number
  dur: number
  gain: number
  /** Vibrato: rate in Hz and depth in Hz. */
  vib?: [number, number]
}

export function tone(c: AudioContext, { type = 'sine', from, to = from, start, dur, gain, vib }: ToneOpts) {
  const t0 = c.currentTime + start
  const osc = c.createOscillator()
  const g = c.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(from, t0)
  osc.frequency.exponentialRampToValueAtTime(to, t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(g).connect(c.destination)
  if (vib) {
    const lfo = c.createOscillator()
    const depth = c.createGain()
    lfo.frequency.value = vib[0]
    depth.gain.value = vib[1]
    lfo.connect(depth).connect(osc.frequency)
    lfo.start(t0)
    lfo.stop(t0 + dur + 0.05)
  }
  osc.start(t0)
  osc.stop(t0 + dur + 0.05)
}

export interface NoiseOpts {
  start: number
  dur: number
  gain: number
  filter?: BiquadFilterType
  freqFrom: number
  freqTo?: number
  attack?: number
}

let noiseBuffer: AudioBuffer | null = null

export function noise(c: AudioContext, { start, dur, gain, filter = 'lowpass', freqFrom, freqTo = freqFrom, attack = 0.01 }: NoiseOpts) {
  if (!noiseBuffer) {
    noiseBuffer = c.createBuffer(1, c.sampleRate * 2, c.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  const t0 = c.currentTime + start
  const src = c.createBufferSource()
  src.buffer = noiseBuffer
  const f = c.createBiquadFilter()
  f.type = filter
  f.frequency.setValueAtTime(freqFrom, t0)
  f.frequency.exponentialRampToValueAtTime(freqTo, t0 + dur)
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  src.connect(f).connect(g).connect(c.destination)
  src.start(t0)
  src.stop(t0 + dur + 0.05)
}
