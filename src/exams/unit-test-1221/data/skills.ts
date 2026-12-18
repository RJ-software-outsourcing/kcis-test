import { defineSection } from '../../../components/quiz/types'
import { choice, matches, write } from '../../grade-1-midterm-1/helpers'
import { Play, SnowScene } from '../ReadingCards'
import { art } from '../pictures'
import { dialogue, drama, evidence, infer } from './help'
import { readFirst } from './reading'

export const genre = defineSection({
  id: 'drama',
  title: 'Drama',
  subtitle: 'Meet the actors and read a short play.',
  thumbnail: art.book.src,
  group: 'Reading skills',
  parts: [
    {
      source: 'myView p. 168',
      title: 'Read the short play about Kim and Dad.',
      aside: SnowScene,
      items: [
        choice('Where are Kim and Dad?', 'In the living room', ['At the park', 'In a shop'],
          drama('The heading tells us where the characters are.')),
        choice('Who says “Wear this bigger one”?', 'Dad', ['Kim', 'Mom'],
          dialogue('The last name before these words is Dad. His turn has two sentences.')),
        choice('What is the problem?', 'Kim’s coat is too small.', ['Kim lost a boot.', 'Dad has no coat.'],
          evidence('Kim needs a coat for the snow. Dad says the coat is too small.')),
        write('How is a play different from informational text?',
          'People act out a play. Informational text gives facts about a topic.', {
            lines: 3, ...drama('Kim and Dad have parts to act out. An informational text might tell us how snow forms.'),
          }),
      ],
    },
    {
      source: 'myView pp. 168–169',
      title: 'What makes a story a play?',
      items: [
        choice('Why does someone write a play?', 'For people to act out a story',
          ['To list the steps in a recipe', 'To show the way on a map'],
          drama('Each actor has a part to play for others to watch.')),
        {
          ...matches({
            Characters: 'The people in the play',
            Setting: 'When and where it happens',
            Plot: 'What happens in the story',
            Dialogue: 'Words the characters say',
          })[0],
          ...drama('Ask who, when and where, what happens, and what the people say.'),
        },
      ],
    },
    {
      title: 'Read each little scene. Look for clues.',
      items: [
        choice('At the pond, after lunch.\nMia: I see a duck!\nWhich part gives the setting?',
          'At the pond, after lunch.', ['Mia', 'I see a duck!'],
          drama('“At the pond” gives the place. “After lunch” gives the time.')),
        choice('Leo: I found a shell.\nAna: Can I see it?\nWho are the characters?',
          'Leo and Ana', ['A shell and a fish', 'Ana and a shell'],
          dialogue('The two names before the colons tell who speaks.')),
        choice('May opens a box.\nMay: Look at this ring!\nWhich words are dialogue?',
          'Look at this ring!', ['May opens a box.', 'May'],
          dialogue('The first sentence tells May what to do. Her spoken words come after her name.')),
        choice('Bo drops his hat. A dog brings it back.\nWhich part of a play do these events tell us about?',
          'Plot', ['Setting', 'Dialogue'], drama('Dropping the hat and bringing it back are things that happen.')),
        choice('Lin: My lunch is at home.\nKai: Have half of mine.\nWhat can you tell about Kai?',
          'Kai is kind.', ['Kai is lost.', 'Kai wants to go home.'],
          infer('Kai offers food to someone who has none. Sharing is a kind act.')),
        choice('At the door.\nJay: I hear thunder!\nJay pulls on his boots.\nWhat does Jay think might happen?',
          'It might rain.', ['It might get hot.', 'It might be bedtime.'],
          infer('Thunder often comes with rain. Boots help keep feet dry.')),
      ],
    },
  ],
})

