import { pick, pickOne } from '../../components/paper/generate'
import type { Blueprint, PartGen, Rand } from '../../components/paper/types'
import type { MatchItem, MultiItem } from '../../components/quiz/types'
import { shuffle } from '../../components/quiz/util'
import { vocabBlackout, vocabHenry, vocabMap } from '../grade-1-midterm-1/it/vocab'
import { choice, rows, write } from './helpers'
import { itStories, storyClues } from './stories'
import type { Story } from './stories'

// The Grade IE2 IT Midterm Review Sheet: Foundational Skills (Parts 1–4), Vocabulary
// (Parts 5–6), Reading Comprehension on one story (Parts 7–9).

// ---------------------------------------------------------------------------
// Section 1: Foundational Skills
// ---------------------------------------------------------------------------

/** Short-vowel words of U1W1–W5 (myView, Phonics workbook), by vowel. */
const WORDS: Record<string, string[]> = {
  a: ['sat', 'cat', 'hat', 'bat', 'mat', 'map', 'can', 'fan', 'man', 'van', 'bag', 'jam', 'ham', 'rat', 'pan', 'tap'],
  e: ['pen', 'hen', 'ten', 'net', 'pet', 'bed', 'red', 'web', 'jet', 'leg', 'men', 'wet', 'beg', 'vet'],
  i: ['sit', 'pin', 'big', 'pig', 'lip', 'zip', 'win', 'fin', 'kid', 'wig', 'six', 'hit', 'dig', 'mix'],
  o: ['hot', 'pot', 'top', 'mop', 'dog', 'log', 'fox', 'box', 'hop', 'cot', 'job', 'dot', 'nod', 'rob'],
  u: ['bug', 'sun', 'rug', 'cup', 'bus', 'nut', 'hug', 'tub', 'mud', 'run', 'fun', 'bun', 'cut', 'jug'],
}
/** U1W6 qu words */
const QU = ['queen', 'quit', 'quiz', 'quack', 'quilt']
const VOWELS = Object.keys(WORDS)

/** Likely misspellings of a word: another vowel, a doubled last letter, k for c, kw for qu. */
function misspell(r: Rand, w: string): string[] {
  if (w.startsWith('qu')) return [w.replace('qu', 'kw'), w.replace('qu', 'q')]
  const v = w.match(/[aeiou]/)![0]
  const other = pickOne(
    r,
    VOWELS.filter((x) => x !== v),
  )
  const swapped = w.replace(v, other)
  const end = w.startsWith('c') ? `k${w.slice(1)}` : w.endsWith('x') ? `${w.slice(0, -1)}ks` : `${w}${w.slice(-1)}`
  return [swapped, end]
}

/** Four words, each with a different vowel; one in three papers has a qu word. */
function dictationWords(r: Rand): string[] {
  const vs = pick(r, VOWELS, 4)
  const words = vs.map((v) => pickOne(r, WORDS[v]))
  if (r() < 0.4) words[3] = pickOne(r, QU)
  return words
}

const dictation: PartGen = {
  key: 'it-dictation',
  skill: 'Write the word you hear',
  writing: true,
  make: (r) => ({
    title: 'Write the word you hear. (Tap 🔊 to listen.)',
    items: dictationWords(r).map((w) => write(undefined, w, { speak: w })),
  }),
  tap: (r) => ({
    title: 'Tap 🔊 to hear each word. Tap the right spelling.',
    items: [
      {
        kind: 'multi',
        rows: dictationWords(r).map((w) => ({ speak: w, options: shuffle([w, ...misspell(r, w)], r), answer: w })),
      } satisfies MultiItem,
    ],
  }),
}

/** Words that differ only in the vowel, so the child has to listen to the middle sound. */
const MINIMAL = [
  ['bag', 'big', 'bug'], ['hat', 'hit', 'hot'], ['pan', 'pen', 'pin'], ['cap', 'cop', 'cup'],
  ['net', 'nut', 'not'], ['bed', 'bad', 'bud'], ['tap', 'tip', 'top'], ['fan', 'fin', 'fun'],
  ['ten', 'tan', 'tin'], ['sat', 'set', 'sit'], ['bat', 'bet', 'bit'], ['cat', 'cot', 'cut'],
  ['dig', 'dog', 'dug'], ['pet', 'pit', 'pot'], ['ham', 'him', 'hum'], ['pig', 'peg', 'pug'],
]

/** 🔊 one row: three words with different vowels, or three that differ only in the vowel. */
const hearRow = (r: Rand, mixed: boolean) => {
  const options = mixed ? pick(r, VOWELS, 3).map((v) => pickOne(r, WORDS[v])) : pickOne(r, MINIMAL)
  return { speak: pickOne(r, options), options }
}

const circleHear: PartGen = {
  key: 'it-hear',
  skill: 'Circle the word you hear',
  make: (r) => ({
    title: 'Tap 🔊 and tap the word you hear.',
    items: [
      {
        kind: 'multi',
        rows: [hearRow(r, true), hearRow(r, false), hearRow(r, r() < 0.5)].map((x) => ({ ...x, answer: x.speak })),
      } satisfies MultiItem,
    ],
  }),
}

