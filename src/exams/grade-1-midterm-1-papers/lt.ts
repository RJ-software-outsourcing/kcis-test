import { pick, pickOne } from '../../components/paper/generate'
import type { Blueprint, PartGen, PiecesItem } from '../../components/paper/types'
import type { ChoiceItem, MatchItem } from '../../components/quiz/types'
import { shuffle } from '../../components/quiz/util'
import { vocabClick, vocabGarden, vocabLook1, vocabLook2 } from '../grade-1-midterm-1/lt/vocab'
import { choice, rows, select, write } from './helpers'
import { featureQs, look, lookPieces, ltFiction } from './stories'
import type { Story } from './stories'

// The Grade 1 LT Midterm Review (Fall 2026): Vocabulary 18%, Language and Conventions 36%,
// Reading Comprehension (realistic fiction) 20%, Reading Comprehension (informational
// text) 16%, Reading Skills – Text Features 10%.

// ---------------------------------------------------------------------------
// Section 1: Vocabulary (Garden Party, Click Clack Click!, Look Both Ways!)
// ---------------------------------------------------------------------------

/** Words an emoji clearly shows. */
const PICTURES: Record<string, string> = {
  stores: '🏪',
  crosswalk: '🚸',
  left: '⬅️',
  right: '➡️',
  traffic: '🚗🚕🚙🚌',
  garden: '🌻🥕🌷',
  apartment: '🏢',
  brick: '🧱',
  plant: '🌱',
  beads: '📿',
  instrument: '🎻',
  guard: '👮',
  walk: '🚶',
  wait: '⏳',
  pictures: '🖼️',
  first: '🥇',
  wooden: '🪵',
  meet: '🤝',
  safety: '🦺',
  person: '🧍',
}

const matchPicture: PartGen = {
  key: 'lt-vocab-picture',
  skill: 'Match the vocabulary word to its picture',
  make: (r) => {
    // plant (🌱) and garden (🌻🥕🌷) are too close to be in the same question
    let words = pick(r, Object.keys(PICTURES), 4)
    while (words.includes('plant') && words.includes('garden')) words = pick(r, Object.keys(PICTURES), 4)
    return {
      title: 'Match the vocabulary word to its picture.',
      items: [{ kind: 'match', pairs: words.map((w) => ({ left: w, right: PICTURES[w] })) } satisfies MatchItem],
    }
  },
}

const SPREADS = [vocabGarden, vocabClick, vocabLook1, vocabLook2].map((s) =>
  s.parts
    .filter((p) => p.title.startsWith('Match'))
    .flatMap((p) => p.items.flatMap((it) => (it.kind === 'match' ? it.pairs : []))),
)

const matchMeaning: PartGen = {
  key: 'lt-vocab-meaning',
  skill: 'Match the vocabulary word to its definition',
  make: (r) => ({
    title: 'Match the vocabulary word to its definition.',
    items: [{ kind: 'match', pairs: pick(r, pickOne(r, SPREADS), 4) } satisfies MatchItem],
  }),
}

