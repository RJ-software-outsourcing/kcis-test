import { defineSection } from '../../../components/quiz/types'
import { choice, matches, select, write } from '../../grade-1-midterm-1/helpers'
import { genres } from '../../unit-test-1130/data/help'
import { art } from '../pictures'
import { glossary, sequence, synonym } from './help'

export const plants = defineSection({
  id: 'plants',
  title: 'Plant words',
  subtitle: 'Match the plant parts and learn what each one does.',
  thumbnail: art.leaves.src,
  group: 'Sunflower reading',
  parts: [
    {
      source: 'myView pp. 52–53',
      title: 'Match each picture to the name of a plant part.',
      items: [{
        kind: 'match',
        pairs: [
          { left: 'A', image: art.leaves, right: 'leaves' },
          { left: 'B', image: art.stem, right: 'stem' },
          { left: 'C', image: art.roots, right: 'roots' },
          { left: 'D', image: art.seed, right: 'seed' },
          { left: 'E', image: art.flower, right: 'flower' },
        ],
      }],
    },
    {
      source: 'myView p. 52',
      title: 'What job does each part do?',
      columns: 2,
      items: [
        choice('Which part gets water from the roots and holds the plant up?', 'stem', ['seed', 'flower']),
        choice('Which parts get sunlight for the plant?', 'leaves', ['seeds', 'roots']),
        choice('Which parts keep the plant in place and get water from the soil?', 'roots', ['buds', 'leaves']),
        choice('Which part helps make more seeds?', 'flower', ['soil', 'root']),
        choice('Which part holds a tiny plant that has not started to grow?', 'seed', ['stem', 'leaf']),
      ],
    },
    {
      source: 'myView pp. 60, 72',
      title: 'Read each word. Say what it means and pick its meaning.',
      columns: 2,
      items: [
        choice('buds', 'flowers that have not opened yet', ['seeds that fell', 'roots under the ground']),
        choice('soil', 'dirt where plants grow', ['light from the sun', 'water in a pond']),
        choice('stems', 'long parts that hold up plants', ['tiny plants inside seeds', 'parts that spread under the soil']),
        choice('leaves', 'flat parts that get sunlight', ['flowers that have not opened', 'seeds inside flowers']),
      ],
    },
    {
      source: 'myView p. 72',
      title: 'Draw what each word means. Tell someone about your drawing.',
      columns: 2,
      items: [
        write('buds', 'Show flowers that have not opened yet.', { lines: 0, draw: true }),
        write('soil', 'Show the dirt a plant grows in.', { lines: 0, draw: true }),
        write('stems', 'Show the long parts that hold plants up.', { lines: 0, draw: true }),
        write('leaves', 'Show flat green parts growing from a stem.', { lines: 0, draw: true }),
      ],
    },
    {
      source: 'myView p. 71',
      title: 'Match the glossary words to their meanings.',
      items: matches({
        branch: 'a part that grows out of a stem like an arm',
        seed: 'a part that can grow into a new plant',
        soil: 'the dirt where plants grow',
        stem: 'the long main part of a plant that grows leaves',
        scatter: 'to fall or spread over a wide area',
        sprout: 'to begin to grow or appear quickly',
        'life cycle': 'all the stages of a plant’s life',
      }),
    },
    {
      title: 'Pick the word that fits each sentence.',
      columns: 2,
      items: [
        choice('A bird sits on a ___ that grows out from a tree.', 'branch', ['seed', 'root']),
        choice('The wind makes the dry leaves ___ all over the yard.', 'scatter', ['sprout', 'bloom']),
        choice('Kim adds ___ to the pot and plants a seed in it.', 'soil', ['sunlight', 'buds']),
        choice('The tiny green tips are coming up. The seeds are starting to ___.',
          'sprout', ['scatter', 'bend'], glossary('“Sprout” means to start growing. The tips show that growth has begun.')),
        choice('Soon the ___ will open into flowers.', 'buds', ['stems', 'roots']),
        choice('A plant grows, makes more seeds, and dies. These are stages in its ___.',
          'life cycle', ['branch', 'soil']),
      ],
    },
    {
      title: 'Look closely. Pick the plant part that matches the clue.',
      columns: 2,
      items: [
        choice('I grow under the ground. What am I?', 'roots', ['leaves', 'buds'], { images: [art.roots] }),
        choice('I hold the plant up. What am I?', 'a stem', ['a bud', 'a seed'], { images: [art.stem] }),
        choice('We catch sunlight. What are we?', 'leaves', ['roots', 'seeds'], { images: [art.leaves] }),
        choice('I can grow into a new plant. What am I?', 'a seed', ['a flower', 'a bud'], { images: [art.seed] }),
      ],
    },
  ],
})