/** A sentence with a key word for each vowel ("There is a bug on the window."). */
const SAME_SOUND: [sentence: string, word: string][] = [
  ['There is a bug on the window.', 'bug'],
  ['The sun is hot today.', 'sun'],
  ['I drink milk from a cup.', 'cup'],
  ['I like to play bat and ball with my dad.', 'bat'],
  ['The cat sleeps on the bed.', 'cat'],
  ['Mom has a red bag.', 'bag'],
  ['The hen sits on her eggs.', 'hen'],
  ['I have a pet fish.', 'pet'],
  ['I write with a pen.', 'pen'],
  ['The pig likes to play in the mud.', 'pig'],
  ['Please sit on the chair.', 'sit'],
  ['I can win the race!', 'win'],
  ['The dog runs fast.', 'dog'],
  ['The soup in the pot is hot.', 'pot'],
  ['A fox lives in the woods.', 'fox'],
]
const SHORT = { a: 'short a', e: 'short e', i: 'short i', o: 'short o', u: 'short u' } as Record<string, string>

const sameSound: PartGen = {
  key: 'it-same-sound',
  skill: 'Same short vowel sound',
  make: (r) => ({
    title: 'Choose the best answer for each question.',
    items: pick(r, SAME_SOUND, 2).map(([s, w]) => {
      const v = w.match(/[aeiou]/)![0]
      const inSentence = (x: string) => s.toLowerCase().includes(x)
      const right = pickOne(r, WORDS[v].filter((x) => x !== w && !inSentence(x)))
      const others = pick(r, VOWELS.filter((x) => x !== v), 2).map((o) =>
        pickOne(r, WORDS[o].filter((x) => !inSentence(x))),
      )
      return choice(`${s}\nWhich word has the same sound as the ${SHORT[v]} in “${w}”?`, right, others)
    }),
  }),
}

/** A sentence and two words that differ in one letter; only one makes sense. */
const PAIRS: [sentence: string, answer: string, other: string][] = [
  ['I put the ___ on when it is too hot.', 'fan', 'fun'],
  ['If an animal is sick, take it to the ___.', 'vet', 'vat'],
  ['Can I have a ___ of soda?', 'can', 'cap'],
  ['The dog sleeps on the ___.', 'rug', 'rag'],
  ['I sleep in my ___ at night.', 'bed', 'bad'],
  ['The ___ says “oink.”', 'pig', 'peg'],
  ['I drink milk from a ___.', 'cup', 'cap'],
  ['Mom cooks soup in a ___.', 'pot', 'pit'],
  ['A ___ lives in a den.', 'fox', 'fix'],
  ['Put on your ___ before you go out in the cold.', 'hat', 'hot'],
  ['I ___ the ball with a bat.', 'hit', 'hut'],
  ['The ___ has ten eggs.', 'hen', 'pen'],
  ['I zip up my ___.', 'bag', 'big'],
  ['The pig plays in the wet ___.', 'mud', 'mad'],
  ['A squirrel eats a ___.', 'nut', 'net'],
  ['Six and four make ___.', 'ten', 'tan'],
  ['A ___ quacks in the pond.', 'duck', 'deck'],
  ['Quinn takes a ___ at school.', 'quiz', 'quit'],
  ['The baby sleeps under a ___.', 'quilt', 'quit'],
  ['The frog sits on a ___ in the pond.', 'log', 'leg'],
  ['I catch the ball with my ___.', 'mitt', 'mat'],
  ['We ride the ___ to school.', 'bus', 'bud'],
]

const completeWord: PartGen = {
  key: 'it-complete',
  skill: 'Circle the word that completes the sentence',
  make: (r) => ({
    title: 'Choose the correct word to complete the sentence.',
    items: pick(r, PAIRS, 3).map(([s, a, b]) => choice(s, a, [b])),
  }),
}

// ---------------------------------------------------------------------------
// Section 2: Vocabulary (U1W1 The Blackout, U1W2 Henry on Wheels, U1W5 Making a Map)
// ---------------------------------------------------------------------------

/** Each IT LAW spread's 8 word ↔ definition pairs (the definitions are distinct inside a spread). */
const SPREADS = [vocabBlackout, vocabHenry, vocabMap].flatMap((s) =>
  s.parts
    .filter((p) => p.title.startsWith('Match'))
    .map((p) => p.items.flatMap((it) => (it.kind === 'match' ? it.pairs : []))),
)

const matchMeaning: PartGen = {
  key: 'it-vocab-match',
  skill: 'Match the vocabulary word to its definition',
  make: (r) => ({
    title: 'Match the vocabulary word to its definition.',
    items: [{ kind: 'match', pairs: pick(r, pickOne(r, SPREADS), 5) } satisfies MatchItem],
  }),
}

