import type { Passage } from '../../../components/paper/types'
import { shuffle } from '../../../components/quiz/util'
import { buildPaper, forms, formTools } from './shared'
import { language } from './language'
import { poems, type Reading } from './poems'
import { finales, plays } from './plays'

export { forms } from './shared'
const images = import.meta.glob<string>('../images/[A-E]-*.jpg', { eager: true, query: '?url', import: 'default' })

// Form letters are permanent. Every choice, pair, reading and illustration stays
// in the same place when a family reprints a form or checks it against the key.
export function makeForm(form: string) {
  const i = forms.indexOf(form)
  const l = language[i], poem = poems[i], play = plays[i], last = finales[i]
  const pic = (n: number, alt: string) => ({ src: images['../images/' + form + '-' + n + '.jpg'], alt })
  const { random, write, choice, choices, part, wordTasks } = formTools(410 + i, pic)
  const vocabulary = wordTasks(l)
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
  return buildPaper('lt', form, sectionTitles, [vocabulary, grammar, poetry, drama, skills])
}