export const skills = defineSection({
  id: 'skills',
  title: 'Reading skills',
  subtitle: 'Find facts, spot synonyms, and fill in missing words.',
  thumbnail: art.seedling.src,
  group: 'More from Week 2',
  parts: [
    {
      source: 'myView pp. 54–55',
      title: 'Think about why you read and how facts are grouped.',
      items: [
        choice('Why might you read an informational text about trees?', 'to learn facts about trees',
          ['to meet a talking tree', 'to sing a song about trees'],
          genres('An informational text gives facts that help you learn about a topic.')),
        choice('A chart shows a tree in spring, summer, fall, and winter, in that order. What does it show?',
          'a sequence', ['a description'], sequence('The seasons show how the tree changes over time.')),
        choice('A web shows a tree with lines to sunlight, rain, air, and soil. How are the facts grouped?',
          'a description', ['a sequence'], sequence('There is no first or last step. The web describes things around the tree.')),
        write('Tell a partner about an informational text you read. Why did you read it?',
          'One answer is “I read a book about birds to learn how they make nests.”', { lines: 3 }),
      ],
    },
    {
      source: 'myView p. 56',
      title: 'Tap the synonym in the second sentence.',
      items: [
        select('I did not see the bug. Find a word like “see.”', 'I did not notice it.', ['notice'],
          synonym('If you did not notice the bug, you did not see it.')),
        select('The flowers make a design. Find a word like “design.”', 'I can see a simple pattern.', ['pattern'],
          synonym('“Design” and “pattern” both tell how the flowers are set out.')),
        select('Please keep the outdoors clean. Find a word like “outdoors.”', 'Nature should stay beautiful.', ['nature'],
          synonym('Both “outdoors” and “nature” point to the world outside.')),
      ],
    },
    {
      source: 'myView p. 78',
      title: 'Read the five words. Finish each sentence, then read it aloud.',
      items: [
        {
          kind: 'multi',
          options: ['she', 'take', 'walk', 'jump', 'what'],
          rows: [
            { prompt: '___ has a sack.', options: ['She', 'Take', 'Walk', 'Jump', 'What'], answer: 'She' },
            { prompt: '___ is in it?', options: ['She', 'Take', 'Walk', 'Jump', 'What'], answer: 'What' },
            { prompt: 'I go on foot, one step at a time. I ___ by the sack.', answer: 'walk' },
            { prompt: 'I pick it up. I ___ the sack.', answer: 'take' },
            { prompt: 'Both feet go up in the air. She will ___ back!', answer: 'jump' },
          ],
        },
      ],
    },
    {
      title: 'Choose a word with a similar meaning.',
      columns: 2,
      items: [
        choice('I notice a tiny bug. Which word means “tiny”?', 'little', ['green', 'fast']),
        choice('We begin to dig. Which word means “begin”?', 'start', ['stop', 'wait']),
        choice('The stem is big. Which word is like “big”?', 'large', ['short', 'new']),
        choice('A plant needs soil. Which word means “soil”?', 'dirt', ['rain', 'sun']),
      ],
    },
    {
      title: 'Complete each new sentence.',
      columns: 2,
      items: [
        choice('___ is in the pot?', 'What', ['She', 'Take']),
        choice('Nell likes plants. ___ has a garden.', 'She', ['What', 'Walk']),
        choice('Can I ___ this book home with me?', 'take', ['jump', 'what']),
        choice('I can ___ high over the rope.', 'jump', ['walk', 'she']),
        choice('We use our feet to ___ to school.', 'walk', ['what', 'take']),
      ],
    },
  ],
})
