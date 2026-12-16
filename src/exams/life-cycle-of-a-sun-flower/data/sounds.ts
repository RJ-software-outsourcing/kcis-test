import { defineSection } from '../../../components/quiz/types'
import { choice, select, write } from '../../grade-1-midterm-1/helpers'
import { rhyme } from '../../unit-test-1130/data/help'
import { art } from '../pictures'
import { finalS } from './help'

const spelling = ['sack', 'tack', 'luck', 'stack', 'sick', 'back', 'black', 'stuck']
const sounds = ['s as in caps', 'z as in beds']

export const phonics = defineSection({
  id: 'sounds',
  title: 'Sounds and spelling',
  subtitle: 'Find rhymes, finish words, and spell picture names.',
  thumbnail: art.duck.src,
  group: 'More from Week 2',
  parts: [
    {
      source: 'myView p. 51',
      title: 'Say the picture name. Pick a rhyme. Can you say one more?',
      columns: 3,
      items: [
        choice('Which word rhymes?', 'block', ['sack', 'sun'], {
          images: [art.sock], speak: 'sock',
          ...rhyme('Say “sock” and “block.” Both end in the sound “ock.”'),
        }),
        choice('Which word rhymes?', 'lock', ['rain', 'rack'], {
          images: [art.rock], speak: 'rock',
          ...rhyme('“Rock” and “lock” have the same middle and ending sounds.'),
        }),
        choice('Which word rhymes?', 'dock', ['clap', 'duck'], {
          images: [art.clock], speak: 'clock',
          ...rhyme('“Clock” and “dock” rhyme. “Duck” has a different middle sound.'),
        }),
      ],
    },
    {
      source: 'myView pp. 51, 58',
      title: 'Read each set of words aloud. Listen and tap the word you hear.',
      columns: 2,
      items: [
        choice('Which word do you hear?', 'pick', ['pack', 'peck'], { speak: 'pick' }),
        choice('Which word do you hear?', 'back', ['buck', 'black'], { speak: 'back' }),
        choice('Which word do you hear?', 'sack', ['tack', 'pack'], { speak: 'sack' }),
        choice('Which word do you hear?', 'deck', ['neck', 'peck'], { speak: 'deck' }),
        choice('Which word do you hear?', 'lick', ['kick', 'tick'], { speak: 'lick' }),
        choice('Which word do you hear?', 'rock', ['sock', 'lock'], { speak: 'rock' }),
      ],
    },
    {
      source: 'myView p. 58',
      title: 'Finish the word. Write the whole word, then read the sentence.',
      items: [
        write('Pi___ the best rock.', 'Pick'),
        write('Put it ba___ in the sack.', 'back'),
      ],
    },
    {
      source: 'myView p. 59',
      title: 'Say the picture name and write the word.',
      columns: 2,
      items: [
        write('What do you wear on your foot?', 'sock', { images: [art.sock], speak: 'sock' }),
        write('What do you open with a key?', 'lock', { images: [art.lock], speak: 'lock' }),
        write('What color is the paint?', 'black', { images: [art.black], speak: 'black' }),
        write('What bird is this?', 'duck', { images: [art.duck], speak: 'duck' }),
      ],
    },
    {
      source: 'myView p. 59',
      title: 'Write a sentence about a duck.',
      items: [write('Finish this sentence. The duck ___', 'One answer is “The duck can swim.”', { lines: 2, images: [art.duck] })],
    },
    {
      source: 'myView p. 75',
      title: 'Sort the spelling words. Tap the ending of each word.',
      columns: 2,
      items: [spelling.slice(0, 4), spelling.slice(4)].map((words) => ({
        kind: 'multi',
        options: ['-ack', '-ick', '-uck'],
        rows: words.map((word) => ({ prompt: word, answer: '-' + word.slice(-3) })),
      })),
    },
    {
      source: 'myView p. 75',
      title: 'Listen and spell each word. Check your work after you write.',
      columns: 2,
      items: [...spelling, 'walk', 'what'].map((word) => write(undefined, word, { speak: word })),
    },
    {
      title: 'Say the word and listen for its ending.',
      columns: 2,
      items: [
        choice('A closed syllable ends with what kind of sound?', 'a consonant sound', ['a vowel sound']),
        choice('Which word rhymes with “neck”?', 'peck', ['pack', 'pick']),
        choice('Which word rhymes with “luck”?', 'truck', ['tick', 'track']),
        choice('We put the books in a sta___.', 'ck', ['sh', 'ch']),
        choice('Pick the word you hear.', 'stick', ['sick', 'stack'], { speak: 'stick' }),
        choice('Pick the word you hear.', 'pack', ['back', 'pick'], { speak: 'pack' }),
        write('Listen and spell the word.', 'neck', { speak: 'neck' }),
        write('Listen and spell the word.', 'kick', { speak: 'kick' }),
      ],
    },
  ],
})

