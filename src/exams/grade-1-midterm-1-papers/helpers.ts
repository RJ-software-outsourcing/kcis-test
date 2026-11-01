import type { ChoiceItem, MultiItem, WriteItem } from '../../components/quiz/types'
import type { Look, Passage } from '../../components/paper/types'

export { choice, matches, order, select, write } from '../grade-1-midterm-1/helpers'

/** True / False, in that order. */
export const tf = (statement: string, isTrue: boolean): ChoiceItem => ({
  kind: 'choice',
  prompt: statement,
  options: ['True', 'False'],
  keepOrder: true,
  answer: isTrue ? 'True' : 'False',
})

/** Several rows sharing the same options (word bank, a / an, sort into the table). */
export const rows = (options: string[], list: [prompt: string, answer: string][], prompt?: string): MultiItem => ({
  kind: 'multi',
  prompt,
  options,
  rows: list.map(([p, answer]) => ({ prompt: p, answer })),
})

/** A question answered in a complete sentence; `answer` is the model answer (none: about you). */
export const sentence = (prompt: string, answer?: string): WriteItem => ({ kind: 'write', prompt, answer, lines: 2 })

/** Builds a passage from `[look, text]` pairs. */
export const passage = (title: string, source: string, blocks: [Look, string][]): Passage => ({
  title,
  source,
  blocks: blocks.map(([look, text]) => ({ look, text })),
})
