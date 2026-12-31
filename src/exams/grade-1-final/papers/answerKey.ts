import { itemTotal } from '../../../components/paper/grade'
import type { Paper, PaperPart } from '../../../components/paper/types'

export const letters = 'ABCDEF'
export const partPoints = (part: PaperPart) => part.items.reduce((sum, item) => sum + itemTotal(item), 0)

const labels = {
  it: ['Pictures', 'Meanings', 'Word box', 'Your sentence', 'Missing letters', 'Sound check', 'Endings', 'Spelling',
    'Words to Know', 'Frogs', 'True or false', 'Frog responses', 'Sunflowers', 'True or false', 'Plant responses', 'Baby animals'],
  lt: ['Pictures', 'Meanings', 'Word box', 'Your sentence', 'Sentence types', 'Questions', 'Exclamations', 'Commands',
    'Comic', 'Poem', 'True or false', 'Poem responses', 'Play', 'True or false', 'Play responses', 'Drama and poetry'],
}

interface KeyAnswer {
  text: string
  example?: boolean
}

/** Both displays use the form's item order and its fixed printed option order. */
export function makeAnswerKey(paper: Paper) {
  const isIT = paper.track === 'it'
  return paper.sections.flatMap(section => section.parts).map((part, index) => {
    const number = index + 1
    const answers: KeyAnswer[] = []
    const listening: { number: number; word: string }[] = []
    part.items.forEach((item, itemIndex) => {
      if (item.kind === 'match') {
        for (const pair of item.pairs) {
          const letter = letters[item.rightOrder!.indexOf(pair.right)]
          answers.push({ text: pair.left + '  -  ' + letter + '  (' + pair.right + ')' })
        }
      } else if (item.kind === 'choice' || item.kind === 'write') {
        // Part 5 shows lettered choices on the printed paper.
        const lettered = item.kind === 'choice' && number === 5
        const prefix = lettered ? letters[item.options.indexOf(item.answer)] + '.  ' : ''
        const fullWord = isIT && lettered ? '  (' + item.speak + ')' : ''
        const example = item.kind === 'write' && (isIT ? number !== 8 : number !== 16)
        answers.push({ text: prefix + item.answer + fullWord, example })
        if (item.speak) listening.push({ number: itemIndex + 1, word: item.speak })
      }
    })
    return { number, title: labels[isIT ? 'it' : 'lt'][index], points: partPoints(part), answers, listening }
  })
}