export const plurals = defineSection({
  id: 'more',
  title: 'One or more',
  subtitle: 'Listen for the last sound and read The Stems.',
  thumbnail: art.cats.src,
  group: 'More from Week 2',
  parts: [
    {
      source: 'myView p. 76',
      title: 'Name both pictures. What sound did you add to the first word?',
      items: (['dog', 'coin', 'bug'] as const).map((name) =>
        choice('Which sound did you add?', sounds[1], [sounds[0]], {
          images: [art[name], art[`${name}s`]],
          speak: `${name}. ${name}s.`,
          ...finalS(`Say “${name}” and “${name}s.” Feel the buzz at the end of “${name}s.”`),
        }),
      ),
    },
    {
      source: 'myView p. 77',
      title: 'Read each pair. Which word means more than one?',
      items: [
        choice('Which word means more than one?', 'pets', ['his']),
        choice('Which word means more than one?', 'fans', ['is']),
        choice('Which word means more than one?', 'lids', ['has']),
      ],
    },
    {
      source: 'myView p. 81',
      title: 'Read each word. Which sound do you hear at the end?',
      items: [{
        kind: 'multi',
        options: sounds,
        rows: ['is', 'his', 'has', 'laps', 'hats', 'racks'].map((word, i) => ({
          prompt: word, speak: word, answer: sounds[i < 3 ? 1 : 0],
        })),
        ...finalS('“Is,” “his,” and “has” end in a buzz. “Laps,” “hats,” and “racks” end in a hiss.'),
      }],
    },
    {
      source: 'myView p. 81',
      title: 'Say each picture name. Write the word for more than one.',
      columns: 2,
      items: (['cats', 'cans', 'bugs', 'maps'] as const).map((name) =>
        write('What do you see?', name, { images: [art[name]], speak: name }),
      ),
    },
    {
      source: 'myView p. 82',
      title: 'Change each word to mean more than one. Write it and draw it.',
      columns: 2,
      items: [
        write('cat', 'cats', { draw: true }),
        write('bed', 'beds', { draw: true }),
      ],
    },
    {
      source: 'myView p. 82',
      title: 'Write about a picture.',
      items: [write('Draw more than one cat or more than one bed. Write a sentence about your drawing.',
        'One answer is “Two cats sit on the rug.”', { lines: 2, draw: true })],
    },
    {
      source: 'myView p. 83',
      title: 'Read the start of The Stems. Count the title, too.',
      items: [
        select('Tap all five words with an s that sounds like z.',
          'The Stems\nJack has plans for the stems. His mom can help. She can pick up the sack.',
          ['stems', 'has', 'plans', 'his'],
          finalS('“Stems” appears twice, once in the title and once in the first sentence. “Has,” “plans,” and “His” also end with a buzz.')),
      ],
    },
    {
      source: 'myView p. 84',
      title: 'Read the next part of The Stems.',
      items: [
        select('Tap the two words that spell the k sound with ck.',
          'What is in the sack? It can help the stems get big. They take the pots to the back.', ['sack', 'back']),
      ],
    },
    {
      source: 'myView p. 85',
      title: 'Read the end of The Stems.',
      items: [
        select('Tap the three words that mean more than one.',
          'They walk by the pots. Jack will jump. He is glad. Look! The big stems have little buds.',
          ['pots', 'stems', 'buds']),
      ],
    },
    {
      title: 'Read and listen for the sound at the end of each word.',
      columns: 2,
      items: [
        choice('What sound ends “seeds”?', sounds[1], [sounds[0]], { speak: 'seeds' }),
        choice('What sound ends “roots”?', sounds[0], [sounds[1]], { speak: 'roots' }),
        choice('What sound ends “pots”?', sounds[0], [sounds[1]], { speak: 'pots' }),
        choice('What sound ends “buds”?', sounds[1], [sounds[0]], { speak: 'buds' }),
        choice('One cap. Two ___.', 'caps', ['cap', 'cans']),
        select('Tap the two words that mean more than one.', 'His pets sit on two beds.', ['pets', 'beds']),
      ],
    },
  ],
})