export const elements = defineSection({
  id: 'elements',
  title: 'Find elements of drama',
  subtitle: 'Make a story map and find the words the actors say.',
  thumbnail: art.couch.src,
  group: 'Open-book reading',
  readFirst,
  parts: [
    {
      source: 'LAW p. 34',
      title: 'Fill in the story map. Write about each part of the play.',
      aside: Play,
      items: [
        write('Characters — Who is in the play?', 'Timmy, Calvin and Darius', {
          lines: 2, ...drama('Find the three names in the list on page 175.'),
        }),
        write('Setting — Where does it take place?', 'In the living room', {
          lines: 2, ...drama('The boys talk about a race. Look at the couch to see where they are now.'),
        }),
        write('Plot — What is the problem? How do the boys solve it?',
          'Their shoes are too small. Darius gives Timmy a pair. Calvin gives Darius a pair.', {
            lines: 4, ...evidence('Think about the problem at the start and follow each pair of shoes to its new owner.'),
          }),
        write('Dialogue — Copy a line from the play. Include the speaker’s name.',
          'Example — Timmy: Maybe Calvin can help.', {
            lines: 2, ...dialogue('Choose words after a speaker’s name. Include the name and the colon.'),
          }),
      ],
    },
    {
      source: 'myView p. 191',
      title: 'Find examples in the play. Then tell someone who is in the play and where they are.',
      aside: Play,
      items: [
        choice('Characters — Which list has all the characters?', 'Timmy, Calvin, Darius',
          ['Timmy, Darius, Dad', 'Timmy, Kim, Calvin'], drama('Check each name against the list at the start of the play.')),
        choice('Setting — Which detail belongs in this box?', 'Living room',
          ['The boys share shoes.', 'The big race is coming.'], drama('A setting can be the room where the actors speak.')),
        choice('Dialogue — Which line does a character say?', 'Maybe Calvin can help.',
          ['Calvin enters, smiling.', 'Timmy points to Darius’s shoes.'],
          dialogue('Timmy says this on page 182. Entering and pointing are actions.')),
      ],
    },
    {
      title: 'Get ready to act out the play.',
      aside: Play,
      items: [
        choice('Which words tell an actor what to do?', 'Calvin enters, smiling.',
          ['What should I do?', 'You can have them, Darius.'],
          dialogue('The actor playing Calvin walks in and smiles.')),
        choice('Which line would you say if you played Darius?',
          'You can have my superfast running shoes, Timmy.',
          ['Maybe Calvin can help.', 'You can have them, Darius.'],
          dialogue('Look at the speaker’s name on page 181. The name at the end of the line is the listener.')),
        choice('Which part of the play changes when Calvin offers his shoes?',
          'The boys’ problem', ['The room they are in', 'The title of the play'],
          drama('The offer solves a problem in the plot. The title and place stay the same.')),
        write('Write one more line Timmy might say at the end. Include his name.',
          'Example — Timmy: Thank you for the shoes, Darius!', {
            lines: 3, ...dialogue('Imagine what Timmy would like to tell the boy who helped him.'),
          }),
      ],
    },
  ],
})

export const inferences = defineSection({
  id: 'inferences',
  title: 'Make inferences',
  subtitle: 'What do the pictures and words tell you about the boys?',
  thumbnail: art.socks.src,
  group: 'Open-book reading',
  readFirst,
  parts: [
    {
      source: 'myView p. 198',
      title: 'Finish each thought. Tell someone which words in the play support your idea.',
      aside: Play,
      items: [
        write('Timmy and Darius like to ___ because ___.',
          'Example — Timmy and Darius like to run because they both plan to be in a race.', {
            lines: 3, ...infer('Look at the running shoes and the picture of runners. What do both boys say about a race?'),
          }),
        write('Calvin is ___ because ___.', 'Example — Calvin is helpful because he shares his shoes with Darius.', {
          lines: 3, ...infer('Think about what Calvin does with his shoes and how it helps Darius.'),
        }),
      ],
    },
    {
      source: 'LAW p. 35',
      title: 'Look back at the play. Write your ideas in complete sentences.',
      aside: Play,
      items: [
        write('Why do you think Timmy and Darius care so much about their shoes?',
          'They want shoes that fit so they can run in the big race.', {
            lines: 3, ...infer('Think about how it feels to run in shoes that squeeze your feet.'),
          }),
        write('What can you tell about Calvin’s personality from what he does in the story?',
          'Example — Calvin is kind. He gives Darius his shoes.', {
            lines: 3, ...evidence('On page 183 Calvin says, “You can have them, Darius.” What kind of person shares with others?'),
          }),
        write('What do you think will happen next in the story?',
          'Example — Timmy and Darius will put on their shoes and go to the race.', {
            lines: 3, ...infer('Start with the boys’ last line. Think of a next step that fits their plan.'),
          }),
      ],
    },
    {
      title: 'Use a clue from the play and something you know.',
      aside: Play,
      items: [
        choice('The boys’ shoes used to fit. Why might the shoes be too small now?',
          'The boys’ feet have grown.', ['The race is shorter.', 'The boys run faster now.'],
          infer('Feet can get bigger as children grow. Shoes stay the same size.')),
        choice('Which clue suggests that Darius has bigger feet than Timmy?',
          'Timmy can wear the shoes that are too small for Darius.',
          ['Darius has glasses.', 'Timmy sits on the couch.'],
          infer('A smaller foot can fit into a shoe that a bigger foot has outgrown.')),
        choice('What can you tell about Darius from his answer to Timmy on page 181?',
          'He is willing to share.', ['He wants Timmy to stay home.', 'He wants to hide his shoes.'],
          infer('Darius says Timmy can have his shoes. He is thinking about what Timmy needs.')),
        choice('What might Darius say to Calvin after the play ends?', 'Thank you for helping me!',
          ['Why did you hide my shoes?', 'Please give my shoes back!'],
          infer('Calvin has just helped Darius get ready for the race. Think about how Darius might feel.')),
        choice('Can we tell who wins the big race?', 'No, the play ends before the race.',
          ['Yes, Timmy wins.', 'Yes, Calvin wins.'],
          evidence('The boys have shoes for the race. The play never shows the race itself.')),
      ],
    },
  ],
})