/** Three sentences and their word bank. */
const BANK_STORIES: [word: string, sentence: string][][] = [
  [
    ['block', 'I live on a nice ___ with many friends that live in the neighborhood.'],
    ['listen', 'My best friend likes to ___ to music with me.'],
    ['mutters', 'He ___ when he speaks sometimes.'],
  ],
  [
    ['storm', 'There was a big ___ last night.'],
    ['flashlight', 'The lights went out, so Dad got a ___.'],
    ['quiet', 'Everything was ___ in the dark.'],
  ],
  [
    ['radio', "Grandpa's ___ plays music all day."],
    ['battery', 'It stopped, so he put in a new ___.'],
    ['works', 'Now it ___ again!'],
  ],
  [
    ['upstairs', 'My grandma lives ___.'],
    ['check', 'I go up to ___ on her.'],
    ['everyone', 'Then ___ eats dinner together.'],
  ],
  [
    ['corner', 'There is a store on the ___ of my block.'],
    ['street', 'Many cars drive on the ___.'],
    ['people', 'Lots of ___ wait in line at the store.'],
  ],
  [
    ['shovel', 'At the beach, I dig with a ___.'],
    ['sand', 'I build a castle in the ___.'],
    ['dirt', 'My dog rolls in the ___ and gets dirty.'],
  ],
  [
    ['mixer', 'A big ___ comes to our street.'],
    ['barrel', 'Its ___ goes round and round.'],
    ['gravel', 'Then ___ pours out for the new road.'],
  ],
  [
    ['skipping', 'My sister is ___ rope in the park.'],
    ['around', 'Then she runs ___ the park.'],
    ['boring', 'Waiting in the car is ___.'],
  ],
  [
    ['maps', '___ show where places are.'],
    ['places', 'My map shows the ___ I go to.'],
    ['near', 'The park is ___ my home.'],
  ],
  [
    ['list', 'Mom writes a ___ of food to buy.'],
    ['grocery', 'We go to the ___ store.'],
    ['find', 'I help Mom ___ the apples.'],
  ],
  [
    ['squares', 'I use ___ to show buildings on my map.'],
    ['fields', 'Farmers grow food in big ___.'],
    ['key', 'The ___ shows what the colors on the map mean.'],
  ],
  [
    ['library', 'I borrow books at the ___.'],
    ['outdoor', 'Soccer is an ___ game.'],
    ['buildings', 'There are tall ___ in the city.'],
  ],
]

const wordBank: PartGen = {
  key: 'it-word-bank',
  skill: 'Choose a word from the word bank',
  make: (r) => {
    const story = pickOne(r, BANK_STORIES)
    const bank = shuffle(
      story.map(([w]) => w),
      r,
    )
    return {
      title: 'Choose a word from the word bank to complete the story.',
      bank,
      items: [rows(bank, story.map(([w, s]) => [s, w]))],
    }
  },
}

// ---------------------------------------------------------------------------
// Section 3: Reading Comprehension (one story per paper)
// ---------------------------------------------------------------------------

const story = (id?: string): Story => itStories.find((s) => s.id === id) ?? itStories[0]

const readMcq: PartGen = {
  key: 'it-read-mcq',
  skill: 'Reading: choose the most correct answer',
  make: (r, ctx) => {
    const s = story(ctx.story)
    return { title: 'Color the circle next to the most correct answer.', passage: s.passage, items: pick(r, s.mcq, 3) }
  },
}

const readWrite: PartGen = {
  key: 'it-read-write',
  skill: 'Reading: answer in your own words',
  writing: true,
  make: (r, ctx) => {
    const s = story(ctx.story)
    const q = r() < 0.5 ? pickOne(r, s.text).write : pickOne(r, s.me)
    return { title: 'Answer the question using your own words.', passage: s.passage, items: [q] }
  },
  tap: (r, ctx) => {
    const s = story(ctx.story)
    return { title: 'Choose the best answer.', passage: s.passage, items: [pickOne(r, s.text).tap] }
  },
}

const matchBook: PartGen = {
  key: 'it-match-book',
  skill: "Match each story's character or picture to the book",
  make: (r) => ({
    title: "Match the character or picture from each story to the book's name.",
    items: [
      {
        kind: 'match',
        pairs: Object.entries(storyClues).map(([book, clues]) => ({ left: book, right: pickOne(r, clues) })),
      } satisfies MatchItem,
    ],
  }),
}

export const itBlueprint: Blueprint = {
  track: 'it',
  name: 'IT Practice Paper',
  sections: [
    { title: 'Section 1: Foundational Skills', parts: [dictation, circleHear, sameSound, completeWord] },
    { title: 'Section 2: Vocabulary', parts: [matchMeaning, wordBank] },
    {
      title: (id) => `Section 3: Reading Comprehension – ${story(id).title}`,
      stories: itStories.map((s) => s.id),
      parts: [readMcq, readWrite, matchBook],
    },
  ],
}
