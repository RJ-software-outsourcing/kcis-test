import type { Answer, PaperItem, PaperRecord } from './types'

export interface Points {
  earned: number
  total: number
}

const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '')

/** Tappable tokens of a `select` item (one per word). */
export const selectTokens = (text: string) => text.split(/\s+/)

/** Points an item is worth (one per blank / pair / row / word to find). */
export function itemTotal(item: PaperItem): number {
  switch (item.kind) {
    case 'choice':
    case 'write':
      return item.points ?? 1
    case 'multi':
      return item.rows.length
    case 'match':
      return item.pairs.length
    case 'select': {
      const targets = new Set(item.answers.map(norm))
      return selectTokens(item.text).filter((t) => targets.has(norm(t))).length
    }
    case 'pieces':
      return item.answers.length
    default:
      return 1
  }
}

/** Indexes of the `select` tokens that are answers / may be tapped or not. */
export function selectTargets(item: Extract<PaperItem, { kind: 'select' }>) {
  const tokens = selectTokens(item.text)
  const targets = new Set(item.answers.map(norm))
  const optional = new Set((item.optional ?? []).map(norm))
  return {
    tokens,
    isTarget: (i: number) => targets.has(norm(tokens[i])),
    isOptional: (i: number) => optional.has(norm(tokens[i])),
  }
}

/** Has the child given an answer (all rows / pairs / pieces)? */
export function isAnswered(item: PaperItem, a: Answer | undefined): boolean {
  if (!a) return false
  switch (a.kind) {
    case 'choice':
      return !!a.value
    case 'multi':
      return item.kind === 'multi' && item.rows.every((_, i) => a.value[i])
    case 'match':
      return item.kind === 'match' && item.pairs.every((_, i) => a.value[i])
    case 'select':
    case 'pieces':
      return a.value.length > 0
    case 'order':
      return item.kind === 'order' && a.value.length === item.pieces.length
    case 'write':
      return a.strokes > 0
  }
}

/**
 * Points earned. Handwriting needs the grown-up's mark (`undefined` until checked).
 * Tapping a wrong word in a select/pieces item takes a point off (not below 0).
 */
export function gradeItem(item: PaperItem, a: Answer | undefined, mark?: boolean): Points | undefined {
  const total = itemTotal(item)
  if (item.kind === 'write') return mark === undefined ? (a ? undefined : { earned: 0, total }) : { earned: mark ? total : 0, total }
  if (!a) return { earned: 0, total }
  switch (item.kind) {
    case 'choice':
      return { earned: a.kind === 'choice' && a.value === item.answer ? total : 0, total }
    case 'multi': {
      if (a.kind !== 'multi') return { earned: 0, total }
      return { earned: item.rows.filter((r, i) => a.value[i] === r.answer).length, total }
    }
    case 'match': {
      if (a.kind !== 'match') return { earned: 0, total }
      return { earned: item.pairs.filter((p, i) => a.value[i] === p.right).length, total }
    }
    case 'select': {
      if (a.kind !== 'select') return { earned: 0, total }
      const { isTarget, isOptional } = selectTargets(item)
      const right = a.value.filter(isTarget).length
      const wrong = a.value.filter((i) => !isTarget(i) && !isOptional(i)).length
      return { earned: Math.max(0, right - wrong), total }
    }
    case 'pieces': {
      if (a.kind !== 'pieces') return { earned: 0, total }
      const targets = new Set(item.answers)
      const right = a.value.filter((i) => targets.has(i)).length
      const wrong = a.value.length - right
      return { earned: Math.max(0, right - wrong), total }
    }
    case 'order': {
      if (a.kind !== 'order') return { earned: 0, total }
      const ok = a.value.length === item.pieces.length && a.value.every((p, i) => item.pieces[p] === item.pieces[i])
      return { earned: ok ? 1 : 0, total }
    }
  }
}

export const allItems = (r: PaperRecord) =>
  r.paper.sections.flatMap((s) => s.parts.flatMap((p) => p.items.map((item) => ({ item, part: p, section: s }))))

/** Score of a paper (or of one of its sections). Unchecked handwriting counts as 0. */
export function score(r: PaperRecord, sectionIndex?: number): Points {
  const sections = sectionIndex === undefined ? r.paper.sections : [r.paper.sections[sectionIndex]]
  let earned = 0
  let total = 0
  for (const s of sections)
    for (const p of s.parts)
      for (const it of p.items) {
        const g = gradeItem(it, r.answers[it.id], r.marks[it.id])
        total += itemTotal(it)
        earned += g?.earned ?? 0
      }
  return { earned, total }
}

export function responseCount(items: PaperItem[], answers: PaperRecord['answers']) {
  let answered = 0
  let total = 0
  for (const item of items) {
    const answer = answers[item.id]
    if (item.kind === 'match') {
      total += item.pairs.length
      if (answer?.kind === 'match') answered += item.pairs.filter((_, i) => answer.value[i]).length
    } else {
      total++
      if (isAnswered(item, answer)) answered++
    }
  }
  return { answered, total }
}

export const writingItems = (r: PaperRecord) => allItems(r).filter(({ item }) => item.kind === 'write')

export const face = (pct: number) => (pct === 1 ? '🏆' : pct >= 0.8 ? '🌟' : pct >= 0.5 ? '👍' : '💪')
