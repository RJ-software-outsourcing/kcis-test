import { generatePaper } from '../../../components/paper/generate'
import type { Blueprint, PaperItemInput, PartOut, Passage } from '../../../components/paper/types'
import { seededRandom, shuffle } from '../../../components/quiz/util'
import { language } from './language'
import { poems, type Reading } from './poems'
import { finales, plays } from './plays'

export const forms = ['A', 'B', 'C', 'D', 'E']
const images = import.meta.glob<string>('../images/*.jpg', { eager: true, query: '?url', import: 'default' })

// Form letters are permanent. Every choice, pair, reading and illustration stays
// in the same place when a family reprints a form or checks it against the key.
export function makeForm(form: string) {
  const i = forms.indexOf(form)
  const l = language[i], poem = poems[i], play = plays[i], last = finales[i]
  const random = seededRandom(410 + i)
  const pic = (n: number, alt: string) => ({ src: images['../images/' + form + '-' + n + '.jpg'], alt })
  const write = (prompt: string, answer: string, points = 2, n?: number): PaperItemInput => ({
    kind: 'write', prompt, answer, points, lines: 2, images: n ? [pic(n, prompt)] : undefined,
  })
  const choice = (prompt: string, answer: string, options: string[], n?: number, alt = ''): PaperItemInput => ({
    kind: 'choice', prompt, answer, options, points: 2, keepOrder: true,
    images: n ? [pic(n, alt)] : undefined,
  })
  // Spread correct positions across a set without a fixed A-B-C pattern.
  const positions = (size: number) => {
    const order = shuffle([0, 1, 2], random)
    return shuffle(Array.from({ length: size }, (_, k) => order[k % 3]), random)
  }
  const choices = (rows: Reading['choices'], scenes = false) => {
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
  const vocabulary = [
    part('Match each word to its picture.', [match(l.pictures, true)]),
    part('Match each word to its meaning.', [match(Object.entries(l.meanings), false)]),
    part('Fill in the blanks. Use four words from the box.', l.gaps.map(([s, a]) => choice(s, a, l.box)), undefined, l.box),
    part('Choose one word. Write a complete sentence.', [write('Use the word as shown.', l.example)], undefined, l.starters),
  ]
  const { cast: [a, b], lines, tell, ask, reply, title } = l.comic
  const panels = [
    [a + ': ' + lines[0], b + ': ' + lines[1]],
    [a + ': ' + lines[2], b + ': ' + lines[3]],
    [b + ': ' + lines[4], a + ': ' + tell[0] + ' ___.'],
    [b + ': ' + ask[0] + ' ___?', a + ': ' + reply],
  ]
  const whSlots = shuffle([0, 0, 1, 1], random)
  const grammar = [
    part('Choose the ' + l.target + ' sentence that matches each picture.', choices(l.scenes, true)),
    part('Read the plan and the replies. Complete each question.', l.questions.map(([word, other, rest, response], k) =>
      choice('___ ' + rest + '\n' + response, word, whSlots[k] ? [other, word] : [word, other])),
    { title: l.plan[0], blocks: [{ text: l.plan[1], look: 'text', image: pic(26, l.plan[2]) }] }),
    part('Write an exclamatory sentence for each picture.', l.feelings.map(([subject, example], k) =>
      write('What could you say about ' + subject + '?', example, 4, 9 + k))),
    part('Write an imperative sentence. Start with the words given.', l.commands.map(([s, example], k) =>
      write(s + '\n' + (k ? 'Don’t' : 'Please') + ' ___', example, 3, 11 + k))),
    part('Read the comic. Finish both lines so the conversation makes sense.', [
      write(a + ': ' + tell[0] + ' ___\nWrite a declarative sentence.', tell[1], 3),
      write(b + ': ' + ask[0] + ' ___\nWrite an interrogative sentence.', ask[1], 3),
    ], { title, panels: true, blocks: panels.map((pair, k) => ({
      text: pair.join('\n'), look: 'text', image: pic(13 + k, title + ', panel ' + (k + 1)),
    })) }),
  ]
  const reading = (text: Reading, passage: Passage) => [
    part('Choose the best answer.', choices(text.choices), passage),
    part('Choose True or False for each sentence.', text.facts.map(([s, fact]) =>
      choice(s, fact ? 'True' : 'False', ['True', 'False'])), passage),
    part('Answer in complete sentences.', text.writing.map(([s, example]) => write(s, example)), passage),
  ]
  const poetry = reading(poem, {
    title: poem.title,
    blocks: [0, 1, 2, 3].map(k => ({
      text: poem.lines.slice(4 * k, 4 * k + 4).join('\n'), look: 'text', image: pic(17 + k, poem.title + ', verse ' + (k + 1)),
    })),
  })
  const drama = reading(play, {
    title: play.title,
    blocks: [
      { text: 'Characters: ' + play.cast + '\nSetting: ' + play.setting, look: 'text' },
      ...[0, 2, 5, 8].map((start, k) => ({
        text: play.lines.slice(start, [2, 5, 8, 10][k]).join('\n'), look: 'text' as const,
        image: pic(22 + k, play.title + ', scene ' + (k + 1)),
      })),
    ],
  })
  const [who, quote] = last.lines[last.quoteLine].split(': ')
  const speakers = last.cast[0].split(' and ')
  const [cast, element, speaker] = choices([
    ['Who are the two characters in this play?', ...last.cast],
    last.element,
    ['Who says these words?  “' + quote + '”', who, speakers.find(s => s !== who)!, 'Both characters'],
  ])
  const skills = [part('Read the play and the poem. Answer the questions.', [
    write('Where does the play take place? Write the setting.', last.setting),
    cast, element,
    write('Find a word in the poem that rhymes with ' + last.rhyme[0] + '.', last.rhyme[1]),
    speaker,
  ], {
    title: last.title,
    blocks: [
      { text: 'Setting: ' + last.setting, look: 'text' },
      { text: last.lines.join('\n'), look: 'text', image: pic(21, last.title) },
      { text: last.poem, look: 'title' },
      { text: last.verse.join('\n'), look: 'text' },
    ],
  })]
  const sectionTitles = ['Vocabulary (18%)', 'Language and Conventions (36%)', 'Reading Comprehension - Poetry (20%)',
    'Reading Comprehension - Drama (16%)', 'Reading Skills - Elements of Drama and Poetry (10%)']
  const name = 'LT Final · Form ' + form
  const blueprint: Blueprint = {
    track: 'lt', name,
    sections: [vocabulary, grammar, poetry, drama, skills].map((parts, section) => ({
      title: 'Section ' + (section + 1) + ': ' + sectionTitles[section],
      parts: parts.map((out, index) => ({
        key: 'lt-final-' + section + '-' + index, skill: out.title, make: () => out,
      })),
    })),
  }
  const paper = generatePaper(blueprint, { seed: i, writing: true, number: i + 1 })
  return { ...paper, id: 'lt-final-' + form + '-' + paper.createdAt.toString(36), title: name }
}
