import { defineSection } from '../../../components/quiz/types'
import { choice, order, write } from '../../grade-1-midterm-1/helpers'
import { art } from '../pictures'
import { command, marks } from './help'

const rules = [
  { left: 'quiet', image: art.quiet, right: 'Be quiet.' },
  { left: 'sit', image: art.sit, right: 'Sit nicely.' },
  { left: 'snack', image: art.noSnacks, right: 'Don’t eat in class.' },
  { left: 'listen', image: art.listen, right: 'Listen to the teacher.' },
  { left: 'book', image: art.book, right: 'Open your book.' },
  { left: 'hand', image: art.hand, right: 'Raise your hand.' },
]

const pick = (answer: string, other: string, reason: string) =>
  choice('Which sentence tells someone what to do?', answer, [other], command(reason))

export const imperative = defineSection({
  id: 'imperative',
  title: 'Imperative sentences',
  subtitle: 'Give a command or make a polite request.',
  thumbnail: art.hand.src,
  group: 'Grammar',
  parts: [
    {
      source: 'myGrammar p. 30',
      title: 'Choose the command or request.',
      columns: 2,
      items: [
        pick('Tie your shoes.', 'My shoes are new.', '“Tie” tells you what to do with your shoes.'),
        pick('Run to the finish line.', 'I run very fast.', '“Run” asks you to do something. “I run” tells you about the speaker.'),
        pick('Please help your friend.', 'My friend is helpful.', '“Please help” asks you to do a kind thing.'),
        pick('Sit down.', 'I am sitting down.', '“Sit” tells you what to do. The other sentence tells what I am doing.'),
      ],
    },
    {
      source: 'myGrammar p. 30',
      title: 'Choose C for a command or request. Choose N for any other sentence.',
      items: [{
        kind: 'multi',
        options: ['C', 'N'],
        rows: [
          { prompt: 'Wear your running shoes.', answer: 'C' },
          { prompt: 'My friend has new shoes.', answer: 'N' },
          { prompt: 'Please take out a pencil.', answer: 'C' },
          { prompt: 'Jane can ride a bike.', answer: 'N' },
        ],
        ...command('“Wear” and “Please take out” tell you what to do. The other sentences tell facts about a friend and Jane.'),
      }],
    },
    {
      source: 'myGrammar p. 30',
      title: 'Pick a verb to start each command.',
      items: [
        choice('___ fast in the race.', 'Run', ['Open', 'Tie'], command('A runner moves fast in a race.')),
        choice('___ your homework.', 'Do', ['Wear', 'Ride'], command('“Do” tells someone to work on the homework.')),
        choice('___ the door.', 'Open', ['Read', 'Sit'], command('You can open a door to let a friend in.')),
      ],
    },
    {
      source: 'myGrammar p. 31',
      title: 'Find the imperative sentences. Choose Yes for each one.',
      items: [{
        kind: 'multi',
        options: ['Yes', 'No'],
        rows: [
          { prompt: 'Tie your shoes.', answer: 'Yes' },
          { prompt: 'My shoes are small.', answer: 'No' },
          { prompt: 'Help your friend.', answer: 'Yes' },
          { prompt: 'Please help me.', answer: 'Yes' },
          { prompt: 'I am ready for the race.', answer: 'No' },
          { prompt: 'Look at the finish line.', answer: 'Yes' },
        ],
        ...command('Tie, help and look give you actions to do. “Please” can come before an action word. Two sentences just tell you something.'),
      }],
    },
    {
      source: 'myGrammar p. 31',
      title: 'Rewrite each one as a calm command or request. Fix the end mark.',
      items: [
        write('Run to the finish line!', 'Run to the finish line.', {
          lines: 2, ...command('The coach is giving a calm direction. A period works here.'),
        }),
        write('Please be quiet!', 'Please be quiet.', command('Make it a quiet request by using a period.')),
        write('Open the gate?', 'Open the gate.', command('The speaker wants someone to open the gate. There is no question to answer.')),
      ],
    },
    {
      source: 'myGrammar p. 31',
      title: 'Choose the best imperative sentence for each situation.',
      items: [
        choice('Your bike is ready.', 'Ride your bike.', ['My bike is ready!'],
          command('“Ride” tells someone what to do with the bike.')),
        choice('Your friend dropped a pencil.', 'Please help your friend.', ['My friend dropped a pencil?'],
          command('Asking someone to help is a request. The other speaker is asking a question.')),
      ],
    },
    {
      source: 'myGrammar p. 31',
      title: 'Write one imperative sentence in each space.',
      items: [
        write('Write a command.', 'Example — Put on your coat.', {
          lines: 2, ...command('Pick an action word to start your command.'),
        }),
        write('Make a polite request.', 'Example — Please feed the fish.', {
          lines: 2, ...command('Try “Please” before the action word.'),
        }),
      ],
    },
    {
      source: 'myGrammar p. 32',
      title: 'Match each picture to a classroom rule.',
      items: [
        { kind: 'match', pairs: rules.slice(0, 3),
          ...command('Look for the finger on the lips, the child sitting up straight and the red line across a snack.') },
        { kind: 'match', pairs: rules.slice(3),
          ...command('A hand by an ear means listening. A hand high in the air means a student wants a turn.') },
      ],
    },
    {
      source: 'myGrammar p. 32',
      title: 'Look at each picture and write the whole classroom rule.',
      columns: 2,
      items: rules.map(({ image, right }) =>
        write('Write a rule that fits the picture.', 'Example — ' + right, {
          images: [image], lines: 2,
          ...command(`One rule that fits is “${right}” Start with a capital letter and check the end mark.`),
        }),
      ),
    },
    {
      source: 'myGrammar p. 32',
      title: 'Choose an end mark for each calm command or exclamation.',
      items: [{
        kind: 'multi',
        options: ['.', '!'],
        rows: [
          { prompt: 'Please close the door___', answer: '.' },
          { prompt: 'What a cute puppy___', answer: '!' },
          { prompt: 'Raise your hand___', answer: '.' },
          { prompt: 'Don’t run in the classroom___', answer: '.' },
          { prompt: 'How beautiful the flowers are___', answer: '!' },
        ],
        ...marks('The puppy and the flowers bring out strong feelings. The other speakers give directions. “Don’t” tells you to stop or avoid an action.'),
      }],
    },
    {
      source: 'myGrammar p. 33',
      title: 'Choose C for a command or request. Choose E for an exclamation.',
      items: [{
        kind: 'multi',
        options: ['C', 'E'],
        rows: [
          { prompt: 'Please sit down.', answer: 'C' },
          { prompt: 'Close your book.', answer: 'C' },
          { prompt: 'What a beautiful day!', answer: 'E' },
          { prompt: 'Don’t run in the classroom.', answer: 'C' },
          { prompt: 'Wow, that is a big dog!', answer: 'E' },
        ],
        ...marks('Sitting, closing a book and keeping from running are classroom directions. The day and the dog surprise the speakers.'),
      }],
    },
    {
      source: 'myGrammar p. 33',
      title: 'Rewrite each command. Check the first letter and the end mark.',
      items: [
        write('finish the homework', 'Finish the homework.', {
          lines: 2, ...command('Start “Finish” with a capital F. Finish the calm command with a period.'),
        }),
        write('wash your hands', 'Wash your hands.', command('Start “Wash” with a capital W. Put a period after “hands.”')),
      ],
    },
    {
      source: 'myGrammar p. 33',
      title: 'Look at the picture. Put the words in order to make a command.',
      items: [
        order('Make a polite request.', ['Please', 'write', 'your', 'name.'], {
          images: [art.write], ...command('Start with “Please” and then the action word. What should the boy write?'),
        }),
        order('Tell someone what to do.', ['Look', 'at', 'the', 'picture.'], {
          images: [art.picture], ...command('“Look at” goes together. Then say what to look at.'),
        }),
      ],
    },
    {
      title: 'Choose the command or request that fits.',
      items: [
        choice('A friend cannot reach the box on a high shelf. What could your friend ask you to do?',
          'Please get the box.', ['The box is high.', 'What a big box!'],
          command('“Please get” asks someone to bring the box down.')),
        choice('You want your team to wait. Which words tell them to wait?',
          'Stay here.', ['We are here.', 'Where are you?'],
          command('“Stay” asks the team to keep still in one place.')),
        choice('The floor is wet. Choose a rule that will keep the class safe.',
          'Walk slowly.', ['Run fast.', 'The floor is wet.'],
          command('Two choices give commands. Walking slowly helps keep people from slipping.')),
        choice('Which sentence asks someone to stop doing something?',
          'Don’t push in line.', ['Stand in line.', 'Are you in line?'],
          command('“Don’t” tells you which action to stop.')),
        order('Build a polite request.', ['Please', 'close', 'the', 'gate.'],
          command('Use “Please” before the action word. Then name the thing to close.')),
        write('Tell a friend how to care for a plant.', 'Example — Water the plant.', {
          lines: 2, ...command('Think of one helpful action for a plant. Start with that action word.'),
        }),
      ],
    },
  ],
})