/** [sentence, answer, two wrong words] — LT LAW sentences and the review sheet's. */
const BEST_WORD: [string, string, string, string][] = [
  ['The ___ is very busy today. There are many cars.', 'traffic', 'safe', 'left'],
  ['Please look both ways before you ___ the street.', 'cross', 'plant', 'center'],
  ['We use the garden tools ___.', 'safely', 'walk', 'person'],
  ['Sandy draws three ___ of her family for a project.', 'pictures', 'join', 'help'],
  ['Can you please ___ me tidy the classroom?', 'help', 'garden', 'brick'],
  ['We can ___ vegetables in the garden.', 'plant', 'apartment', 'safely'],
  ['I live in a nice ___ where people help each other.', 'community', 'stores', 'beads'],
  ['We go to different ___ to buy food.', 'stores', 'neighbors', 'lines'],
  ['My ___ are nice. They always say hello!', 'neighbors', 'bricks', 'pieces'],
  ['We plant pretty flowers in our back ___.', 'garden', 'brick', 'traffic'],
  ['The house is made of red ___.', 'brick', 'community', 'safety'],
  ['I live in an ___ on the 9th floor of a tall building.', 'apartment', 'instrument', 'eagle'],
  ['My chair is ___ and is very strong.', 'wooden', 'meet', 'left'],
  ['She used colorful ___ to make a necklace.', 'beads', 'stores', 'guards'],
  ["Let's ___ the school basketball team!", 'join', 'wooden', 'safe'],
  ['We will ___ our friends to play after school.', 'meet', 'instrument', 'brick'],
  ['A piano is an ___ that is fun to learn!', 'instrument', 'apartment', 'eagle'],
  ['A ___ is a fruit with a hard shell.', 'gourd', 'center', 'person'],
  ['A puzzle has lots of ___ you put together.', 'pieces', 'traffic', 'gardens'],
  ['I was the ___ to finish my test!', 'first', 'guard', 'wooden'],
  ['Wear a helmet to stay ___ when you ride a bike.', 'safe', 'lines', 'pieces'],
  ['The kids waited at the ___ when the light was red.', 'crosswalk', 'instrument', 'gourd'],
  ['Write the answers on the ___.', 'lines', 'first', 'traffic'],
  ['The park is a fun ___ to play.', 'place', 'cross', 'wooden'],
  ['The ___ at school helps the children stay safe.', 'guard', 'safe', 'beads'],
  ['Your teacher is a very nice ___.', 'person', 'safety', 'brick'],
  ['Right is the opposite of ___.', 'left', 'pictures', 'garden'],
  ['We had a talk about fire ___ at school.', 'safety', 'traffic', 'join'],
  ['Most people write with their ___ hand.', 'right', 'safely', 'wooden'],
  ['Be careful to cross the road ___. It is dangerous.', 'safely', 'right', 'person'],
]

const bestWord: PartGen = {
  key: 'lt-vocab-sentence',
  skill: 'Choose the best word to complete the sentence',
  make: (r) => ({
    title: 'Choose the best word to complete each sentence.',
    items: pick(r, BEST_WORD, 4).map(([s, a, b, c]) => choice(s, a, [b, c])),
  }),
}

/** Word box (with the kind of word), sentence start, the two box words that finish it, the model. */
const BOX: { box: string[]; start: string; model: string; wrong: string[] }[] = [
  { box: ['guard (n.)', 'safely (adv.)', 'walk (v.)'], start: 'On the road, I ___ ___.', model: 'On the road, I walk safely.', wrong: ['On the road, I safely walk guard.', 'On the road, I guard safely.'] },
  { box: ['cross (v.)', 'safely (adv.)', 'garden (n.)'], start: 'Look both ways and ___ the street ___.', model: 'Look both ways and cross the street safely.', wrong: ['Look both ways and garden the street safely.', 'Look both ways and safely the street cross.'] },
  { box: ['neighbors (n.)', 'help (v.)', 'wooden (adj.)'], start: 'My ___ ___ me in the garden.', model: 'My neighbors help me in the garden.', wrong: ['My help neighbors me in the garden.', 'My wooden help me in the garden.'] },
  { box: ['meet (v.)', 'center (n.)', 'safely (adv.)'], start: 'We ___ our friends at the ___.', model: 'We meet our friends at the center.', wrong: ['We center our friends at the meet.', 'We safely our friends at the center.'] },
  { box: ['wait (v.)', 'crosswalk (n.)', 'beads (n.)'], start: 'I ___ at the ___ for the light.', model: 'I wait at the crosswalk for the light.', wrong: ['I crosswalk at the wait for the light.', 'I wait at the beads for the light.'] },
  { box: ['plant (v.)', 'garden (n.)', 'traffic (n.)'], start: 'We ___ flowers in the ___.', model: 'We plant flowers in the garden.', wrong: ['We garden flowers in the plant.', 'We plant flowers in the traffic.'] },
  { box: ['join (v.)', 'band (n.)', 'left (adj.)'], start: 'Amena wants to ___ the ___.', model: 'Amena wants to join the band.', wrong: ['Amena wants to band the join.', 'Amena wants to left the band.'] },
  { box: ['guard (n.)', 'safe (adj.)', 'pictures (n.)'], start: 'The ___ keeps us ___.', model: 'The guard keeps us safe.', wrong: ['The safe keeps us guard.', 'The pictures keeps us safe.'] },
]

