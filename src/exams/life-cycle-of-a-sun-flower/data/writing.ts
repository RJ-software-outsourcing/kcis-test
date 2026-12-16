import { defineSection } from '../../../components/quiz/types'
import { choice, order, write } from '../../grade-1-midterm-1/helpers'
import { declarative } from '../../unit-test-1130/data/help'
import { art } from '../pictures'
import { mainIdea, sequence } from './help'

export const writing = defineSection({
  id: 'writing',
  title: 'Writing',
  subtitle: 'Write facts, show steps, and check telling sentences.',
  thumbnail: art.notebook.src,
  group: 'More from Week 2',
  parts: [
    {
      source: 'myView p. 57',
      title: 'Read the passage. Write what it is mostly about.',
      items: [
        write('First, dig a small hole. Next, put the seed in the hole. Then, cover the seed with dirt. Last, water the seed.',
          'The passage tells how to plant a seed.', {
            lines: 2,
            ...mainIdea('Digging a hole is just one step. Think of a name for the job that takes all four steps.'),
          }),
      ],
    },
    {
      source: 'myView p. 74',
      title: 'Write a fact and a detail that fit the main idea.',
      items: [
        write('Plants grow and change. What is one fact about this? Add a detail.',
          'One answer is “Leaves grow on stems. The first leaves are small.”', {
            lines: 3,
            ...mainIdea('Choose a change you can see on a plant. Give a detail about what it looks like or where it happens.'),
          }),
      ],
    },
    {
      source: 'myView p. 80',
      title: 'Use sequence words to tell about your day.',
      items: [
        write('What do you do first, next, then, and last? Write your steps.',
          'One answer is “First, I get up. Next, I wash. Then I eat. Last, I go to school.”', {
            lines: 5,
            ...sequence('Put each event where it belongs in your day. Use time words to help your reader follow along.'),
          }),
      ],
    },
    {
      source: 'myView p. 87',
      title: 'Read “Pets.” Draw a picture that shows one of the details.',
      items: [
        write('Having a pet can be fun, but it is a lot of work! You need to feed your pet, clean your pet, and play with your pet.',
          'You could draw someone giving a pet food, washing it, or playing with it.', { draw: true, lines: 0 }),
      ],
    },
    {
      source: 'myView pp. 57, 74, 87',
      title: 'Make a page for your own informational book.',
      items: [
        write('Choose a topic. Write a main idea, a fact, and a detail about it. Draw a picture to go with your words.',
          'One example is “Birds build nests. They gather sticks. Some use soft grass, too.” Draw the nest.', {
            draw: true, lines: 5,
            ...mainIdea('Ask yourself if each sentence and your picture tell the reader more about the same topic.'),
          }),
      ],
    },
    {
      source: 'myView p. 88',
      title: 'Fix the end mark. Write each declarative sentence correctly.',
      items: [
        write('The plant is green!', 'The plant is green.', {
          lines: 2, ...declarative('This sentence tells the color of the plant. Use a period at the end.'),
        }),
        write('It will grow tall?', 'It will grow tall.', {
          lines: 2, ...declarative('These words tell what will happen. Replace the question mark with a period.'),
        }),
      ],
    },
    {
      source: 'myView p. 89',
      title: 'Ask and answer questions with a partner.',
      items: [
        choice('You do not understand your friend’s idea. What could you ask?',
          'What do you mean?', ['What time is it?', 'Where is my book?']),
        choice('What does your plant need? Pick a complete sentence.',
          'My plant needs water.', ['Some water.', 'Needs water.']),
      ],
    },
    {
      title: 'Think about the main idea and the details.',
      items: [
        choice('A bird feeds her chicks. She keeps them warm. What is the main idea?',
          'A bird cares for her chicks.', ['A bird can fly.', 'A bird has wings.'],
          mainIdea('Both feeding the chicks and keeping them warm are ways to care for them.')),
        choice('The main idea is “Our garden has many colors.” Which detail fits?',
          'We have red and yellow flowers.', ['We water the plants.', 'Our yard has a gate.'],
          mainIdea('The words “red” and “yellow” give an exact detail about colors.')),
        choice('The text tells how to plant a seed. Which picture would help a reader?',
          'a hand putting a seed into soil', ['a bird building a nest', 'a dog with a ball']),
        order('Put these steps in order.', ['First, get a pot.', 'Next, fill it with soil.', 'Then, plant a seed.', 'Last, add water.'],
          { vertical: true, ...sequence('The time words tell where each step goes. The pot must have soil before the seed goes in.') }),
      ],
    },
    {
      title: 'Read each telling sentence. Check the words and the end mark.',
      items: [
        {
          kind: 'multi',
          options: ['.', '?', '!'],
          rows: [
            { prompt: 'I see two buds___', answer: '.' },
            { prompt: 'The leaves are small___', answer: '.' },
          ],
          ...declarative('Both sentences make statements. Each one ends with a period.'),
        },
        order('Make a declarative sentence.', ['My', 'plant', 'has', 'green', 'leaves.'],
          declarative('Begin with “My.” Put the word with the period at the end.')),
        write('Write a telling sentence about this picture.', 'One answer is “The flower is yellow.”', {
          lines: 2, images: [art.flower], ...declarative('Tell one fact about the flower. Begin with a capital and end with a period.'),
        }),
      ],
    },
  ],
})
