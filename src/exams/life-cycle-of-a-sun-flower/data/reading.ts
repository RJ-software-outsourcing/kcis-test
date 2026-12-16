import { defineSection } from '../../../components/quiz/types'
import { choice, order, select, write } from '../../grade-1-midterm-1/helpers'
import { genres, textEvidence } from '../../unit-test-1130/data/help'
import { Growing, LookBack, MissingStages, Seeds, StartingOver, Sunflowers } from '../ReadingCards'
import { art } from '../pictures'
import { glossary, inference, mainIdea, sequence } from './help'

const readFirst = 'The Life Cycle of a Sunflower, myView pp. 61–71'
const group = 'Sunflower reading'

export const reading = defineSection({
  id: 'read',
  title: 'Read and find clues',
  subtitle: 'Read four short parts. Use words from the text to answer.',
  thumbnail: art.sprout.src,
  group,
  readFirst,
  parts: [
    {
      source: 'myView pp. 60–63',
      title: 'Read “Sunflower Seeds” by Linda Tagliaferro. Find the clues.',
      aside: Seeds,
      items: [
        choice('What does a sunflower grow from?', 'a seed', ['a leaf', 'a branch']),
        select('Tap the four things sunflower seeds need.', 'Sunflower seeds need sunlight, soil, water, and warmth.',
          ['sunlight', 'soil', 'water', 'warmth']),
        select('Tap the whole sentence that tells what happens after the seeds get what they need.',
          'Sunflower seeds need sunlight, soil, water, and warmth. Then they sprout.',
          ['then', 'they', 'sprout'],
          sequence('“Then” tells what comes next. Tap all three words in that sentence.')),
      ],
    },
    {
      source: 'myView pp. 64–65',
      title: 'Read “Growing.” Look for changes after the seeds sprout.',
      aside: Growing,
      items: [
        choice('What peeks out on top of the soil?', 'stems', ['flowers', 'buds']),
        choice('Where do flower buds form?', 'on the branches', ['on the roots', 'in the soil']),
        order('Put the details in the order you read them.', [
          'Small leaves grow on the stems.',
          'Stems fill with more leaves and branches.',
          'Flower buds form on the branches.',
          'Then the buds open.',
        ], { vertical: true }),
      ],
    },
    {
      source: 'myView pp. 66–67',
      title: 'Read “Sunflowers!” Find out what happens to the seeds.',
      aside: Sunflowers,
      items: [
        choice('What do sunflowers move to face?', 'the sun', ['the wind', 'the soil']),
        choice('Where do the new seeds form?', 'inside the flowers', ['under the leaves', 'inside the roots']),
        select('Tap the two words that tell what the seeds do in fall.',
          'In fall, sunflowers bend and their seeds scatter.', ['seeds', 'scatter'],
          textEvidence('The flowers bend. The words “seeds scatter” tell how the seeds spread out.')),
      ],
    },
    {
      source: 'myView pp. 68–69',
      title: 'Read “Starting Over.” Use a word near “cycle” to help you.',
      aside: StartingOver,
      items: [
        select('Tap the word that tells you the cycle keeps going.',
          'Next year, new sunflowers grow. The life cycle continues.', ['continues'],
          textEvidence('“Continues” means “keeps going.” The new sunflowers can make more seeds.')),
        choice('Why does the heading say “Starting Over”?', 'New sunflowers grow the next year.',
          ['Old flowers turn into leaves.', 'The seeds stay inside the flowers.']),
        write('Tell a partner one fact you liked. Write a question you still have.', undefined, { lines: 2 }),
      ],
    },
    {
      source: 'myView p. 73',
      title: 'Check for Understanding. Write your answers. Open a heading to look back.',
      aside: LookBack,
      items: [
        write('How does the title help you know the text is informational text?',
          'The title tells me I will learn facts about how a sunflower grows and changes.', {
            lines: 3,
            ...genres('The title names a real plant and its life cycle. Those words tell us what we will learn about.'),
          }),
        write('Why does the author use a glossary?',
          'It helps me find out what words in the text mean.', {
            lines: 3,
            ...glossary('On page 71, the author explains words like “branch” and “scatter.”'),
          }),
        write('What would happen if sunflower seeds did not get what they need? Use text evidence.',
          'They might not sprout. Page 63 says they need sunlight, soil, water, and warmth to sprout.', {
            lines: 4,
            ...inference('Look at the two sentences on page 63. Use the list of things the seeds need to explain what might go wrong.'),
          }),
      ],
    },
    {
      title: 'Sunflower check · Try all 10 questions. Open a heading if you need a clue.',
      aside: LookBack,
      items: [
        choice('What is this text mostly about?', 'how a sunflower grows and changes',
          ['how to pick a flower', 'how to cook with sunflower seeds'],
          mainIdea('Think about all four headings. Together they tell how seeds grow into flowers that make more seeds.')),
        choice('Which kind of text did Linda Tagliaferro write?', 'informational text',
          ['a fairy tale', 'a poem'], genres('The author gives facts about a real plant and uses headings to help us find them.')),
        choice('A seed has sunlight, water, and soil. Which other thing does the author say it needs?',
          'warmth', ['wind', 'shade'], textEvidence('Page 63 lists four things. “Warmth” is the last one.')),
        choice('Which heading tells where little leaves grow?', 'Growing',
          ['Sunflower Seeds', 'Starting Over']),
        choice('Look at this stage. What will happen to this part next?', 'It will open.',
          ['It will grow roots.', 'It will fall into the soil.'], { images: [art.bud] }),
        choice('Which word means “to fall over a wide area”?', 'scatter', ['bend', 'bloom'],
          glossary('The glossary says “scatter” means to be thrown or to fall over a wide area.')),
        choice('When do the sunflowers bend in the text?', 'in fall', ['in winter', 'in spring']),
        choice('Which fact explains how a flower can start a new life cycle?', 'Seeds form inside it.',
          ['It faces the sun.', 'Its stem holds it up.'],
          inference('A seed can become another plant. A flower that makes seeds can start the cycle again.')),
        choice('Where can you find the meaning of “branch” in this book?', 'in the glossary',
          ['in the title', 'in the author’s name']),
        order('Start with the seed. Put these events in time order.', [
          'The seed sprouts.', 'Small leaves grow.', 'A bud forms.', 'A flower blooms.',
        ], { vertical: true, ...sequence('Look for the new shoot first. Leaves grow before a bud forms and opens.') }),
      ],
    },
  ],
})