const finishSentence: PartGen = {
  key: 'lt-vocab-box',
  skill: 'Use words from the box to finish the sentence',
  writing: true,
  make: (r) => {
    const b = pickOne(r, BOX)
    return {
      title: 'Use words from the box and finish the sentence. Write the whole sentence.',
      bank: b.box,
      items: [write(b.start, b.model, { lines: 2 })],
    }
  },
  tap: (r) => {
    const b = pickOne(r, BOX)
    return {
      title: 'Use words from the box to finish the sentence. Which sentence is right?',
      bank: b.box,
      items: [choice(b.start, b.model, b.wrong)],
    }
  },
}

// ---------------------------------------------------------------------------
// Section 2: Language and Conventions
// ---------------------------------------------------------------------------

const NOUN_SENTENCES: [string, string[]][] = [
  ['Our teacher reads many books in the classroom.', ['teacher', 'books', 'classroom']],
  ['The girl puts a pencil in her bag.', ['girl', 'pencil', 'bag']],
  ['His grandpa sleeps on a sofa.', ['grandpa', 'sofa']],
  ['The dog plays with a ball in the park.', ['dog', 'ball', 'park']],
  ['My mom buys apples at the store.', ['mom', 'apples', 'store']],
  ['The boy rides his bike to school.', ['boy', 'bike', 'school']],
  ['A bird sings in the tree.', ['bird', 'tree']],
  ['Dad cooks dinner in the kitchen.', ['Dad', 'dinner', 'kitchen']],
  ['The cat sleeps on my bed.', ['cat', 'bed']],
  ['My sister draws a picture of a horse.', ['sister', 'picture', 'horse']],
  ['The nurse helps a boy at the hospital.', ['nurse', 'boy', 'hospital']],
  ['A frog jumps into the pond.', ['frog', 'pond']],
  ['Grandma waters the flowers in the garden.', ['Grandma', 'flowers', 'garden']],
  ['The farmer feeds the cows.', ['farmer', 'cows']],
  ['Amena plays a jar in the band.', ['Amena', 'jar', 'band']],
  ['The guard holds a sign.', ['guard', 'sign']],
]

const circleNouns: PartGen = {
  key: 'lt-nouns-find',
  skill: 'Nouns: find the nouns in a sentence',
  make: (r) => ({
    title: 'Nouns: tap the 2 or 3 nouns in each sentence.',
    items: pick(r, NOUN_SENTENCES, 3).map(([s, nouns]) => select('Tap the nouns.', s, nouns)),
  }),
}

const KINDS = ['People', 'Places', 'Animals', 'Things']
const NOUNS: Record<string, string[]> = {
  People: ['brother', 'sister', 'teacher', 'doctor', 'nurse', 'farmer', 'baby', 'grandma', 'girl', 'friend', 'neighbor', 'guard'],
  Places: ['park', 'school', 'library', 'hospital', 'store', 'garden', 'kitchen', 'zoo', 'beach', 'classroom'],
  Animals: ['giraffe', 'snake', 'tiger', 'rabbit', 'horse', 'frog', 'elephant', 'bird', 'duck', 'cow'],
  Things: ['table', 'peach', 'pencil', 'bike', 'bag', 'book', 'ball', 'jar', 'sofa', 'cake'],
}

