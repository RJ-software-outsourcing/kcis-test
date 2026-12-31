import { generatePaper } from '../../../components/paper/generate'
import type { Blueprint, PaperItemInput, PartOut, Passage } from '../../../components/paper/types'
import { seededRandom, shuffle } from '../../../components/quiz/util'
import type { QuizImage } from '../../../components/quiz/types'

export const forms = ['A', 'B', 'C', 'D', 'E']

export function formTools(seed: number, pic: (n: number, alt: string) => QuizImage) {
  const random = seededRandom(seed)
  const write = (prompt: string, answer: string, points = 2, n?: number): Extract<PaperItemInput, { kind: 'write' }> => ({
    kind: 'write', prompt, answer, points, lines: 2, images: n ? [pic(n, prompt)] : undefined,
  })
  const choice = (prompt: string, answer: string, options: string[], n?: number, alt = ''): Extract<PaperItemInput, { kind: 'choice' }> => ({
    kind: 'choice', prompt, answer, options, points: 2, keepOrder: true,
    images: n ? [pic(n, alt)] : undefined,
  })
  // Spread correct positions across a set without a fixed A-B-C pattern.
  const positions = (size: number) => {
    const order = shuffle([0, 1, 2], random)
    return shuffle(Array.from({ length: size }, (_, k) => order[k % 3]), random)
  }
  const choices = (rows: [string, string, string, string][], scenes = false) => {
    const slots = positions(rows.length)
    return rows.map(([q, a, b, c], k) => {
      const options = shuffle([b, c], random)
      options.splice(slots[k], 0, a)
      return choice(scenes ? '' : q, a, options, scenes ? k + 5 : undefined, q)
    })
  }
  const match = (pairs: string[][], pictures: boolean): PaperItemInput => {
    const rights = pairs.map(p => p[1])
    let order = shuffle(rights, random)
    while (order.some((r, j) => r === rights[j])) order = shuffle(rights, random)
    return {
      kind: 'match', pairs: pairs.map(([left, right]) => ({ left, right })), rightOrder: order,
      rightImages: pictures ? Object.fromEntries(rights.map((r, k) => [r, pic(k + 1, r)])) : undefined,
    }
  }
  const part = (title: string, items: PaperItemInput[], passage?: Passage, bank?: string[]): PartOut => ({
    title, items, passage, bank,
  })
  const wordTasks = (l: {
    pictures: string[][]
    meanings: Record<string, string>
    gaps: [string, string][]
    box: string[]
    example: string
    starters: string[]
  }) => [
    part('Match each word to its picture.', [match(l.pictures, true)]),
    part('Match each word to its meaning.', [match(Object.entries(l.meanings), false)]),
    part('Fill in the blanks. Use four words from the box.', l.gaps.map(([s, a]) => choice(s, a, l.box)), undefined, l.box),
    part('Choose one word. Write a complete sentence.', [write('Use the word as shown.', l.example)], undefined, l.starters),
  ]
  return { random, write, choice, choices, part, wordTasks }
}

export function buildPaper(track: 'it' | 'lt', form: string, sectionTitles: string[], sections: PartOut[][]) {
  const i = forms.indexOf(form)
  const name = track.toUpperCase() + ' Final · Form ' + form
  const blueprint: Blueprint = {
    track, name,
    sections: sections.map((parts, section) => ({
      title: 'Section ' + (section + 1) + ': ' + sectionTitles[section],
      parts: parts.map((out, index) => ({
        key: track + '-final-' + section + '-' + index, skill: out.title, make: () => out,
      })),
    })),
  }
  const paper = generatePaper(blueprint, { seed: i, writing: true, number: i + 1 })
  return { ...paper, id: track + '-final-' + form + '-' + paper.createdAt.toString(36), title: name }
}
