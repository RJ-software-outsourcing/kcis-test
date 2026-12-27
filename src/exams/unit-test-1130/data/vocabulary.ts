import { defineSection } from '../../../components/quiz/types'
import { choice, lawVocabParts } from '../../grade-1-midterm-1/helpers'

export const week11 = defineSection({
  id: 'week-11',
  title: 'Week 11 words',
  subtitle: 'Use the words from The Long Sleep.',
  emoji: '📘',
  group: 'Vocabulary',
  parts: [
    ...lawVocabParts({
      pages: ['LAW p. 20', 'LAW p. 21'],
      sentences: [
        ['Bears ___ in a cave to stay safe.', 'sleep', 'snowfalls'],
        ['I wear a jacket so I do not feel the ___ from the wind.', 'chill', 'dig'],
        ['Heavy ___ can turn the whole town white.', 'snowfalls', 'eat'],
        ['Foxes live in a home called a ___.', 'den', 'winter'],
        ['My family likes to ___ dinner together every day.', 'eat', 'through'],
        ['Rabbits use their paws to ___ holes in the ground.', 'dig', 'chill'],
        ['It is colder in ___ than in summer.', 'winter', 'sleep'],
        ['The bear stays in its cave ___ the cold months.', 'through', 'den'],
      ],
      meanings: {
        eat: 'To put food in your mouth and chew it.',
        dig: 'To make a hole in the ground.',
        den: 'A small home for an animal.',
        sleep: 'To rest with your eyes closed.',
        through: 'From one side to the other, or from start to finish.',
        winter: 'The coldest season of the year.',
        chill: 'A feeling of cold.',
        snowfalls: 'Times when snow comes down from the sky.',
      },
    }),
    {
      title: 'Choose the word that fits.',
      columns: 2,
      items: [
        choice('We ___ our apples at lunch.', 'eat', ['dig', 'sleep']),
        choice('I use a shovel to ___ a hole.', 'dig', ['eat', 'sleep']),
        choice('The fox takes its pups back to their ___.', 'den', ['chill', 'winter']),
        choice('At night I close my eyes and ___.', 'sleep', ['eat', 'dig']),
        choice('The train goes ___ a long tunnel.', 'through', ['winter', 'den']),
        choice('Which season comes after fall?', 'winter', ['summer', 'spring']),
        choice('A cold wind gives me a ___.', 'chill', ['den', 'coat']),
        choice('Two big ___ covered the road with snow.', 'snowfalls', ['dens', 'coats']),
      ],
    },
  ],
})

export const week12 = defineSection({
  id: 'week-12',
  title: 'Week 12 words',
  subtitle: 'Use the words from Changes.',
  emoji: '📗',
  group: 'Vocabulary',
  parts: [
    ...lawVocabParts({
      pages: ['LAW p. 23', 'LAW p. 24'],
      sentences: [
        ['A rabbit’s home is called a ___.', 'burrow', 'blend'],
        ['The bear’s ___ keeps it warm in winter.', 'coat', 'summer'],
        ['Snow feels ___ on my hands.', 'icy', 'brown'],
        ['Flowers bloom in the ___.', 'spring', 'coat'],
        ['My hands got messy in the ___ outside.', 'dirt', 'icy'],
        ['Some dogs are ___ and white.', 'brown', 'spring'],
        ['A green caterpillar can ___ in with the leaves.', 'blend', 'dirt'],
        ['I like to go to the beach in the ___.', 'summer', 'burrow'],
      ],
      meanings: {
        spring: 'The season when many flowers start to grow.',
        summer: 'The hottest season of the year.',
        coat: 'The fur that keeps an animal warm.',
        brown: 'The color of milk chocolate.',
        blend: 'To hide by being the same color.',
        dirt: 'Soil from the ground.',
        burrow: 'An animal’s hole in the ground. It can also mean to dig into the ground.',
        icy: 'Very cold and covered in ice.',
      },
    }),
    {
      title: 'Choose the word that fits.',
      columns: 2,
      items: [
        choice('The snow melts. New buds open in ___.', 'spring', ['winter', 'dirt']),
        choice('Which season comes just before fall?', 'summer', ['winter', 'coat']),
        choice('The puppy has a soft, furry ___.', 'coat', ['dirt', 'chill']),
        choice('Which word tells the color of milk chocolate?', 'brown', ['icy', 'summer']),
        choice('A green bug can ___ in with green grass.', 'blend', ['sleep', 'eat']),
        choice('I dig a hole in the ___ and put my bean in it.', 'dirt', ['coat', 'summer']),
        choice('Rabbits ___ under the ground to make a home.', 'burrow', ['blend', 'eat']),
        choice('Be careful! The frozen steps are ___.', 'icy', ['brown', 'summer']),
      ],
    },
  ],
})