const sortNouns: PartGen = {
  key: 'lt-nouns-sort',
  skill: 'Nouns: person, place, animal, or thing',
  make: (r) => {
    // 7 nouns, at least one of each kind
    const counts = shuffle([2, 2, 2, 1], r)
    const words = shuffle(
      KINDS.flatMap((k, i) => pick(r, NOUNS[k], counts[i]).map((w): [string, string] => [w, k])),
      r,
    )
    return {
      title: 'Nouns: sort the nouns into the table. Is each one a person, a place, an animal, or a thing?',
      items: [rows(KINDS, words)],
    }
  },
}

/** [sentence, right verb, wrong verb] — both verbs have the same ending, so meaning decides. */
const VERBS: [string, string, string][] = [
  ['The tiger ___ water from the pond.', 'drinks', 'sleeps'],
  ['You ___ a beautiful card for your dad.', 'make', 'walk'],
  ['My friend ___ me in a shopping center.', 'meets', 'eats'],
  ['Andy and Mia ___ the soccer team.', 'join', 'bake'],
  ['The bird ___ in the sky.', 'flies', 'reads'],
  ['Mom ___ a cake for my birthday.', 'bakes', 'swims'],
  ['We ___ books at the library.', 'read', 'jump'],
  ['The baby ___ in her bed.', 'sleeps', 'cooks'],
  ['I ___ my teeth every morning.', 'brush', 'fly'],
  ['The kids ___ on the swings.', 'swing', 'write'],
  ['Dad ___ the car to work.', 'drives', 'sings'],
  ['The fish ___ in the pond.', 'swims', 'walks'],
  ['I ___ the flowers with a watering can.', 'water', 'kick'],
  ['The guard ___ up a STOP sign.', 'holds', 'eats'],
  ['We ___ left and right before we cross.', 'look', 'sleep'],
  ['Gabriel ___ the beads on the gourd.', 'moves', 'drinks'],
]

const verbs: PartGen = {
  key: 'lt-verbs',
  skill: 'Verbs: choose the correct verb',
  make: (r) => ({
    title: 'Verbs: choose the correct verb to complete each sentence.',
    items: pick(r, VERBS, 4).map(([s, a, b]) => choice(s, a, [b])),
  }),
}

const A = ['kitchen', 'white rabbit', 'pencil', 'dog', 'book', 'red umbrella', 'car', 'big egg', 'garden', 'bike', 'yellow apple', 'cake']
const AN = ['orange', 'eraser', 'apple', 'egg', 'ant', 'elephant', 'umbrella', 'igloo', 'owl', 'octopus', 'old book', 'instrument']

const articles: PartGen = {
  key: 'lt-articles',
  skill: 'Articles: a or an',
  make: (r) => {
    const nA = 1 + Math.floor(r() * 3)
    const list = shuffle(
      [...pick(r, A, nA).map((w): [string, string] => [`___ ${w}`, 'a']), ...pick(r, AN, 4 - nA).map((w): [string, string] => [`___ ${w}`, 'an'])],
      r,
    )
    return { title: 'Articles: choose the correct article, a or an.', items: [rows(['a', 'an'], list)] }
  },
}

/** [sentence, picture, right adjective, two wrong ones] */
const ADJECTIVES: [string, string, string, string, string][] = [
  ['The mouse hides in a ___ hole.', '🐭', 'small', 'tall', 'sad'],
  ['There are ___ butterflies on the flowers.', '🦋🦋🦋', 'three', 'tall', 'sad'],
  ['A ___ elephant walks slowly.', '🐘', 'big', 'tasty', 'two'],
  ['My mom bakes a ___ cake.', '🎂', 'yummy', 'fat', 'five'],
  ['The ___ sun is hot.', '☀️', 'yellow', 'sad', 'two'],
  ['I have ___ red apples.', '🍎🍎', 'two', 'tall', 'happy'],
  ['The ___ giraffe eats leaves from the tree.', '🦒', 'tall', 'short', 'tasty'],
  ['The baby is ___. She laughs.', '😄', 'happy', 'tall', 'red'],
  ['The ___ frog sits on a log.', '🐸', 'green', 'tall', 'tasty'],
  ['A ___ snail moves slowly.', '🐌', 'tiny', 'tall', 'yummy'],
  ['The ice cream is ___.', '🍦', 'cold', 'hot', 'sad'],
  ['We see a ___ tree in the park.', '🌳', 'tall', 'sad', 'yummy'],
]

