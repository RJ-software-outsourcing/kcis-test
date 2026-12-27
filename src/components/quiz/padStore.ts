/** Each point stores horizontal position as a fraction of width, vertical pixels and pen width. */
export type Stroke = [number, number, number][]

const store = new Map<string, Stroke[]>()

// Exams reuse item ids such as mix/0. Persisted practice papers already own their keys.
export const quizPadId = (examId: string, id: string) => `quiz:${examId}:${id}`

export function clearQuizPads(examId: string, prefix: string) {
  const start = quizPadId(examId, prefix)
  for (const key of store.keys()) if (key.startsWith(start)) store.delete(key)
}

export function loadStrokes(id: string, persist: boolean): Stroke[] {
  const mem = store.get(id)
  if (mem || !persist) return mem ?? []
  try {
    return JSON.parse(localStorage.getItem(id) ?? '[]') as Stroke[]
  } catch {
    return []
  }
}

export function saveStrokes(id: string, strokes: Stroke[], persist: boolean) {
  store.set(id, strokes)
  if (!persist) return
  try {
    // Round the points so a saved paper stays small.
    const compact = strokes.map(s => s.map(([x, y, w]) =>
      [Math.round(x * 1000) / 1000, Math.round(y), Math.round(w * 10) / 10]))
    localStorage.setItem(id, JSON.stringify(compact))
  } catch {
    // Keep the in-memory copy when local storage is full.
  }
}
