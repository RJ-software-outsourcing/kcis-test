import type { ReactNode } from 'react'
import { restoreAudio } from '../celebrate/audio'
import type { ItemHelp, Result } from './types'

/** Seeded PRNG (mulberry32), so a shared seed reproduces the same order. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function shuffle<T>(arr: readonly T[], random: () => number = Math.random): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Apple ships novelty voices (Zarvox, Trinoids, Bubbles…) that can be picked when no voice is set.
const NOVELTY =
  /albert|bad news|bahh|bells|boing|bubbles|cellos|eddy|flo|fred|good news|grandma|grandpa|jester|junior|kathy|organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox/i
// Natural-sounding en-US voices, best first (iOS/macOS, Chrome, Edge/Windows).
const PREFERRED = [
  'Samantha',
  'Ava',
  'Allison',
  'Susan',
  'Nicky',
  'Google US English',
  'Microsoft Aria',
  'Microsoft Jenny',
  'Microsoft Zira',
]

let voice: SpeechSynthesisVoice | null | undefined

function pickVoice(): SpeechSynthesisVoice | null {
  const all = window.speechSynthesis.getVoices()
  const en = all.filter((v) => /^en[-_]US$/i.test(v.lang) && !NOVELTY.test(v.name))
  const score = (v: SpeechSynthesisVoice) => {
    const i = PREFERRED.findIndex((n) => v.name.startsWith(n))
    const rank = i < 0 ? PREFERRED.length : i
    const quality = /premium|enhanced|natural/i.test(v.name) ? 0 : 0.5
    return rank + quality
  }
  return en.sort((a, b) => score(a) - score(b))[0] ?? null
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  // Voices load asynchronously in most browsers.
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    voice = pickVoice()
  })
}

/** Reads `text` aloud; `pitch`/`rate` change the voice (e.g. Blankie Bear's high, cute voice). */
export function speak(text: string, { pitch = 1, rate = 0.9 }: { pitch?: number; rate?: number } = {}) {
  if (!('speechSynthesis' in window)) return
  if (!voice) voice = pickVoice()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  if (voice) u.voice = voice
  u.rate = rate
  u.pitch = pitch
  const synth = window.speechSynthesis
  u.onend = restoreAudio
  u.onerror = restoreAudio
  if (synth.speaking || synth.pending) synth.cancel()
  if (synth.paused) synth.resume()
  synth.speak(u)
}

/**
 * iOS only lets speech start from a tap. The first tap anywhere speaks a silent utterance,
 * so speech started later by a timer (Blankie Bear's cheer) is allowed.
 */
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const prime = () => {
    // A touch also generates a click. Do this once, and never queue a
    // second silent utterance behind a real word.
    window.removeEventListener('touchend', prime, { capture: true })
    window.removeEventListener('click', prime, { capture: true })
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) return
    const u = new SpeechSynthesisUtterance('Hi')
    u.lang = 'en-US'
    u.volume = 0
    u.onend = restoreAudio
    u.onerror = restoreAudio
    window.speechSynthesis.speak(u)
  }
  window.addEventListener('touchend', prime, { capture: true, once: true })
  window.addEventListener('click', prime, { capture: true, once: true })
}

export function SpeakButton({ text, label }: { text: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => speak(text)}
      className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center gap-2 rounded-full bg-sky-100 px-3 text-2xl text-sky-800 active:bg-sky-200"
      aria-label={label ?? 'Listen'}
    >
      🔊{label && <span className="text-lg font-semibold">{label}</span>}
    </button>
  )
}

/** Renders `___` as an underlined blank; fills it with `fill` when given. */
export function WithBlanks({ text, fill }: { text: string; fill?: string | string[] }) {
  const parts = text.split(/_{3,}/)
  const out: ReactNode[] = []
  parts.forEach((p, i) => {
    out.push(<span key={`t${i}`}>{p}</span>)
    const f = Array.isArray(fill) ? fill[i] : fill
    if (i < parts.length - 1)
      out.push(
        <span
          key={`b${i}`}
          className={`mx-0.5 inline-block min-w-14 border-b-4 text-center ${
            f ? 'border-emerald-500 font-bold text-emerald-700' : 'border-slate-400'
          }`}
        >
          {f ?? ' '}
        </span>,
      )
  })
  return <>{out}</>
}

export function Card({
  number,
  help,
  result,
  children,
}: {
  number: number
  help?: ItemHelp
  result?: Result
  children: ReactNode
}) {
  const border =
    result === 'correct' || result === 'done'
      ? 'border-emerald-400'
      : result === 'wrong'
        ? 'border-rose-400'
        : 'border-slate-200'
  return (
    <div className={`relative rounded-2xl border-2 bg-white px-4 pb-4 shadow-sm sm:px-5 sm:pb-5 ${help ? 'pt-8' : 'pt-4 sm:pt-5'} ${border}`}>
      <span className="absolute -top-3 -left-3 flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold text-white shadow">
        {number}
      </span>
      {help && (
        <details>
          <summary
            aria-label={`Help for question ${number}`}
            className="absolute -top-5 right-3 flex min-h-12 min-w-12 cursor-pointer items-center rounded-lg text-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden"
          >
            <span className="flex items-center gap-1.5 rounded-full border border-sky-300 bg-sky-50 px-3 py-0.5 text-xl font-semibold">
              <span aria-hidden="true" className="flex size-5 items-center justify-center rounded-full border-2 text-sm font-bold">i</span>
              Help
            </span>
          </summary>
          <div className="mb-4 space-y-2 rounded-xl bg-sky-50 p-4 text-xl leading-relaxed text-slate-800">
            <p className="font-bold text-sky-900">{help.term}</p>
            <p>{help.definition}</p>
            <p><span className="font-semibold">Example</span> · {help.example}</p>
            {result ? (
              <p className="border-t border-sky-200 pt-2 whitespace-pre-line">{help.reason}</p>
            ) : (
              <details className="border-t border-sky-200">
                <summary className="min-h-12 cursor-pointer py-2 font-semibold text-sky-800">Explain this question</summary>
                <p className="whitespace-pre-line">{help.reason}</p>
              </details>
            )}
          </div>
        </details>
      )}
      {children}
    </div>
  )
}

export function Btn({
  children,
  onClick,
  tone = 'plain',
  disabled,
}: {
  children: ReactNode
  onClick: () => void
  tone?: 'plain' | 'primary' | 'good' | 'bad'
  disabled?: boolean
}) {
  const tones = {
    plain: 'bg-slate-100 text-slate-800 active:bg-slate-200',
    primary: 'bg-indigo-600 text-white active:bg-indigo-700',
    good: 'bg-emerald-600 text-white active:bg-emerald-700',
    bad: 'bg-amber-500 text-white active:bg-amber-600',
  }
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`min-h-12 rounded-xl px-4 text-lg font-semibold disabled:opacity-40 ${tones[tone]}`}
    >
      {children}
    </button>
  )
}