const adjectives: PartGen = {
  key: 'lt-adjectives',
  skill: 'Adjectives: choose the best adjective',
  make: (r) => ({
    title: 'Adjectives: choose an adjective to best complete each sentence.',
    items: pick(r, ADJECTIVES, 4).map(([s, pic, a, b, c]) => choice(s, a, [b, c], { picture: pic })),
  }),
}

/** [as written, correct] — a capital letter and/or a period is missing. */
const FIX: [string, string][] = [
  ['i ride a blue bike', 'I ride a blue bike.'],
  ['the horse runs fast', 'The horse runs fast.'],
  ['we cross the road', 'We cross the road.'],
  ['my mom bakes a cake', 'My mom bakes a cake.'],
  ['the bird sings in the tree', 'The bird sings in the tree.'],
  ['amena plays a jar', 'Amena plays a jar.'],
  ['we plant a garden', 'We plant a garden.'],
  ['the guard holds a sign.', 'The guard holds a sign.'],
  ['jamal helps his dad.', 'Jamal helps his dad.'],
  ['I look both ways', 'I look both ways.'],
  ['The dog sleeps on the rug', 'The dog sleeps on the rug.'],
  ['kim beats on a wooden box', 'Kim beats on a wooden box.'],
  ['my sister reads a book.', 'My sister reads a book.'],
  ['The cat drinks milk', 'The cat drinks milk.'],
]

/** Wrong versions of a correct sentence: no capital, no period, neither. */
const wrongWays = (s: string) => {
  const lower = s[0].toLowerCase() + s.slice(1)
  return [s.slice(0, -1), lower, lower.slice(0, -1)]
}

const sentences: PartGen = {
  key: 'lt-sentences',
  skill: 'Sentences: capital letter and period',
  writing: true,
  make: (r) => ({
    title: 'Sentences: rewrite the sentences with no mistakes.',
    items: pick(r, FIX, 3).map(([wrong, right]) => write(wrong, right)),
  }),
  tap: (r) => ({
    title: 'Sentences: which sentence is written with no mistakes?',
    items: pick(r, FIX, 3).map(([, right]): ChoiceItem => ({ kind: 'choice', options: [right, ...wrongWays(right)], answer: right })),
  }),
}

// ---------------------------------------------------------------------------
// Section 3: Reading Comprehension – realistic fiction
// ---------------------------------------------------------------------------

const fiction = (id?: string): Story => ltFiction.find((s) => s.id === id) ?? ltFiction[0]

const rfMcq: PartGen = {
  key: 'lt-rf-mcq',
  skill: 'Story: choose the most correct answer',
  make: (r, ctx) => {
    const s = fiction(ctx.story)
    return { title: 'Color the circle next to the most correct answer.', passage: s.passage, items: pick(r, s.mcq, 5) }
  },
}

const rfTf: PartGen = {
  key: 'lt-rf-tf',
  skill: 'Story: true or false',
  make: (r, ctx) => {
    const s = fiction(ctx.story)
    return { title: 'True or False? Tap True if the information is correct.', passage: s.passage, items: pick(r, s.tf, 3) }
  },
}

/** One question from the text and one about you, like the review sheet. */
const answerParts = (s: Story, r: () => number, writing: boolean) =>
  writing ? [pickOne(r, s.text).write, pickOne(r, s.me)] : pick(r, s.text, 2).map((q) => q.tap)