export const cycle = defineSection({
  id: 'cycle',
  title: 'The life cycle',
  subtitle: 'Fill in the missing stages and make an inference.',
  thumbnail: art.fall.src,
  group,
  readFirst,
  parts: [
    {
      source: 'myView pp. 70, 79',
      title: 'Follow the arrows. Draw the two missing pictures.',
      aside: MissingStages,
      items: [
        write('A · What comes before the sprout?', 'Draw a sunflower seed.', { lines: 0, draw: true }),
        write('B · What comes after the bud opens?', 'Draw a sunflower in bloom.', { lines: 0, draw: true }),
      ],
    },
    {
      source: 'myView pp. 79–80',
      title: 'Think about how the author puts the facts together.',
      items: [
        choice('Which text structure does the author use to show how a sunflower grows?',
          'chronological order', ['description'],
          sequence('The author follows one stage after another, from seeds to a new year of flowers.')),
        select('Tap the word that tells you which event happens next.',
          'Flower buds form on the branches. Then the buds open.', ['then'],
          sequence('“Then” tells you that the buds open after they form.')),
        order('Start in fall. What happens first, next, and last?', [
          'The sunflowers bend.', 'The seeds scatter.', 'New sunflowers grow the next year.',
        ], { vertical: true }),
      ],
    },
    {
      source: 'myView p. 86',
      title: 'Make an inference. Choose one clue and use it in all three boxes.',
      aside: LookBack,
      items: [
        write('What I Read · Write one fact from the text.', 'For example, the seeds scatter in fall.', { lines: 2 }),
        write('What I Already Know · What do you know about that fact?', 'For example, seeds can land far away when they scatter.', { lines: 3 }),
        write('My Inference · Put the two ideas together. What can you figure out?',
          'For example, a new sunflower might grow far from the old one.', {
            lines: 3,
            ...inference('The last two headings give clues. Think about where a seed might land and what it could become.'),
          }),
      ],
    },
    {
      source: 'myView p. 89',
      title: 'Reflect and share. Give answers in complete sentences.',
      items: [
        write('How do plants grow and change?', 'One example is “A seed sprouts. It grows leaves and flowers. The flowers make new seeds.”', { lines: 4 }),
        write('Name another living thing you have read about. How does it grow and change? How is it different from a sunflower?',
          'One example is “A chick grows into a hen. It hatches from an egg. A sunflower grows from a seed.”', { lines: 4 }),
      ],
    },
    {
      title: 'Use the pictures and facts to think about what happens next.',
      items: [
        choice('What has already happened to this plant?', 'The seed has sprouted.',
          ['The flower has made seeds.', 'The buds have opened.'], { images: [art.seedling] }),
        choice('The soil in a pot is dry. The seeds have had no water. Why might there be no sprouts?',
          'The seeds need water.', ['The seeds need more seeds.', 'The seeds need a flower.'],
          inference('Water is on the list on page 63. The dry soil tells us what is missing.')),
        choice('Which clue best explains why a new sunflower might grow across the path?',
          'The seeds spread out in fall.', ['The leaves get sunlight.', 'The flowers face the sun.'], {
            images: [art.fall],
            ...inference('The seed may grow into a sunflower where it lands if it gets what it needs.'),
          }),
        order('Start with an open flower. What happens next?', [
          'Seeds form in the flower.', 'The flower bends in fall.', 'Seeds scatter.', 'A new plant sprouts.',
        ], { vertical: true }),
      ],
    },
  ],
})
