import { defineSection } from '../../../components/quiz/types'
import { choice, lawVocabParts, matches, write } from '../../grade-1-midterm-1/helpers'
import { art } from '../pictures'

export const week15 = defineSection({
  id: 'week-15',
  title: 'Week 15 words',
  subtitle: 'Big or bigger? Fast or superfast?',
  thumbnail: art.share.src,
  group: 'Vocabulary',
  parts: [
    ...lawVocabParts({
      pages: ['LAW p. 28', 'LAW p. 29'],
      draw: false,
      sentences: [
        ['My dad has really ___ feet.', 'big', 'race'],
        ['I put on my ___ before going outside.', 'shoes', 'bigger'],
        ['A mouse is ___ and quiet.', 'small', 'running'],
        ['Cheetahs are ___ animals.', 'superfast', 'shoes'],
        ['My brother is ___ than me.', 'bigger', 'fast'],
        ['We ran in a ___ at school. I won!', 'race', 'superfast'],
        ['I want to be able to run as ___ as my dad.', 'fast', 'big'],
        ['We wear our ___ shoes for PE class.', 'running', 'small'],
      ],
      meanings: {
        bigger: 'Larger than something or someone else.',
        shoes: 'Things you wear on your feet.',
        big: 'Large or huge.',
        race: 'A contest to see who is the fastest.',
        fast: 'Able to move quickly.',
        running: 'Describes shoes made for going fast on foot.',
        small: 'Little or tiny.',
        superfast: 'Very, very fast, like a superhero!',
      },
    }),
    {
      source: 'myView p. 184',
      title: 'Match words that have the same general meaning.',
      items: matches({ new: 'original', big: 'large', fast: 'quick', small: 'tiny' }),
    },
    {
      source: 'myView p. 184',
      title: 'Look up a pair of words. How are their meanings a little different?',
      items: [
        write('Choose a pair. Try small and tiny or new and original.',
          'Example — A tiny kitten is very small.', { lines: 2 }),
      ],
    },
    {
      title: 'Choose the word that fits best.',
      columns: 2,
      items: [
        choice('A bus is ___ than a car.', 'bigger', ['big', 'small']),
        choice('I tie the laces on my ___.', 'shoes', ['race', 'feet']),
        choice('The elephant is too ___ to fit in the little box.', 'big', ['small', 'bigger']),
        choice('We start together. The first one to the tree wins the ___.', 'race', ['shoes', 'running']),
        choice('My dog can run as ___ as a rabbit.', 'fast', ['small', 'bigger']),
        choice('For a race on the track, I pack my ___ shoes.', 'running', ['snow', 'dance']),
        choice('The button is so ___ that it fits on my fingertip.', 'small', ['big', 'fast']),
        choice('Which word means even faster than fast?', 'superfast', ['quick', 'bigger']),
      ],
    },
  ],
})

export const week16 = defineSection({
  id: 'week-16',
  title: 'Week 16 words',
  subtitle: 'Use need, should, maybe and five more words.',
  thumbnail: art.picture.src,
  group: 'Vocabulary',
  parts: [
    ...lawVocabParts({
      pages: ['LAW p. 31', 'LAW p. 32'],
      draw: false,
      sentences: [
        ['I’m thirsty. I ___ a drink of water.', 'need', 'both'],
        ['My shoes are old. I need ___ ones.', 'new', 'should'],
        ['A baby always ___ to the thing they want.', 'points', 'help'],
        ['If I need help, I ___ ask my teacher.', 'should', 'what'],
        ['The boys are ___ wearing running shoes.', 'both', 'new'],
        ['Can you ___ me with my homework?', 'help', 'maybe'],
        ['Can you tell me ___ your name is, please?', 'what', 'need'],
        ['I want to play a game, so ___ I can ask my friend.', 'maybe', 'points'],
      ],
      meanings: {
        need: 'To feel you must have something.',
        new: 'The opposite of old.',
        points: 'Shows something with a finger.',
        what: 'A word we use to ask a question.',
        should: 'A word that tells the right thing to do.',
        maybe: 'A word we use when we are not sure.',
        help: 'To make something easier for someone.',
        both: 'Two people or things together.',
      },
    }),
    {
      title: 'Choose the word that fits best.',
      columns: 2,
      items: [
        choice('Plants ___ water to grow.', 'need', ['both', 'new']),
        choice('I just got this book. It is brand ___.', 'new', ['both', 'need']),
        choice('Dad ___ at a star with his finger.', 'points', ['should', 'help']),
        choice('I wonder ___ is in the box.', 'what', ['need', 'new']),
        choice('The light is red. We ___ wait.', 'should', ['help', 'what']),
        choice('I am not sure, but ___ it will snow.', 'maybe', ['should', 'new']),
        choice('This box is heavy. Please ___ me lift it.', 'help', ['both', 'points']),
        choice('I have two cats. ___ of them are black.', 'Both', ['What', 'New']),
      ],
    },
  ],
})