const rfWrite: PartGen = {
  key: 'lt-rf-write',
  skill: 'Story: answer in complete sentences',
  writing: true,
  make: (r, ctx) => {
    const s = fiction(ctx.story)
    return { title: 'Answer the questions in complete sentences.', passage: s.passage, items: answerParts(s, r, true) }
  },
  tap: (r, ctx) => {
    const s = fiction(ctx.story)
    return { title: 'Choose the best answer.', passage: s.passage, items: answerParts(s, r, false) }
  },
}

// ---------------------------------------------------------------------------
// Section 4: Reading Comprehension – informational text (Look Both Ways!)
// ---------------------------------------------------------------------------

const infoMcq: PartGen = {
  key: 'lt-info-mcq',
  skill: 'Informational text: choose the most correct answer',
  make: (r) => ({
    title: 'Color the circle next to the most correct answer.',
    passage: look.passage,
    // the genre question, as on the review sheet, half the time
    items: r() < 0.5 ? [look.mcq[0], ...pick(r, look.mcq.slice(1), 2)] : pick(r, look.mcq.slice(1), 3),
  }),
}

const infoTf: PartGen = {
  key: 'lt-info-tf',
  skill: 'Informational text: true or false',
  make: (r) => ({
    title: 'True or False? Tap True if the information is correct.',
    passage: look.passage,
    items: pick(r, look.tf, 3),
  }),
}

const infoWrite: PartGen = {
  key: 'lt-info-write',
  skill: 'Informational text: answer in complete sentences',
  writing: true,
  make: (r) => ({ title: 'Answer the questions in complete sentences.', passage: look.passage, items: answerParts(look, r, true) }),
  tap: (r) => ({ title: 'Choose the best answer.', passage: look.passage, items: answerParts(look, r, false) }),
}

// ---------------------------------------------------------------------------
// Section 5: Reading Skills – Text Features
// ---------------------------------------------------------------------------

const indexes = (look: string) => lookPieces.flatMap((p, i) => (p.look === look ? [i] : []))

const features: PartGen = {
  key: 'lt-features',
  skill: 'Text features: find the headings and labels',
  make: (r) => {
    const ask = (look: 'heading' | 'label' | 'title', what: string): PiecesItem => {
      const answers = indexes(look)
      return {
        kind: 'pieces',
        prompt: answers.length > 1 ? `Tap the ${answers.length} ${what}s.` : `Tap the ${what}.`,
        pieces: lookPieces,
        answers,
      }
    }
    const items = [ask('heading', 'heading'), ask('label', 'label')]
    if (r() < 0.3) items.push(ask('title', 'title'))
    return { title: 'On the reading below, find the text features.', items }
  },
}

const featureWrite: PartGen = {
  key: 'lt-features-write',
  skill: 'Text features: answer in a complete sentence',
  writing: true,
  make: (r) => ({
    title: 'Answer the question in a complete sentence.',
    items: [(r() < 0.6 ? featureQs[0] : pickOne(r, featureQs)).write],
  }),
  tap: (r) => ({
    title: 'Choose the best answer.',
    items: [(r() < 0.6 ? featureQs[0] : pickOne(r, featureQs)).tap],
  }),
}

export const ltBlueprint: Blueprint = {
  track: 'lt',
  name: 'LT Practice Paper',
  sections: [
    { title: 'Section 1: Vocabulary (18%)', parts: [matchPicture, matchMeaning, bestWord, finishSentence] },
    {
      title: 'Section 2: Language and Conventions (36%)',
      parts: [circleNouns, sortNouns, verbs, articles, adjectives, sentences],
    },
    {
      title: (id) => `Section 3: Reading Comprehension – ${fiction(id).title} (20%)`,
      stories: ltFiction.map((s) => s.id),
      parts: [rfMcq, rfTf, rfWrite],
    },
    { title: `Section 4: Reading Comprehension – ${look.title} (16%)`, parts: [infoMcq, infoTf, infoWrite] },
    { title: 'Section 5: Reading Skills – Text Features (10%)', parts: [features, featureWrite] },
  ],
}
