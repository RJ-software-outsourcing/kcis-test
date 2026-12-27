import { defineSection } from '../../../components/quiz/types'
import { choice, order, write } from '../../grade-1-midterm-1/helpers'
import { art } from '../pictures'
import { feeling, marks } from './help'

const pick = (answer: string, other: string, reason: string) =>
  choice('Which sentence shows strong feeling?', answer, [other], feeling(reason))

const say = (who: string, image: typeof art.cody, line: string, clue: string) =>
  write(`What might ${who} say?`, `Example — ${line}`, {
    images: [image], lines: 2, ...feeling(clue),
  })

export const exclamatory = defineSection({
  id: 'exclamatory',
  title: 'Exclamatory sentences',
  subtitle: 'Show surprise, excitement or a strong feeling.',
  thumbnail: art.cody.src,
  group: 'Grammar',
  parts: [
    {
      source: 'myGrammar p. 26',
      title: 'Choose the exclamatory sentence.',
      columns: 2,
      items: [
        pick('Wow, it is snowing!', 'It is snowing.', '“Wow” and the exclamation mark show excitement about the snow.'),
        pick('Wow, that fox is white!', 'The fox is white.', '“Wow” shows surprise at the color of the fox.'),
        pick('What a big bear!', 'The bear is big.', '“What a big bear!” shows surprise at its size.'),
        pick('Oh no, the path is icy!', 'There is ice outside.', '“Oh no” shows that the speaker is worried about the ice.'),
      ],
    },
    {
      source: 'myGrammar p. 26',
      title: 'Choose E for exclamatory or D for declarative.',
      items: [{
        kind: 'multi',
        options: ['E', 'D'],
        rows: [
          { prompt: 'The fox has white fur.', answer: 'D' },
          { prompt: 'Wow, the fox is hard to find!', answer: 'E' },
          { prompt: 'What big snowflakes!', answer: 'E' },
          { prompt: 'The bear sleeps in winter.', answer: 'D' },
        ],
        ...feeling('The fur and the winter sleep are facts. “Wow” and “What big snowflakes!” show surprise.'),
      }],
    },
    {
      source: 'myGrammar p. 26',
      title: 'Rewrite each exclamation. Add the missing end mark.',
      items: [
        write('Wow, the snow is deep', 'Wow, the snow is deep!', {
          lines: 2, ...feeling('“Wow” tells us the speaker is surprised by all the snow.'),
        }),
        write('Oh no, here comes a bear', 'Oh no, here comes a bear!', {
          lines: 2, ...feeling('“Oh no” shows how scared the speaker is.'),
        }),
      ],
    },
    {
      source: 'myGrammar p. 27',
      title: 'Choose the exclamatory sentence.',
      items: [
        pick('How cute the sleeping bear is!', 'The bear sleeps in winter.', '“How cute” tells how the speaker feels about the sleeping bear.'),
        pick('What a snowy day!', 'The snow is falling.', '“What a” shows a feeling about the snowy day. No one is asking a question.'),
        pick('What pretty red leaves!', 'The leaves fall from the tree.', 'The speaker is excited about the color of the leaves.'),
      ],
    },
    {
      source: 'myGrammar p. 27',
      title: 'Write an exclamation. If you see a statement, turn it into an exclamation.',
      items: [
        write('The fox is white.', 'Example — Wow, the fox is white!', {
          lines: 2, ...feeling('You can add “Wow” to show surprise at the white fox.'),
        }),
        write('My mom is sleeping.', 'Example — Oh, my mom is sleeping!', {
          lines: 2, ...feeling('Imagine you are surprised to see Mom asleep.'),
        }),
        write('The wind is strong.', 'Example — How strong the wind is!', {
          lines: 2, ...feeling('Try starting with “How strong” to show your surprise.'),
        }),
        write('Write an exclamation about your favorite animal.', 'Example — What a long neck that giraffe has!', {
          lines: 2, ...feeling('Think of something amazing about the animal. Show how you feel about it.'),
        }),
      ],
    },
    {
      source: 'myGrammar p. 28',
      title: 'Is the speaker excited or asking a question? Choose the end mark.',
      items: [{
        kind: 'multi',
        options: ['!', '?'],
        rows: [
          { prompt: 'Christmas is coming___', answer: '!' },
          { prompt: 'What should I prepare for Santa___', answer: '?' },
          { prompt: 'When is the Christmas party___', answer: '?' },
          { prompt: 'I feel very excited___', answer: '!' },
          { prompt: 'All my friends will join the party___', answer: '!' },
          { prompt: 'Where can I hide the gifts___', answer: '?' },
        ],
        ...marks('The speaker asks what to prepare, when the party is and where to hide the gifts. The other lines share exciting news.'),
      }],
    },
    {
      source: 'myGrammar p. 28',
      title: 'Read the Christmas poem. Mark each exclamatory sentence with E. Choose D for the others.',
      items: [{
        kind: 'multi',
        options: ['E', 'D'],
        rows: [
          { prompt: 'Santa comes on Christmas Eve.', answer: 'D' },
          { prompt: 'What a beautiful sight!', answer: 'E' },
          { prompt: 'Wow, the room is so bright!', answer: 'E' },
          { prompt: 'He leaves gifts and goes home before sunrise.', answer: 'D' },
          { prompt: 'The kids get many new toys.', answer: 'D' },
          { prompt: 'How happy the girls and boys are!', answer: 'E' },
        ],
        ...feeling('The speaker feels excited about the beautiful sight, the bright room and the happy children. Look for three exclamation marks.'),
      }],
    },
    {
      source: 'myGrammar p. 29',
      title: 'Look at each picture. Write what the speaker might say in an exclamatory sentence.',
      columns: 2,
      items: [
        say('Cody', art.cody, 'Wow, what a cool car!', 'Cody looks surprised. What is he pointing at?'),
        say('Ellen', art.ellen, 'What a cute puppy!', 'Look at the face in the car window. What makes Ellen smile?'),
        say('Will', art.will, 'Oh no, my dog is running away!', 'Will looks worried. Look where the puppy is going.'),
        say('the kids', art.kids, 'That puppy is so fast!', 'The children are running after the puppy. Imagine how they feel.'),
      ],
    },
    {
      title: 'Read the clues. Choose or build the sentence.',
      items: [
        pick('How high that kite can fly!', 'The kite is in the sky.', '“How high” shows that the kite goes much higher than expected.'),
        pick('Hooray, we won the race!', 'Did we win the race?', '“Hooray” is a cheer. The other speaker wants an answer.'),
        choice('You are surprised by a huge wave. What do you say?', 'What a huge wave!', ['When did the wave come?', 'There is a wave.'],
          feeling('“What a huge wave!” shows how you feel about the size of the wave.')),
        order('Put the words in order to show joy.', ['Wow,', 'we', 'did', 'it!'],
          feeling('Start with the excited word. Then tell what happened.')),
        {
          kind: 'multi',
          prompt: 'Choose the end marks. Read the last line as a calm request.',
          options: ['!', '?', '.'],
          rows: [
            { prompt: 'Where is my hat___', answer: '?' },
            { prompt: 'What a funny hat___', answer: '!' },
            { prompt: 'Please put on your hat___', answer: '.' },
          ],
          ...marks('The first speaker wants an answer. The next is surprised. The last makes a calm request, so use a period.'),
        },
        write('You see a rainbow. Write what you might shout.', 'Example — What a bright rainbow!', {
          lines: 2, ...feeling('Start with a capital letter and show how you feel about the colors.'),
        }),
      ],
    },
  ],
})
