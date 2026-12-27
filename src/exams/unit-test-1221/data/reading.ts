import { defineSection } from '../../../components/quiz/types'
import { choice, order, select, write } from '../../grade-1-midterm-1/helpers'
import { Ending, Play, Sharing, Start, Trouble } from '../ReadingCards'
import { art } from '../pictures'
import { dialogue, drama, evidence, infer } from './help'

export const readFirst = 'Bigger Shoes for the Big Race, myView 1.2 pp. 175–183'

export const race = defineSection({
  id: 'big-race',
  title: 'Bigger Shoes for the Big Race',
  subtitle: 'Read the play. How will the boys get ready for the race?',
  thumbnail: art.calvin.src,
  group: 'Open-book reading',
  readFirst,
  parts: [
    {
      source: 'myView pp. 175–179',
      title: 'Read the beginning. Look for the names and the clues about the boys.',
      aside: Start,
      items: [
        select('Tap the two speakers’ names in these lines.',
          'TIMMY: Look at my fast running shoes.\nDARIUS: Look at my superfast running shoes.',
          ['Timmy', 'Darius'], dialogue('Each name comes just before a colon. Calvin has no lines on these pages.')),
        choice('Which words tell what Timmy and Darius are getting ready for?',
          'I have a big race.', ['They are too small.', 'Look at my fast running shoes.'],
          evidence('Both boys talk about a race on pages 178 and 179.')),
        choice('What in the picture gives a clue that the boys like to run?',
          'A trophy and a picture of runners', ['A couch and a lamp', 'A rug and a pillow'],
          infer('People can win trophies in races. The picture on the wall shows runners racing.')),
      ],
    },
    {
      source: 'LAW p. 30',
      title: 'Choose the best answer about the beginning of the play.',
      aside: Start,
      items: [
        choice('What makes this reading a drama?', 'It has characters speaking in dialogue.',
          ['It tells us facts about a topic.', 'It has a happy ending.'],
          dialogue('The names show actors whose turn it is to say the next words.')),
        choice('Who are the characters in the story?', 'Timmy, Calvin and Darius',
          ['Timmy and his mom and dad', 'Calvin and his two sisters'],
          drama('Check the list of characters on page 175. It includes a boy who speaks later.')),
        choice('What is the setting of the story?', 'The boys are in the living room.',
          ['It takes place at school.', 'The story is all on the racetrack.'],
          drama('The play starts with the setting. The boys talk about a race while they sit on a couch at home.')),
      ],
    },
    {
      source: 'LAW p. 30',
      title: 'Answer in complete sentences.',
      aside: Start,
      items: [
        write('Why do Timmy and Darius need new shoes?', 'Their running shoes are too small for them.', {
          lines: 3, ...evidence('Timmy says, “They are too small.” Darius says his are too small too.'),
        }),
        write('Do you have a brother or sister? Do you have to share your things?', undefined, { lines: 3 }),
      ],
    },
    {
      source: 'myView pp. 180–181',
      title: 'Find the dialogue. Decide which lines the actors say.',
      aside: Sharing,
      items: [{
        kind: 'multi',
        options: ['Say it', 'Act it out'],
        rows: [
          { prompt: 'Timmy points to Darius’s shoes.', answer: 'Act it out' },
          { prompt: 'Can I have your superfast running shoes, Darius?', answer: 'Say it' },
          { prompt: 'You can have my superfast running shoes, Timmy.', answer: 'Say it' },
        ],
        ...dialogue('Pointing is an action. Timmy says the question and Darius says the answer.'),
      }],
    },
    {
      source: 'myView p. 182',
      title: 'Use the words and the picture to find out how the boys feel.',
      aside: Trouble,
      items: [
        choice('Which clue shows how Timmy feels about his shoes?',
          'He smiles and lifts his arms.', ['He looks down at his socks.', 'He sits with his chin in his hand.'],
          infer('Timmy is the boy wearing the shoes. His smile and raised arms show joy.')),
        choice('Which words show that Darius has a new problem?',
          'What should I do?', ['I have a big race too.', 'Maybe Calvin can help.'],
          evidence('Darius asks what to do because he has no running shoes now.')),
      ],
    },
    {
      source: 'myView p. 183',
      title: 'Read the ending. Find clues about Calvin in the words and the picture.',
      aside: Ending,
      items: [
        choice('Which words show that Calvin wants to help?', 'You can have them, Darius.',
          ['My superfast running shoes are too small for me.', 'Now we both have shoes for the big race!'],
          evidence('“You can have them” is Calvin’s offer to Darius.')),
        choice('Which picture detail goes with “Calvin enters, smiling”?',
          'The tallest boy smiles as he holds out the shoes.',
          ['The tallest boy looks at the floor and cries.', 'The tallest boy runs across a finish line.'],
          infer('The boy in orange has a smile on his face as he gives the shoes to Darius.')),
      ],
    },
    {
      source: 'LAW p. 33',
      title: 'Think about what changes in the second half of the play.',
      aside: Play,
      items: [
        choice('What kind of shoes does Timmy have after Darius gives him a pair?',
          'Superfast running shoes', ['Sandals for the beach', 'His old fast running shoes'],
          evidence('On page 181 Darius gives Timmy the pair he calls “superfast.”')),
        choice('How does Darius feel just after giving his shoes to Timmy?',
          'He feels sad and worried.', ['He feels happy to have new shoes.', 'He feels excited to see Timmy in his shoes.'],
          infer('On page 182 he sits in his socks with his chin in his hand. He wonders what to do.')),
        choice('What kind of story is this?', 'A drama with characters and dialogue',
          ['A poem with rhyming words and rhythm', 'A fairy tale with a magic ending'],
          drama('The boys take turns speaking, and the stage directions tell the actors what to do.')),
      ],
    },
    {
      source: 'LAW p. 33',
      title: 'Think about a time someone helped you. Write complete sentences.',
      aside: Ending,
      items: [
        write('Has a friend ever helped you like Calvin helped Darius? How did your friend help?', undefined, { lines: 3 }),
        write('How did you feel when your friend helped you?', undefined, { lines: 2 }),
      ],
    },
    {
      source: 'myView p. 185',
      title: 'Check your understanding. Look back at the play as you write.',
      aside: Play,
      items: [
        write('What parts of the text help you know that it is a drama, or play?',
          'It lists the characters and setting. Each name shows who says the next line.', {
            lines: 3, ...drama('Look at the lists on page 175 and the names before each line of dialogue.'),
          }),
        write('What does the author want us to think about as we read this text?',
          'Example — As we grow, we can share things that no longer fit us.', {
            lines: 3, ...infer('Each boy has grown. Think about what happens to two pairs of shoes that are too small.'),
          }),
        write('Why is Calvin able to help? Use text evidence.',
          'Calvin says his shoes are too small for him. Now Darius can wear them.', {
            lines: 3, ...evidence('Look at Calvin’s first line on page 183. He has outgrown his running shoes.'),
          }),
      ],
    },
    {
      title: 'Check the first half of the play. Look back if you need a clue.',
      aside: Play,
      items: [
        choice('Who speaks first?', 'Timmy', ['Darius', 'Calvin'],
          dialogue('The first name on page 176 is Timmy.')),
        choice('What word does Timmy use for his own running shoes at the start?',
          'fast', ['superfast', 'slow'], evidence('Compare Timmy’s first line on page 176 with Darius’s line on page 177.')),
        choice('Why do Timmy and Darius want shoes that fit?', 'They have a race coming up.',
          ['They want to swim.', 'They need to go to bed.'], evidence('Both boys say they have a big race.')),
        choice('What does Timmy point to?', 'Darius’s shoes', ['A lamp', 'The couch'],
          dialogue('The stage direction on page 180 tells the actor where to point.')),
        choice('What does Timmy ask Darius for?', 'His running shoes', ['His trophy', 'His help with homework'],
          evidence('Look for Timmy’s question on page 180.')),
      ],
    },
    {
      title: 'Check the second half of the play. Follow the two pairs of shoes.',
      aside: Play,
      items: [
        choice('Who has no running shoes on page 182?', 'Darius', ['Calvin', 'Timmy'],
          evidence('Darius has just given his pair away.')),
        choice('Who thinks of asking Calvin for help?', 'Timmy', ['Darius', 'Calvin'],
          dialogue('Look for the name before “Maybe Calvin can help.”')),
        choice('What does Calvin do as he comes in?', 'He smiles.', ['He waves a flag.', 'He sits down.'],
          dialogue('The stage direction tells the actor to enter with a smile.')),
        choice('Who says the last line together?', 'Timmy and Darius', ['Darius and Calvin', 'Timmy and Calvin'],
          dialogue('Two names come before the last line on page 183.')),
        order('Put the events in order.', [
          'Timmy sees that his shoes are too small.',
          'Darius gives Timmy his shoes.',
          'Timmy thinks Calvin can help.',
          'Calvin offers Darius his shoes.',
        ], { vertical: true, ...evidence('Follow the boys from the first shoe problem to the last offer of help.') }),
      ],
    },
  ],
})
