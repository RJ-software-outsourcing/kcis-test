import { useSyncExternalStore } from 'react'
import type { Answer, Paper, PaperRecord } from './types'

// All papers of an exam (finished and in progress) in one localStorage entry.
const key = (examId: string) => `kcis:${examId}:papers:v1`
/** Handwriting strokes of a paper's items are saved under this prefix (see HandwritingPad). */
export const padPrefix = (paperId: string) => `kcis:pad:${paperId}/`

const listeners = new Set<() => void>()
const cache = new Map<string, PaperRecord[]>()

function load(examId: string): PaperRecord[] {
  let list = cache.get(examId)
  if (!list) {
    list = []
    try {
      list = JSON.parse(localStorage.getItem(key(examId)) ?? '[]') as PaperRecord[]
    } catch {
      // storage unavailable (private mode etc.) — papers live in memory only
    }
    cache.set(examId, list)
  }
  return list
}

function save(examId: string, list: PaperRecord[]) {
  cache.set(examId, list)
  try {
    localStorage.setItem(key(examId), JSON.stringify(list))
  } catch {
    // ignore (quota)
  }
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

function update(examId: string, id: string, f: (r: PaperRecord) => PaperRecord) {
  save(
    examId,
    load(examId).map((r) => (r.paper.id === id ? f(r) : r)),
  )
}

export function usePapers(examId: string) {
  const list = useSyncExternalStore(subscribe, () => load(examId))
  return {
    list,
    get: (id: string) => list.find((r) => r.paper.id === id),
    add(paper: Paper) {
      save(examId, [...load(examId), { paper, answers: {}, marks: {}, elapsedMs: 0 }])
    },
    answer(id: string, itemId: string, a: Answer) {
      update(examId, id, (r) => ({ ...r, answers: { ...r.answers, [itemId]: a } }))
    },
    mark(id: string, itemId: string, right: boolean) {
      update(examId, id, (r) => ({ ...r, marks: { ...r.marks, [itemId]: right } }))
    },
    addTime(id: string, ms: number) {
      update(examId, id, (r) => ({ ...r, elapsedMs: r.elapsedMs + ms }))
    },
    handIn(id: string) {
      update(examId, id, (r) => ({ ...r, handedInAt: Date.now() }))
    },
    finish(id: string) {
      update(examId, id, (r) => ({ ...r, finishedAt: r.finishedAt ?? Date.now() }))
    },
    remove(id: string) {
      save(
        examId,
        load(examId).filter((r) => r.paper.id !== id),
      )
      try {
        for (const k of Object.keys(localStorage)) if (k.startsWith(padPrefix(id))) localStorage.removeItem(k)
      } catch {
        // ignore
      }
    },
  }
}

// "✍️ Writing parts" checkbox, remembered per exam.
const writingKey = (examId: string) => `kcis:${examId}:papers-writing`

export function loadWriting(examId: string): boolean {
  try {
    return localStorage.getItem(writingKey(examId)) !== 'false'
  } catch {
    return true
  }
}

export function saveWriting(examId: string, on: boolean) {
  try {
    localStorage.setItem(writingKey(examId), String(on))
  } catch {
    // ignore
  }
}
