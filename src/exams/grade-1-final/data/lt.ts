import { defineSection, type PartInput, type Section } from '../../../components/quiz/types'
import { choice, matches, order, write } from '../../grade-1-midterm-1/helpers'
import { telling, asking } from '../../unit-test-1130/data/grammar'
import { poetry, longSleep, changes, collection } from '../../unit-test-1130/data/reading'
import { week11, week12 } from '../../unit-test-1130/data/vocabulary'
import { exclamatory } from '../../unit-test-1221/data/exclamatory'
import { imperative } from '../../unit-test-1221/data/imperative'
import { race, readFirst } from '../../unit-test-1221/data/reading'
import { elements, genre, inferences } from '../../unit-test-1221/data/skills'
import { week15, week16 } from '../../unit-test-1221/data/vocabulary'

// The two unit tests cover the same LAW and grammar spreads. Keep the original
// artwork and explanations, but replace drawing activities for the final only.
function review(section: Section, group = section.group) {
  const parts: PartInput[] = section.parts.map(part => {
    if (!part.items.some(i => i.kind === 'write' && i.draw)) return part
    switch (section.id) {
      case 'changes':
        return { ...part, title: 'Find the rhyme in the poem.',
          items: [write('Copy two words from the poem that rhyme.', 'Examples: brown and down, or white and night.')] }
      case 'declarative':
        return { ...part, items: [write('Write one telling sentence about yourself.', undefined, { lines: 2 })] }
      case 'interrogative':
        return { ...part, title: 'Ask a parent a question.',
          items: [write('Write your question and an answer your parent might give.', undefined, { lines: 3 })] }
      default:
        return { ...part, title: 'Use one of these words in a sentence.',
          items: part.items.map(i => i.kind === 'write' ? { ...i, draw: false } : i) }
    }
  })
  return defineSection({ ...section, group, parts })
}

const words = defineSection({
  id: 'word-check', title: 'Word check', group: 'Vocabulary', emoji: '🔍',
  subtitle: 'Try all four lists together.',
  parts: [
    {
      source: 'LT quizzes', title: 'Look at the picture. Choose the best word.',
      items: [
        choice('Which word best matches the picture?', 'snowfalls', ['dirt', 'leaves'], { picture: '🌨️' }),
        choice('Which season is usually the hottest?', 'summer', ['winter'], { picture: '🏖️' }),
        choice('How is the runner moving?', 'superfast', ['slowly'], { picture: '🏃💨' }),
        choice('The hand ___ to the right.', 'points', ['claps', 'waves'], { picture: '👉' }),
      ],
    },
    {
      source: 'LT quizzes', title: 'Match each word to its meaning.',
      items: matches({
        chill: 'A cold feeling', coat: 'Fur that keeps an animal warm',
        blend: 'Look like what is around you', spring: 'The season after winter',
        brown: 'The color of chocolate', maybe: 'It could happen', small: 'Little', both: 'The two together',
        new: 'The opposite of old', fast: 'Quick', race: 'A contest to see who is fastest', need: 'Must have',
      }),
    },
    {
      source: 'LT quizzes', title: 'Choose the word that makes sense.',
      items: [
        choice('The rabbit dug a ___ under the ground.', 'burrow', ['coat', 'chill']),
        choice('It is the coldest season of the year. It is ___.', 'winter', ['spring', 'summer']),
        choice('The water froze. Now the path is ___.', 'icy', ['warm', 'dry']),
        choice('The mouse ran ___ a hole in the wall.', 'through', ['both', 'maybe']),
        choice('I tied the laces on my ___.', 'shoes', ['race', 'coat']),
        choice('My feet have grown. I ___ a bigger pair.', 'need', ['both', 'race']),
        choice('Dad ___ me tie my shoes.', 'helps', ['points', 'needs']),
        choice('The runners line up to start the ___.', 'race', ['shoes', 'coat']),
      ],
    },
    {
      title: 'Write one whole sentence. Use both words.',
      items: ['winter, coat', 'dig, burrow', 'new, shoes', 'help, race'].map(pair =>
        write(pair, undefined, { lines: 2 })),
    },
  ],
})

