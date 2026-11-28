import { defineSection } from '../../../components/quiz/types'
import { choice, order, write, yesNo } from '../../grade-1-midterm-1/helpers'
import { ClassroomDialogue, OceanScene, RoseDialogue } from '../ReadingCards'

export const telling = defineSection({
  id: 'declarative',
  title: 'Declarative sentences',
  subtitle: 'Find, build, and write telling sentences.',
  emoji: '✏️',
  group: 'Grammar',
  parts: [
    {
      source: 'myGrammar p. 18',
      title: 'Is this a declarative sentence?',
      columns: 2,
      items: [
        yesNo('Is the sunflower yellow?', false),
        yesNo('The sunflower is yellow.', true),
        yesNo('Small leaves grow on stems.', true),
        yesNo('Buds form on stems!', false),
        yesNo('Do the seeds need water?', false),
        yesNo('Roots take water into the plant.', true),
      ],
    },
    {
      source: 'myGrammar p. 18',
      title: 'Rewrite each as a declarative sentence.',
      items: [
        write('The flower is tall!', 'The flower is tall.'),
        write('The leaves are green?', 'The leaves are green.'),
      ],
    },
    {
      source: 'myGrammar p. 18',
      title: 'Put the words in order to tell something.',
      items: [
        order(undefined, ['Stems', 'grow', 'tall.']),
        order(undefined, ['Plants', 'need', 'sunlight.']),
      ],
    },
    {
      source: 'myGrammar p. 19',
      title: 'Is this a declarative sentence?',
      columns: 2,
      items: [
        yesNo('The roots grow underground.', true),
        yesNo('Does the plant need water?', false),
        yesNo('Sunflowers bloom in summer.', true),
        yesNo('The buds open slowly.', true),
        yesNo('Is the seed growing?', false),
      ],
    },
    {
      source: 'myGrammar p. 19',
      title: 'Write each sentence with a capital letter and a period.',
      items: [
        write('The leaves are green', 'The leaves are green.'),
        write('the seed grows in soil.', 'The seed grows in soil.'),
        write('plants need sunlight', 'Plants need sunlight.'),
      ],
    },
    {
      source: 'myGrammar p. 19',
      title: 'Write two declarative sentences about your home.',
      items: [write('Tell two things about your home.', undefined, { lines: 3 })],
    },
    {
      source: 'myGrammar p. 20',
      title: 'Is this written as a declarative sentence?',
      columns: 2,
      items: [
        yesNo('The bear eats lots of food before it sleeps through winter.', true),
        yesNo('Why does the fox’s coat change color in winter?', false),
        yesNo('the leaves change color and fall to the ground!', false),
        yesNo('Where do animals find food when snow covers the ground?', false),
        yesNo('We wear warm coats and gloves to stay warm in winter.', true),
        yesNo('How do birds find their way to warmer places?', false),
      ],
    },
    {
      source: 'myGrammar p. 20',
      title: 'Rewrite each as a declarative sentence.',
      items: [
        write('i wake up at six o’clock?', 'I wake up at six o’clock.'),
        write('sam wears a warm coat in winter!', 'Sam wears a warm coat in winter.'),
      ],
    },
    {
      source: 'myGrammar p. 20',
      title: 'Put the words in order to make a declarative sentence.',
      items: [order(undefined, ['They', 'play', 'soccer', 'at the park.'])],
    },
    {
      source: 'myGrammar p. 21',
      title: 'Look at the picture and read the conversation.',
      aside: RoseDialogue,
      items: [choice('Who uses declarative sentences?', 'Rose', ['The guard'])],
    },
    {
      source: 'myGrammar p. 21',
      title: 'Tell something about yourself.',
      items: [write('Write one declarative sentence. Draw a picture to match.', undefined, { lines: 2, draw: true })],
    },
    {
      title: 'Choose or build a telling sentence.',
      items: [
        choice('Which sentence tells you something?', 'The fox has soft fur.', ['Does the fox have soft fur?', 'Where is the fox?']),
        choice('Which sentence tells where the bear sleeps?', 'The bear sleeps in a den.', ['Where does the bear sleep?', 'Does the bear sleep?']),
        order(undefined, ['My', 'boots', 'are', 'brown.']),
        write('Fix this telling sentence.   my hat is warm', 'My hat is warm.'),
      ],
    },
  ],
})

