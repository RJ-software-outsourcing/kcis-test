import type { ChoiceItem, MatchItem } from '../../../components/quiz/types'
import { kinds, lesson, verbs } from './lesson'
import type { Kind, Verb } from './lesson'
import { links } from './links'
import type { LinkItem } from './links'
import { pictures } from './pictures'
import { topics } from './topics'
import { blanks } from './verbs'

export interface Card {
  id: string
  family: string
  format: 'identify' | 'find' | 'match' | 'blank' | 'picture' | 'link'
  focus: Kind | 'All four'
  title: string
  item: ChoiceItem | MatchItem | LinkItem
  reason: string
}

function explain(kind: Kind, line: string) {
  const start = line.split(' ')[0]
  switch (kind) {
    case 'Declarative':
      return `“${line}” gives us information. It tells us something about a person or thing.`
    case 'Interrogative':
      return `“${line}” asks for an answer. Notice “${start}” at the start and ? at the end.`
    case 'Imperative':
      return `“${line}” tells you what to do. ${start === 'Please' || line.includes('please')
        ? '“Please” makes the request polite.' : 'It starts with “' + start + '” and speaks directly to you.'}`
    case 'Exclamatory':
      return `“${line}” shows strong feeling. Read it with feeling and notice the ! at the end.`
  }
}

function sentenceCards([words, ...patterns]: typeof topics[number], topic: number): Card[] {
  const family = `topic-${topic}`
  const lines = words.split('|').map(word => patterns.map(pattern => pattern.replace('@', word)))
  const cards: Card[] = kinds.map((focus, i) => ({
    id: `${family}-identify-${i}`, family, format: 'identify', focus,
    title: 'What kind of sentence is this?',
    item: { kind: 'choice', prompt: lines[0][i], options: [...kinds], answer: focus },
    reason: explain(focus, lines[0][i]),
  }))

  for (const variant of [1, 2]) {
    const index = (topic + (variant === 1 ? 0 : 2)) % kinds.length
    const focus = kinds[index]
    const options = lines[variant]
    cards.push({
      id: `${family}-find-${variant}`, family, format: 'find', focus,
      title: `Which sentence is ${focus.toLowerCase()}?`,
      item: { kind: 'choice', options, answer: options[index] },
      reason: explain(focus, options[index]),
    })
  }

  cards.push({
    id: `${family}-match`, family, format: 'match', focus: 'All four',
    title: 'Match each sentence to its type.',
    item: {
      kind: 'match', sentences: true,
      pairs: kinds.map((right, i) => ({ left: lines[3][i], right })),
    },
    reason: kinds.map((kind, i) => `${kind} · ${lesson[kind].job} — “${lines[3][i]}”`).join('\n'),
  })
  return cards
}

// Offer one verb per job. Vary the distractors so seeing "request" or "ask"
// in the choices is never enough to give the answer away.
function optionsFor(verb: Verb, index: number, picture: boolean) {
  const question = verb === 'ask' || (picture && verb !== 'interrogate' && index % 3 === 0)
  const polite = verb === 'request' || (verb !== 'command' && index % 2 === 0)
  return ['declare', question ? 'ask' : 'interrogate', polite ? 'request' : 'command', 'exclaim']
}

function verbCard(index: number, verb: Verb, prompt: string, image?: { src: string; alt: string }): Card {
  const id = image ? `picture-${index}` : `verb-${verb}-${index}`
  const { kind, meaning } = verbs[verb]
  return {
    id, family: id, format: image ? 'picture' : 'blank', focus: kind,
    title: image ? 'Which verb fits what the speaker does?' : 'Which verb fills the blank?',
    item: {
      kind: 'choice', prompt, options: optionsFor(verb, index, !!image), answer: verb,
      images: image ? [{ ...image, scene: true }] : undefined,
    },
    reason: `${meaning} ${kind} sentences ${lesson[kind].job.toLowerCase()}.`,
  }
}

export const linkBank: Card[] = links.map(([prompt, answer, clue], i) => ({
  id: `link-${i}`, family: `link-${i}`, format: 'link', focus: answer,
  title: 'Link the sentence to its job and type.',
  item: { kind: 'link', prompt, answer, clue },
  reason: clue,
}))

export const bank: Card[] = [
  ...topics.flatMap(sentenceCards),
  ...(Object.keys(blanks) as (keyof typeof blanks)[]).flatMap(verb =>
    blanks[verb].map((prompt, i) => verbCard(i, verb, prompt)),
  ),
  ...pictures.map(([src, alt, line, verb], i) => verbCard(i, verb, line, { src, alt })),
  ...linkBank,
]

export const byId = new Map(bank.map(card => [card.id, card]))
