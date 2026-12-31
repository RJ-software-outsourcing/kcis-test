import type { Passage } from '../../../../components/paper/types'
import { buildPaper, forms, formTools } from '../shared'
import { animals } from './animals'
import { sounds } from './phonics'
import { frogs, plants, type Article } from './reading'
import { words } from './vocabulary'

const images = import.meta.glob<string>('../../images/IT-*.jpg', { eager: true, query: '?url', import: 'default' })
const pic = (n: number, alt: string) => ({ src: images['../../images/IT-' + n + '.jpg'], alt })

export const itTitles = forms.map((_, i) => [frogs[i].title, plants[i].title, animals[i].title].join(' · '))

export function makeITForm(form: string) {
  const i = forms.indexOf(form)
  const s = sounds[i]
  const { wordTasks, choices, choice, part, write } = formTools(1700 + i, (n, alt) => pic(4 * i + n, alt))
  const vocabulary = wordTasks(words[i])
  const listen = (rows: typeof s.missing) => choices(rows.map(([, ...row]) => row))
    .map((item, k) => ({ ...item, speak: rows[k][0] }))
  const phonics = [
    part('Listen to each word. Choose the missing letters.', listen(s.missing)),
    part('Listen and read each question. Choose one word.', listen(s.compare)),
    part('Look at the pictures. Choose the word that fits.', choices(s.endings).map((it, k) => ({
      ...it, images: [pic(31 + 2 * i + k, k ? 'An action' : 'A group')],
    }))),
    part('Listen and write each whole word.', s.spell.map((word, k) => ({
      ...write('', word), lines: 1, speak: word, images: [pic(21 + 2 * i + k, 'Spelling picture ' + (k + 1))],
    }))),
    part('Words to Know. Choose the word that fits each sentence.', choices(s.sight)),
  ]
  const passage = (article: Article): Passage => ({
    title: article.title,
    blocks: article.paragraphs.map(([n, text], k) => ({
      look: 'text', text, image: pic(n, article.title + ', part ' + (k + 1)),
    })),
  })
  const reading = (article: Article) => {
    const story = passage(article)
    return [
      part('Read the text. Choose the best answer.', choices(article.choices), story),
      part('Choose True or False for each statement.', article.facts!.map(([q, yes]) =>
        choice(q, yes ? 'True' : 'False', ['True', 'False'])), story),
      part('Use the text. Answer in complete sentences.', article.writing.map(([q, a]) => write(q, a, 3)), story),
    ]
  }
  const babies = animals[i]
  const skills = [part('Choose one answer for each of the first three questions. Then write in complete sentences.', [
    ...choices(babies.choices), ...babies.writing.map(([q, a]) => write(q, a, 4)),
  ], passage(babies))]
  return buildPaper('it', form, [
    'Vocabulary (18%)', 'Phonics and Words to Know (36%)',
    'Reading · Frogs and supporting details (16%)', 'Reading · Sunflower life cycle (16%)',
    'Reading skills · Baby animals and author’s purpose (14%)',
  ], [vocabulary, phonics, reading(frogs[i]), reading(plants[i]), skills])
}
