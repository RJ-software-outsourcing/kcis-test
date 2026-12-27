import { defineSection } from '../../../components/quiz/types'
import { choice, order, write, yesNo } from '../../grade-1-midterm-1/helpers'
import { ClassroomDialogue, OceanScene, RoseDialogue } from '../ReadingCards'
import { declarative, interrogative, sentenceKinds } from './help'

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
        yesNo(
          'Is the sunflower yellow?', false,
          declarative('“Is the sunflower yellow?” asks someone to check its color. The speaker is waiting for a yes or a no.'),
        ),
        yesNo(
          'The sunflower is yellow.', true,
          declarative('This is a telling sentence. “Is yellow” tells you the sunflower’s color. A period ends the thought.'),
        ),
        yesNo(
          'Small leaves grow on stems.', true,
          declarative('The words “grow on stems” tell you where small leaves grow. The reader learns a fact.'),
        ),
        yesNo(
          'Buds form on stems!', false,
          declarative('The words tell a fact about buds, but the ! makes it sound excited. This exercise asks for a telling sentence that ends with a period.'),
        ),
        yesNo(
          'Do the seeds need water?', false,
          declarative('“Do the seeds need water?” asks someone to decide yes or no. The question mark matches that job.'),
        ),
        yesNo(
          'Roots take water into the plant.', true,
          declarative('You learn what roots do. A period follows the fact about water.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 18',
      title: 'Rewrite each as a declarative sentence.',
      items: [
        write(
          'The flower is tall!', 'The flower is tall.',
          declarative('The words already tell the flower’s height. A period gives the sentence a calm, telling ending.'),
        ),
        write(
          'The leaves are green?', 'The leaves are green.',
          declarative('Here the writer wants to tell the color of the leaves. Keep the words and use a period to show that thought is complete.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 18',
      title: 'Put the words in order to tell something.',
      items: [
        order(
          undefined, ['Stems', 'grow', 'tall.'],
          declarative('“Stems” names what the sentence is about. “Grow tall” tells what the stems do.'),
        ),
        order(
          undefined, ['Plants', 'need', 'sunlight.'],
          declarative('“Plants” names the living things. “Need sunlight” tells what they need.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 19',
      title: 'Is this a declarative sentence?',
      columns: 2,
      items: [
        yesNo(
          'The roots grow underground.', true,
          declarative('“Underground” tells you where the roots grow. The speaker is giving you information.'),
        ),
        yesNo(
          'Does the plant need water?', false,
          declarative('“Does” begins a question about the plant. You could answer “Yes, it does.”'),
        ),
        yesNo(
          'Sunflowers bloom in summer.', true,
          declarative('The words “in summer” tell you when sunflowers bloom. A period ends the statement.'),
        ),
        yesNo(
          'The buds open slowly.', true,
          declarative('“Open slowly” tells how the buds open. The reader learns something about them.'),
        ),
        yesNo(
          'Is the seed growing?', false,
          declarative('The speaker wants to find out about the seed. You can answer the question with yes or no.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 19',
      title: 'Write each sentence with a capital letter and a period.',
      items: [
        write(
          'The leaves are green', 'The leaves are green.',
          declarative('The words tell the color of the leaves. The first letter is already a capital. Add a period after “green.”'),
        ),
        write(
          'the seed grows in soil.', 'The seed grows in soil.',
          declarative('This tells where a seed grows. The period is there already. The first word needs a capital T.'),
        ),
        write(
          'plants need sunlight', 'Plants need sunlight.',
          declarative('This tells what plants need. Start “Plants” with a capital P and finish the thought with a period.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 19',
      title: 'Write two declarative sentences about your home.',
      items: [
        write(
          'Tell two things about your home.', undefined,
          {
            lines: 3,
            ...declarative('Name something in your home and tell what it is like. Do that twice. Each thought needs its own capital letter and period.'),
          },
        ),
      ],
    },
    {
      source: 'myGrammar p. 20',
      title: 'Is this written as a declarative sentence?',
      columns: 2,
      items: [
        yesNo(
          'The bear eats lots of food before it sleeps through winter.', true,
          declarative('You learn what the bear does before its long sleep. This whole thought ends with a period.'),
        ),
        yesNo(
          'Why does the fox’s coat change color in winter?', false,
          declarative('“Why” asks someone to give a reason for the color change. The question mark shows the speaker wants an answer.'),
        ),
        yesNo(
          'the leaves change color and fall to the ground!', false,
          declarative('The words tell what leaves do. To write this as the workbook’s telling sentence, start “The” with a capital and finish with a period.'),
        ),
        yesNo(
          'Where do animals find food when snow covers the ground?', false,
          declarative('“Where” asks you to name a place. The speaker wants to find out where the food is.'),
        ),
        yesNo(
          'We wear warm coats and gloves to stay warm in winter.', true,
          declarative('You learn what people wear and why. A period ends this telling sentence.'),
        ),
        yesNo(
          'How do birds find their way to warmer places?', false,
          declarative('“How” asks someone to explain what the birds do. The speaker is looking for an answer.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 20',
      title: 'Rewrite each as a declarative sentence.',
      items: [
        write(
          'i wake up at six o’clock?', 'I wake up at six o’clock.',
          declarative('The speaker is telling their wake-up time. Write a capital “I” and end the statement with a period.'),
        ),
        write(
          'sam wears a warm coat in winter!', 'Sam wears a warm coat in winter.',
          declarative('Sam is a name, so it needs a capital S. A period finishes the statement about his coat.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 20',
      title: 'Put the words in order to make a declarative sentence.',
      items: [
        order(
          undefined, ['They', 'play', 'soccer', 'at the park.'],
          declarative('“They” names who plays. “Play soccer” tells what they do, and “at the park” tells where.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 21',
      title: 'Look at the picture and read the conversation.',
      aside: RoseDialogue,
      items: [
        choice(
          'Who uses declarative sentences?', 'Rose', ['The guard'],
          declarative('Rose says, “I want to visit my friend.” That tells the guard why she came. The guard asks her for information.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 21',
      title: 'Tell something about yourself.',
      items: [
        write(
          'Write one declarative sentence. Draw a picture to match.', undefined,
          {
            lines: 2, draw: true,
            ...declarative('Tell one thing about yourself, then draw that same idea. If you write about playing a game, your drawing can show you playing it.'),
          },
        ),
      ],
    },
    {
      title: 'Choose or build a telling sentence.',
      items: [
        choice(
          'Which sentence tells you something?', 'The fox has soft fur.', ['Does the fox have soft fur?', 'Where is the fox?'],
          declarative('“The fox has soft fur.” gives you a detail you can picture. Both questions ask someone to supply information.'),
        ),
        choice(
          'Which sentence tells where the bear sleeps?', 'The bear sleeps in a den.', ['Where does the bear sleep?', 'Does the bear sleep?'],
          declarative('“In a den” names the place. The whole sentence gives the reader that answer.'),
        ),
        order(
          undefined, ['My', 'boots', 'are', 'brown.'],
          declarative('“My boots” names the things you are describing. “Are brown” tells their color.'),
        ),
        write(
          'Fix this telling sentence.   my hat is warm', 'My hat is warm.',
          declarative('The speaker tells you about a hat. Start “My” with a capital M and put a period after “warm.”'),
        ),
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
        yesNo(
          'Can dolphins swim?', true,
          interrogative('“Can” asks what dolphins are able to do. A listener can answer yes or no.'),
        ),
        yesNo(
          'Dolphins swim fast.', false,
          interrogative('“Swim fast” tells you how dolphins swim. The speaker has given you a fact.'),
        ),
        yesNo(
          'Where does the duck live?', true,
          interrogative('“Where” asks for a place. Someone could answer by telling you the duck’s home.'),
        ),
        yesNo(
          'The duck lives near water.', false,
          interrogative('“Near water” gives you the place where the duck lives. The sentence already tells you that information.'),
        ),
        yesNo(
          'Baby elephants grow bigger.', false,
          interrogative('“Grow bigger” tells what happens to baby elephants. A period ends the statement.'),
        ),
        yesNo(
          'How big do baby elephants grow?', true,
          interrogative('“How big” asks about size. You need someone to tell you how big the animals get.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 22',
      title: 'Rewrite each as an interrogative sentence.',
      items: [
        write(
          'Where does the penguin sleep', 'Where does the penguin sleep?',
          interrogative('“Where” asks for a place to sleep. The word already has its capital W. Add a question mark at the end.'),
        ),
        write(
          'Will the eagle fly away', 'Will the eagle fly away?',
          interrogative('Starting with “Will” asks about something that might happen. A question mark belongs after “away.”'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 22',
      title: 'Decide whether each sentence asks or tells. Choose its ending.',
      items: [{
        kind: 'multi',
        options: ['Asks (?)', 'Tells (.)'],
        ...sentenceKinds(
          '“Can the duck swim” and “Do elephants live in herds” ask for yes or no. “Where is the nest” asks for a place. All three need a question mark.\n\nThe other rows tell how the duck swims, how the chicks feel, and what dolphins need. A period finishes each fact.',
        ),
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
        choice(
          'Can the baby dolphin swim?', 'Can … ?', ['dolphin … ?', 'Can … .'],
          interrogative('“Can” asks whether the baby dolphin is able to swim. The question mark at the end is another clue.'),
        ),
        yesNo(
          '“The elephant is very big.” Is this a question?', false,
          interrogative('Look at the words inside the quotation marks. “Very big” tells the elephant’s size, and a period ends that thought.'),
        ),
        choice(
          'Where does the eagle live?', 'Where … ?', ['eagle … ?', 'Where … .'],
          interrogative('“Where” asks for the eagle’s home. The word “eagle” names the animal. The question ends with a question mark.'),
        ),
        choice(
          'Do penguins live in cold places?', 'Do … ?', ['cold … ?', 'Do … .'],
          interrogative('“Do” begins a yes-or-no question about penguins. The question mark goes at the end.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 23',
      title: 'Choose the end mark.',
      items: [{
        kind: 'multi',
        options: ['.', '?'],
        ...sentenceKinds(
          '“Can a calf swim” and “Do dolphins need air” ask for yes or no. “Where is the eagle’s nest” asks for a place. Use a question mark for each.\n\nThe last three rows tell what the duck, elephants, and chicks do. Each thought ends with a period.',
        ),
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
        order(
          undefined, ['Can', 'dolphins', 'swim?'],
          interrogative('“Can” goes before “dolphins” when you ask about their ability. “Swim” names the action you are asking about.'),
        ),
        order(
          undefined, ['Where', 'is', 'the', 'nest?'],
          interrogative('Put “Where” first to ask for a place. “The nest” names the thing you want to find.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 23',
      title: 'Ask your teacher something.',
      items: [
        write(
          'Write a question for your teacher.', undefined,
          {
            lines: 2,
            ...interrogative('Choose something you want your teacher to tell you. Read your words aloud. Could your teacher give an answer?'),
          },
        ),
      ],
    },
    {
      source: 'myGrammar p. 24',
      title: 'Look at the picture and read the conversation.',
      aside: ClassroomDialogue,
      items: [
        choice(
          'Who uses interrogative sentences?', 'Ms. Lin', ['Miffy'],
          interrogative('Ms. Lin asks, “How does a caterpillar change?” She is waiting for an answer. Miffy tells her what happens.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 24',
      title: 'Is this an interrogative sentence?',
      columns: 2,
      items: [
        yesNo(
          'Does a chick hatch from an egg?', true,
          interrogative('“Does” asks if the idea about the chick is true. A listener could answer yes or no.'),
        ),
        yesNo(
          'Snow falls in winter.', false,
          interrogative('“In winter” tells you when snow falls. The words give you information and end with a period.'),
        ),
        yesNo(
          'The flowers are beautiful.', false,
          interrogative('“Beautiful” tells what someone thinks of the flowers. A person can give an opinion in a telling sentence.'),
        ),
        yesNo(
          'Can a baby turtle swim?', true,
          interrogative('“Can” asks about the turtle’s ability. The speaker wants someone to answer.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 24',
      title: 'Fix the question. Then use the picture to answer it.',
      aside: OceanScene,
      items: [
        write(
          'what can you see in the ocean', 'What can you see in the ocean?',
          interrogative('“What” asks you to name things you see. Start it with a capital W and put a question mark after “ocean.”'),
        ),
        write(
          'Write your answer in a complete sentence.', 'One answer is “I can see fish in the ocean.”',
          {
            lines: 2,
            ...declarative('Look at the ocean picture. “Some fish” only names things. “I see some fish.” tells a whole thought and answers the question.'),
          },
        ),
      ],
    },
    {
      source: 'myGrammar p. 25',
      title: 'Is this an interrogative sentence?',
      columns: 2,
      items: [
        yesNo(
          'The ant is very small.', false,
          interrogative('“Very small” tells you the size of the ant. A period shows the thought is finished.'),
        ),
        yesNo(
          'Where do you live?', true,
          interrogative('“Where” asks you to name a place. Someone might answer with the name of their town.'),
        ),
        yesNo(
          'Bears sleep in a den.', false,
          interrogative('“In a den” tells you where bears sleep. The reader has been given the place.'),
        ),
        yesNo(
          'Do you see Mr. Lin at lunch?', true,
          interrogative('“Do you” invites a yes or a no. The speaker is asking about seeing Mr. Lin.'),
        ),
        yesNo(
          'My friends are nice to me.', false,
          interrogative('The speaker tells you how their friends treat them. A period ends the thought.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 25',
      title: 'Put the words in order to ask a question.',
      items: [
        order(
          undefined, ['Can', 'lions', 'roar?'],
          interrogative('Start with “Can” to ask about an ability. “Lions” tells who, and “roar” tells what action you mean.'),
        ),
        order(
          undefined, ['Is', 'it', 'cold', 'in', 'winter?'],
          interrogative('“Is it cold” asks about the weather. “In winter” names the time you are asking about.'),
        ),
      ],
    },
    {
      source: 'myGrammar p. 25',
      title: 'Write a question for your mom or dad. Draw or write an answer.',
      items: [
        write(
          'Write your question. Use the space below for the answer.', undefined,
          {
            lines: 3, draw: true,
            ...interrogative('Write something your parent can answer. Check that the answer tells what your question asked.'),
          },
        ),
      ],
    },
    {
      title: 'Ask about something you want to know.',
      items: [
        choice(
          'You want to know where a fox lives. What do you ask?', 'Where does the fox live?', ['When does the fox eat?', 'The fox lives here.'],
          interrogative('“Where” asks for a place. “When” would ask for a time. Here you want to find out the place where the fox lives.'),
        ),
        choice(
          'Which mark finishes the question?   Can you see my coat___', '?', ['.', '!'],
          interrogative('“Can you see my coat” asks for a yes or a no. End it with a question mark.'),
        ),
        order(
          undefined, ['Does', 'the', 'bear', 'sleep?'],
          interrogative('“Does” goes before “the bear” to ask about the bear. Use “sleep” after that to name the action.'),
        ),
        write(
          'Fix this question.   where is my hat', 'Where is my hat?',
          interrogative('“Where” asks for the place you might find the hat. Give it a capital W and put a question mark after “hat.”'),
        ),
      ],
    },
  ],
})
