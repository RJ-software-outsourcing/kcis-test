import { shuffle } from '../../components/quiz/util'
import { bank, byId } from './data/bank'
import { kinds } from './data/lesson'
import type { Card } from './data/bank'

type Attempt = 'correct' | 'wrong'
export interface Round {
  seed: number
  ids: string[]
  index: number
  first: Attempt[]
}

export interface Practice {
  seen: string[]
  missed: string[]
  round?: Round
}

const key = 'kcis:sentence-types:practice:v1'

export function loadPractice(): Practice {
  try {
    const saved: Practice = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (saved && Array.isArray(saved.seen) && Array.isArray(saved.missed) &&
      [...saved.seen, ...saved.missed, ...(saved.round?.ids ?? [])].every(id => byId.has(id))) {
      return saved
    }
  } catch {
    // Storage may be disabled.
  }
  return { seen: [], missed: [] }
}

export function savePractice(state: Practice) {
  try {
    localStorage.setItem(key, JSON.stringify(state))
  } catch {
    // Practice still works for this visit.
  }
}

const formats: Card['format'][] = ['identify', 'find', 'match', 'blank', 'picture']
const more: Card['format'][] = ['identify', 'find', 'identify', 'find', 'identify']

// A short round samples every available format. Favor new topics and give
// each sentence type a turn. Exhaust unseen cards before cycling the bank.
export function draw(size: number, seen: string[], random = Math.random) {
  const used = new Set(seen)
  const recent = new Set(seen.slice(-12).map(id => byId.get(id)?.family))
  const fresh = shuffle(bank.filter(card => !used.has(card.id)), random)
  const nextCycle = shuffle(bank.filter(card => used.has(card.id)), random)
  const ids: string[] = []
  const families = new Set<string>()
  const counts = { Declarative: 0, Interrogative: 0, Imperative: 0, Exclamatory: 0, 'All four': 0 }
  const slots: Card['format'][] = []
  while (ids.length < Math.min(size, bank.length)) {
    if (!slots.length) {
      const extra = shuffle(more, random).slice(0, Math.max(0, size - ids.length - formats.length))
      slots.push(...shuffle([...formats, ...extra], random))
    }
    const wanted = slots.shift()
    const pool = fresh.length ? fresh : nextCycle
    const least = Math.min(...kinds.map(kind => counts[kind]))
    let best = Infinity
    let index = 0
    for (let i = 0; i < pool.length; i++) {
      const { family, focus, format } = pool[i]
      const balance = focus === 'All four' ? 0 : Math.min(5, counts[focus] - least)
      const cost = (families.has(family) ? 100 : 0) + (format === wanted ? 0 : 20)
        + (recent.has(family) ? 1 : 0) + balance * 2
      if (cost < best) {
        best = cost
        index = i
      }
    }
    const [card] = pool.splice(index, 1)
    families.add(card.family)
    counts[card.focus]++
    ids.push(card.id)
  }
  return ids
}

// A correction in the same turn gives feedback, but never erases the first try.
// A clean first try in a later round takes the card off the review list.
export function record(state: Practice, attempt: Attempt): Practice {
  const round = state.round
  if (!round || round.first[round.index] || round.index >= round.ids.length) return state
  const id = round.ids[round.index]
  const seen = state.seen.length === bank.length ? [] : state.seen
  const missed = state.missed.filter(old => old !== id)
  if (attempt === 'wrong') missed.push(id)
  return {
    seen: [...seen.filter(old => old !== id), id],
    missed,
    round: { ...round, first: [...round.first, attempt] },
  }
}