export const asking = defineSection({
  id: 'interrogative',
  title: 'Interrogative sentences',
  subtitle: 'Find, build, and write questions.',
  emoji: '💬',
  group: 'Grammar',
  parts: [
    {
      source: 'myGrammar p. 22',
      title: 'Is this an interrogative sentence?',
      columns: 2,
      items: [
        yesNo('Can dolphins swim?', true),
        yesNo('Dolphins swim fast.', false),
        yesNo('Where does the duck live?', true),
        yesNo('The duck lives near water.', false),
        yesNo('Baby elephants grow bigger.', false),
        yesNo('How big do they grow?', true),
      ],
    },
    {
      source: 'myGrammar p. 22',
      title: 'Rewrite each as an interrogative sentence.',
      items: [
        write('Where does the penguin sleep', 'Where does the penguin sleep?'),
        write('Will the eagle fly away', 'Will the eagle fly away?'),
      ],
    },
    {
      source: 'myGrammar p. 22',
      title: 'Decide whether each sentence asks or tells. Choose its ending.',
      items: [{
        kind: 'multi',
        options: ['Asks (?)', 'Tells (.)'],
        rows: [
          { prompt: 'Can the duck swim', answer: 'Asks (?)' },
          { prompt: 'The duck swims fast', answer: 'Tells (.)' },
          { prompt: 'Where is the nest', answer: 'Asks (?)' },
          { prompt: 'The chicks are hungry', answer: 'Tells (.)' },
          { prompt: 'Dolphins need air', answer: 'Tells (.)' },
          { prompt: 'Do elephants live in herds', answer: 'Asks (?)' },
        ],
      }],
    },
    {
      source: 'myGrammar p. 23',
      title: 'Find the clue word and end mark for each question.',
      items: [
        choice('Can the baby dolphin swim?', 'Can … ?', ['dolphin … ?', 'Can … .']),
        yesNo('“The elephant is very big.” Is this a question?', false),
        choice('Where does the eagle live?', 'Where … ?', ['eagle … ?', 'Where … .']),
        choice('Do penguins live in cold places?', 'Do … ?', ['cold … ?', 'Do … .']),
      ],
    },
    {
      source: 'myGrammar p. 23',
      title: 'Choose the end mark.',
      items: [{
        kind: 'multi',
        options: ['.', '?'],
        rows: [
          { prompt: 'Can a calf swim___', answer: '?' },
          { prompt: 'Do dolphins need air___', answer: '?' },
          { prompt: 'Where is the eagle’s nest___', answer: '?' },
          { prompt: 'The duck swims fast___', answer: '.' },
          { prompt: 'Baby elephants grow bigger___', answer: '.' },
          { prompt: 'The chicks hatch___', answer: '.' },
        ],
      }],
    },
    {
      source: 'myGrammar p. 23',
      title: 'Put the words in order to ask a question.',
      items: [
        order(undefined, ['Can', 'dolphins', 'swim?']),
        order(undefined, ['Where', 'is', 'the', 'nest?']),
      ],
    },
    {
      source: 'myGrammar p. 23',
      title: 'Ask your teacher something.',
      items: [write('Write a question for your teacher.', undefined, { lines: 2 })],
    },
    {
      source: 'myGrammar p. 24',
      title: 'Look at the picture and read the conversation.',
      aside: ClassroomDialogue,
      items: [choice('Who uses interrogative sentences?', 'Ms. Lin', ['Miffy'])],
    },
    {
      source: 'myGrammar p. 24',
      title: 'Is this an interrogative sentence?',
      columns: 2,
      items: [
        yesNo('Does a chick hatch from an egg?', true),
        yesNo('Snow falls in winter.', false),
        yesNo('The flowers are beautiful.', false),
        yesNo('Can a baby turtle swim?', true),
      ],
    },
    {
      source: 'myGrammar p. 24',
      title: 'Fix the question. Then use the picture to answer it.',
      aside: OceanScene,
      items: [
        write('what can you see in the ocean', 'What can you see in the ocean?'),
        write('Write your answer in a complete sentence.', 'One answer is “I can see fish in the ocean.”', { lines: 2 }),
      ],
    },
    {
      source: 'myGrammar p. 25',
      title: 'Is this an interrogative sentence?',
      columns: 2,
      items: [
        yesNo('The ant is very small.', false),
        yesNo('Where do you live?', true),
        yesNo('Bears sleep in a den.', false),
        yesNo('Do you see Mr. Lin at lunch?', true),
        yesNo('My friends are nice to me.', false),
      ],
    },
    {
      source: 'myGrammar p. 25',
      title: 'Put the words in order to ask a question.',
      items: [
        order(undefined, ['Can', 'lions', 'roar?']),
        order(undefined, ['Is', 'it', 'cold', 'in', 'winter?']),
      ],
    },
    {
      source: 'myGrammar p. 25',
      title: 'Write a question for your mom or dad. Draw or write an answer.',
      items: [write('Write your question. Use the space below for the answer.', undefined, { lines: 3, draw: true })],
    },
    {
      title: 'Ask about something you want to know.',
      items: [
        choice('You want to know where a fox lives. What do you ask?', 'Where does the fox live?', ['When does the fox eat?', 'The fox lives here.']),
        choice('Which mark finishes the question?   Can you see my coat___', '?', ['.', '!']),
        order(undefined, ['Does', 'the', 'bear', 'sleep?']),
        write('Fix this question.   where is my hat', 'Where is my hat?'),
      ],
    },
  ],
})
