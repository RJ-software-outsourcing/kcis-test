import { seededRandom, shuffle } from '../quiz/util'
import { gradeItem } from './grade'
import type {
  Blueprint,
  GenCtx,
  Paper,
  PaperItemInput,
  PaperPart,
  PaperRecord,
  PaperSection,
  PartGen,
  PartOut,
  Rand,
} from './types'

/** `n` different elements, in random order. */
export const pick = <T>(r: Rand, arr: readonly T[], n: number): T[] => shuffle(arr, r).slice(0, n)
export const pickOne = <T>(r: Rand, arr: readonly T[]): T => arr[Math.floor(r() * arr.length)]

/** Makes a part, or its tap version when writing is off (undefined: leave the part out). */
function makePart(gen: PartGen, r: Rand, ctx: GenCtx): PartOut | undefined {
  if (gen.writing && !ctx.writing) return gen.tap?.(r, ctx)
  return gen.make(r, ctx)
}

const withIds = (key: string, out: PartOut, prefix: string): PaperPart => ({
  ...out,
  key,
  items: out.items.map((it, i) => ({ ...it, id: `${prefix}/${i}` })),
})

const newId = (track: string, now: number) => `${track}-${now.toString(36)}`

export function generatePaper(bp: Blueprint, o: { seed: number; writing: boolean; number: number }): Paper {
  const r = seededRandom(o.seed)
  const now = Date.now()
  const sections: PaperSection[] = bp.sections.map((s, si) => {
    const story = s.stories ? pickOne(r, s.stories) : undefined
    const ctx: GenCtx = { writing: o.writing, story }
    const parts: PaperPart[] = []
    s.parts.forEach((gen) => {
      const out = makePart(gen, r, ctx)
      if (out) parts.push(withIds(gen.key, out, `${si}/${parts.length}`))
    })
    return { title: typeof s.title === 'function' ? s.title(story ?? '') : s.title, parts }
  })
  return {
    id: newId(bp.track, now),
    track: bp.track,
    title: `${bp.name} #${o.number}`,
    createdAt: now,
    writing: o.writing,
    sections,
  }
}

// ---------------------------------------------------------------------------
// Weak spots
// ---------------------------------------------------------------------------

/** Every part type of the blueprints, with what is needed to make it on its own. */
export function partRegistry(blueprints: Blueprint[]) {
  const reg = new Map<string, { gen: PartGen; track: Blueprint['track']; stories?: string[] }>()
  for (const bp of blueprints)
    for (const s of bp.sections) for (const gen of s.parts) reg.set(gen.key, { gen, track: bp.track, stories: s.stories })
  return reg
}

/** How many of the last finished papers with a part type count for its error rate. */
const RECENT = 3

export interface WeakStat {
  key: string
  skill: string
  track: Blueprint['track']
  earned: number
  total: number
  /** Papers counted */
  papers: number
}

const finished = (records: PaperRecord[]) =>
  records.filter((r) => r.finishedAt).sort((a, b) => b.finishedAt! - a.finishedAt!)

/** Points of a part type in the last RECENT finished papers that had it. */
export function weakStats(records: PaperRecord[], blueprints: Blueprint[]): WeakStat[] {
  const reg = partRegistry(blueprints)
  const stats = new Map<string, WeakStat>()
  for (const rec of finished(records)) {
    const seen = new Set<string>()
    for (const s of rec.paper.sections)
      for (const p of s.parts) {
        const info = reg.get(p.key)
        if (!info) continue
        const st = stats.get(p.key) ?? { key: p.key, skill: info.gen.skill, track: info.track, earned: 0, total: 0, papers: 0 }
        if (st.papers >= RECENT && !seen.has(p.key)) continue
        if (!seen.has(p.key)) {
          seen.add(p.key)
          st.papers++
        }
        for (const it of p.items) {
          const g = gradeItem(it, rec.answers[it.id], rec.marks[it.id])
          st.earned += g?.earned ?? 0
          st.total += g?.total ?? 0
        }
        stats.set(p.key, st)
      }
  }
  return [...stats.values()]
    .filter((s) => s.total > 0)
    .sort((a, b) => errorRate(b) - errorRate(a) || b.total - b.earned - (a.total - a.earned))
}

export const errorRate = (s: { earned: number; total: number }) => (s.total ? 1 - s.earned / s.total : 0)

/** Most weak part types in one weak-spot paper. */
const MAX_WEAK = 8
/** Most missed questions of one part type asked again. */
const MAX_MISSED = 3

/**
 * A paper made of the part types with mistakes (worst first): the questions that were
 * missed (with their story), then a new part of each of those types.
 */
export function weakPaper(
  records: PaperRecord[],
  blueprints: Blueprint[],
  o: { seed: number; writing: boolean; number: number },
): Paper | undefined {
  const reg = partRegistry(blueprints)
  const weak = weakStats(records, blueprints)
    .filter((s) => s.earned < s.total)
    .slice(0, MAX_WEAK)
  if (!weak.length) return undefined
  const r = seededRandom(o.seed)

  // 1. Missed questions, grouped by the part they came from (so a story stays with its questions).
  const missed: PaperPart[] = []
  for (const w of weak) {
    const seen = new Set<string>()
    let count = 0
    for (const rec of finished(records)) {
      for (const s of rec.paper.sections)
        for (const p of s.parts) {
          if (p.key !== w.key || count >= MAX_MISSED) continue
          const items: PaperItemInput[] = []
          for (const it of p.items) {
            if (count >= MAX_MISSED) break
            if (it.kind === 'write' && !o.writing) continue
            const g = gradeItem(it, rec.answers[it.id], rec.marks[it.id])
            if (!g || g.earned === g.total) continue
            const { id: _, ...input } = it
            const sig = JSON.stringify(input)
            if (seen.has(sig)) continue
            seen.add(sig)
            items.push(input)
            count++
          }
          if (items.length)
            missed.push(withIds(p.key, { title: p.title, passage: p.passage, bank: p.bank, items }, `0/${missed.length}`))
        }
    }
  }

  // 2. A new part of each weak type.
  const fresh: PaperPart[] = []
  for (const w of weak) {
    const info = reg.get(w.key)!
    const story = info.stories ? pickOne(r, info.stories) : undefined
    const out = makePart(info.gen, r, { writing: o.writing, story })
    if (out) fresh.push(withIds(w.key, out, `${missed.length ? 1 : 0}/${fresh.length}`))
  }

  const now = Date.now()
  const sections: PaperSection[] = []
  if (missed.length) sections.push({ title: '🔁 Try again: questions you missed', parts: missed })
  sections.push({ title: '🆕 New questions of the same kinds', parts: fresh })
  return {
    id: newId('review', now),
    track: 'review',
    title: `Weak-Spot Paper #${o.number}`,
    createdAt: now,
    writing: o.writing,
    sections: sections.filter((s) => s.parts.length),
  }
}