const kinds = ['Declarative', 'Interrogative', 'Exclamatory', 'Imperative']
const quiz = defineSection({
  id: 'sentence-check', title: 'Four sentence types', group: 'Grammar', emoji: '💬',
  subtitle: 'Tell, ask, show a strong feeling or give a command.',
  parts: [
    {
      source: 'LT quizzes', title: 'What kind of sentence is it?',
      items: [
        {
          kind: 'multi', options: ['Declarative', 'Interrogative'],
          rows: [
            { prompt: 'Where do bears sleep?', answer: 'Interrogative' },
            { prompt: 'The fox has white fur.', answer: 'Declarative' },
            { prompt: 'My boots fit.', answer: 'Declarative' },
            { prompt: 'Do you like to run?', answer: 'Interrogative' },
          ],
        },
        {
          kind: 'multi', options: ['Exclamatory', 'Imperative'],
          rows: [
            { prompt: 'Wow, those shoes are bright!', answer: 'Exclamatory' },
            { prompt: 'Please sit with me.', answer: 'Imperative' },
            { prompt: 'Don’t step in the mud.', answer: 'Imperative' },
            { prompt: 'What a big race!', answer: 'Exclamatory' },
          ],
        },
      ],
    },
    {
      source: 'LT quizzes', title: 'Choose the missing end mark. Read commands in a calm voice.',
      items: [
        choice('Is that a fox___', '?', ['.', '!']),
        choice('The boys walk to school___', '.', ['?', '!']),
        choice('What a great day___', '!', ['.', '?']),
        choice('Please hold the door___', '.', ['!', '?']),
      ],
    },
    {
      source: 'LT quizzes', title: 'Rewrite the sentence. Fix the capital letter and end mark.',
      items: [
        write('the boys walk to school', 'The boys walk to school.', { lines: 2 }),
        write('a bear sleeps in a den', 'A bear sleeps in a den.', { lines: 2 }),
        write('does the fox dig', 'Does the fox dig?', { lines: 2 }),
      ],
    },
    {
      source: 'LT quizzes', title: 'Put the words in order to make a sentence.',
      items: [
        order('Ask about cats.', ['Do', 'cats', 'drink', 'milk?']),
        order('Ask about the park.', ['Where', 'is', 'the', 'park?']),
        order('Tell about Ben.', ['Ben', 'does', 'not', 'need', 'new shoes', 'for the race.']),
      ],
    },
    {
      source: 'LT quizzes', title: 'Read what Sam says. Pick the reply that fits.',
      items: [
        choice('Sam: Our dog is covered in mud. How can we get him clean?', 'Let’s wash him.', ['He likes to run.', 'He is brown.']),
        choice('Sam: Please hold him while I wash him.', 'OK, I’ll hold him.', ['I’ll let him run away.', 'I like cats.']),
        choice('Sam: The dog is clean now. Where can he play and stay clean?', 'On the dry rug.', ['In the mud.', 'In that dirty puddle.']),
      ],
    },
    {
      title: 'Read the sentence. What is its job?',
      items: [
        ['What is in the box?', 'Interrogative'], ['What a tiny puppy!', 'Exclamatory'],
        ['Please close the gate.', 'Imperative'], ['The gate is shut.', 'Declarative'],
        ['Let’s read a book.', 'Imperative'], ['Do we need a coat?', 'Interrogative'],
        ['Wow, we won the race!', 'Exclamatory'], ['I can tie my shoes.', 'Declarative'],
      ].map(([line, answer]) => choice(line, answer, kinds.filter(k => k !== answer))),
    },
    {
      title: 'Choose the line that does the job.',
      items: [
        choice('Give a command.', 'Don’t wake the baby.', ['The baby is awake.', 'What a cute baby!']),
        choice('Show a strong feeling.', 'Wow, that dog is huge!', ['Is that a big dog?', 'Look at the dog.']),
        choice('Ask a question.', 'Can I help you?', ['I can help you.', 'Help me, please.']),
        choice('Tell a fact.', 'The fox has four legs.', ['How many legs does a fox have?', 'Count its legs.']),
      ],
    },
    {
      title: 'Read the scene. Pick the best answer.',
      items: [
        choice('In the kitchen after school.\nAva: The jar is too high.\nBen: I can get it for you.\nWhere does this scene take place?',
          'In the kitchen', ['In a classroom', 'In the yard']),
        choice('May picks up a shoe.\nMay: Is this yours?\nLeo: Yes, thank you!\nWhich line tells an actor what to do?',
          'May picks up a shoe.', ['Is this yours?', 'Yes, thank you!']),
        choice('Tom: I forgot my lunch.\nKim: Here, you can have half of mine.\nWhat can you tell about Kim?',
          'She likes to share.', ['She forgot her lunch.', 'She wants to go home.'], {
            help: {
              term: 'Inference', definition: 'Use a clue and what you know to figure something out.',
              example: 'A boy opens his umbrella. It may be raining.',
              reason: 'Kim offers Tom part of her own lunch. That is a way to share.',
            },
          }),
        choice('Ben: The puppy is wet.\nAna: I have a towel.\nWhich command would help Ben?',
          'Please dry the puppy.', ['What a wet puppy!', 'Where is the puppy?']),
      ],
    },
  ],
})

const poems = defineSection({
  id: 'poem-check', title: 'Winter clues', group: 'Poetry and reading skills', emoji: '❄️',
  subtitle: 'Read both poems and check the details.', readFirst: 'Poetry Collection, myView pp. 137–145',
  parts: [
    {
      source: 'LT quiz', title: 'Is each sentence true or false?',
      items: [{
        kind: 'multi', options: ['True', 'False'], rows: [
          { prompt: 'The fox stays brown all winter.', answer: 'False' },
          { prompt: 'Both poems show what animals do when winter comes.', answer: 'True' },
          { prompt: 'The bear plays all day after it eats.', answer: 'False' },
        ],
      }],
    },
    {
      source: 'LT quiz', title: 'Choose the best answer.',
      items: [
        choice('How does white fur help the fox?', 'It helps the fox hide in snow.', ['It helps the fox dig.', 'It helps the fox run.']),
        choice('What does the bear do when red leaves fall?', 'It eats a lot.', ['It swims all day.', 'It looks for a friend.']),
        choice('Which word in the bear poem rhymes with sleep?', 'deep', ['snow', 'day']),
      ],
    },
  ],
})

const rhymeCheck = defineSection({
  id: 'rhyme-check', title: 'Poem sounds', group: 'Poetry and reading skills', emoji: '👏',
  subtitle: 'Read a line and find a rhyme.',
  parts: [
    {
      source: 'LT quiz', title: 'Finish each rhyme.',
      items: [
        choice('I sit on a log. I see a green ___.', 'frog', ['fish', 'leaf']),
        choice('I look at the sky. A bird flies ___.', 'by', ['up', 'home']),
        choice('A mouse in a hat sits by a ___.', 'cat', ['dog', 'cow']),
      ],
    },
    {
      title: 'Think about how a poem sounds.',
      items: [
        choice('Which two words have the same middle and ending sounds?', 'chill and hill', ['coat and cat', 'day and dig']),
        choice('Mia claps a steady beat as she reads. What does she hear?', 'rhythm', ['a title', 'a setting']),
      ],
    },
    {
      title: 'Read the two lines. Pick the best answer.',
      items: [
        choice('I see a fox upon a hill.\nIt hears my steps and stands so still.\nWhich two words rhyme?',
          'hill and still', ['fox and steps', 'hears and hill']),
        choice('My little bear is tucked in tight.\nHe sleeps beside me every ___.\nWhich word makes sense and rhymes with tight?',
          'night', ['day', 'time']),
        choice('Snow is falling on the ground.\nTiny paws don’t make a sound.\nWhich word also rhymes with the last word of both lines?',
          'round', ['snow', 'sand']),
        choice('I tap my feet. I clap my hands.\nI tap my feet. I clap my hands.\nWhat can you feel as you clap along?',
          'A steady beat', ['The setting of a play', 'A pair of rhyming words']),
      ],
    },
  ],
})

const play = defineSection({
  id: 'play-check', title: 'Who helps whom?', group: 'Open-book reading', emoji: '👟',
  subtitle: 'Follow the shoes from one runner to the next.', readFirst,
  parts: [
    {
      source: 'LT quiz', title: 'Is each sentence true or false?',
      items: [{
        kind: 'multi', options: ['True', 'False'], rows: [
          { prompt: 'A drama is written to be acted out.', answer: 'True' },
          { prompt: 'Calvin buys new shoes for Timmy.', answer: 'False' },
          { prompt: 'Timmy and Darius both have a big race.', answer: 'True' },
        ],
      }],
    },
    {
      source: 'LT quiz', title: 'Use the play to answer.',
      items: [
        choice('What is Timmy’s problem at the start?', 'His shoes are too small.', ['He lost his shoes.', 'He missed the race.']),
        choice('Who gives Timmy a pair of shoes?', 'Darius', ['Calvin', 'Dad']),
        choice('What do we call the time and place of a play?', 'The setting', ['The plot', 'The dialogue']),
        write('Where are the boys in the play? Write a sentence.', 'They are in the living room.', { lines: 2 }),
      ],
    },
    {
      title: 'Put the events in order.',
      items: [order('Start with the first thing Timmy does.', [
        'Timmy tries on his own shoes.', 'Timmy asks Darius for shoes.',
        'Darius gives his shoes to Timmy.', 'Calvin offers his shoes to Darius.',
      ], { vertical: true })],
    },
  ],
})

export const ltSections = [
  ...[week11, week12, week15, week16].map(s => review(s)), words,
  ...[telling, asking, exclamatory, imperative].map(s => review(s)), quiz,
  poetry, rhymeCheck, longSleep, review(changes), collection, poems,
  genre, race, elements, inferences, play,
]
