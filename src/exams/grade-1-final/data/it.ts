import { defineSection, type ItemInput, type PartInput } from '../../../components/quiz/types'
import { choice, matches, order, write } from '../../grade-1-midterm-1/helpers'
import { reading } from '../ReadingCards'
import { phonics } from './phonics'
import { vocabulary } from './vocabulary'

function law(page: number, title: string, items: ItemInput[]): PartInput {
  return { source: 'IT LAW p. ' + page, title, items }
}

function sentence(prompt: string, example: string) {
  return write(prompt, 'Example: ' + example, { lines: 3 })
}

const skills = defineSection({
  id: 'reading-skills', group: 'Reading skills', title: 'Read for facts', emoji: '🔍',
  subtitle: 'Main idea, details, sequence and why the author wrote.',
  parts: [
    {
      source: 'myView pp. 16–17', title: 'Read the short text. Pick the best answer.',
      items: [
        choice('A butterfly begins as an egg. It becomes a caterpillar. It forms a chrysalis. At last, a butterfly comes out. What is the main idea?',
          'A butterfly grows in stages.', ['A butterfly begins as an egg.', 'A caterpillar forms a chrysalis.'], {
            help: {
              term: 'Main idea',
              definition: 'What the whole text is mostly about.',
              example: 'A text about feeding, washing and walking a puppy is about caring for a puppy.',
              reason: 'The egg and the chrysalis are each just one step. Growing in stages covers all the steps.',
            },
          }),
        choice('The title is “How Frogs Grow.” What will you learn about?', 'How a frog changes', ['Where frogs sleep', 'What frogs eat']),
        choice('The main idea is “Birds use many things to build nests.” Which detail fits?', 'Some birds use grass and twigs.', ['Some birds sing.', 'Many birds can fly.']),
      ],
    },
    {
      source: 'myView pp. 54–55', title: 'How does the author put facts together?',
      items: [
        choice('First, put soap on your hands. Next, scrub them. Last, rinse them. How are these steps told?', 'In time order', ['By color', 'By size']),
        choice('A leaf is flat and green. It has thin lines. What is the author doing?', 'Telling what a leaf is like', ['Telling the steps to plant a seed', 'Asking us to buy a plant']),
        order('Put the steps in order.', ['Dig a hole.', 'Put a seed in the hole.', 'Cover the seed with soil.'], { vertical: true }),
      ],
    },
    {
      source: 'myView pp. 94–95, 115', title: 'Match each purpose with its meaning.',
      items: matches({ Inform: 'Teach facts', Persuade: 'Get you to do or believe something', Entertain: 'Give you a story to enjoy' }),
    },
    {
      title: 'Why did the author write this?',
      items: [
        choice('An egg has a shell. The shell helps keep the chick safe.', 'To inform', ['To persuade', 'To entertain']),
        choice('Come to our class play! Bring a friend and see the show!', 'To persuade', ['To inform', 'To entertain']),
        choice('A frog put on a crown. “I am the king of socks!” he sang.', 'To entertain', ['To inform', 'To persuade']),
        choice('A dolphin rode a bike to school. “Oh no!” she said. “I forgot my swimsuit!”', 'To entertain', ['To inform', 'To persuade']),
        choice('Please help keep the sea clean for dolphins. Pick up your trash at the beach!', 'To persuade', ['To inform', 'To entertain']),
        choice('Dolphins live in water. They swim to the top to breathe air.', 'To inform', ['To persuade', 'To entertain']),
      ],
    },
    {
      title: 'Pick the main idea, a detail or the next step.',
      items: [
        choice('Pups need food. They need water. They need a safe place to sleep. What is this mostly about?',
          'What pups need', ['Where pups play', 'How pups run']),
        choice('Which fact supports “A duck can move in different ways”?', 'It can swim and fly.', ['It has a beak.', 'Its nest has eggs.']),
        choice('First I put on my socks. Next I put on my shoes. Last I tie the laces. What happens right before I tie the laces?',
          'I put on my shoes.', ['I take off my socks.', 'I put on my socks.']),
      ],
    },
    {
      title: 'Read the short text. Choose the best answer.',
      items: [
        choice('A mother bird sits on her eggs. Later she feeds her chicks. She keeps them warm under her wings.\nWhat is the main idea?',
          'A mother bird cares for her young.', ['Birds have wings.', 'Chicks eat food.'], {
            help: {
              term: 'Main idea', definition: 'What the whole text is mostly about.',
              example: 'A page about hats, coats and boots might be about winter clothes.',
              reason: 'Sitting on the eggs, feeding the chicks and keeping them warm are all ways the mother helps.',
            },
          }),
        choice('A tadpole can swim. Its tail moves from side to side. Its gills help it breathe.\nWhich detail tells how it moves through the water?',
          'It moves its tail.', ['It has gills.', 'It breathes underwater.']),
        choice('A seed sprouts. A stem grows taller. A bud forms. The bud opens.\nWhat happens just before the bud forms?',
          'The stem grows taller.', ['The bud opens.', 'The seed sprouts.'], {
            help: {
              term: 'Sequence', definition: 'The order in which things happen.',
              example: 'I put on my shoes. I tie them. I go out.',
              reason: 'Look one step back from the bud. The stem grows taller right before that.',
            },
          }),
        choice('Baby dolphins swim up for air. Baby eagles hatch from eggs. Both grow bigger.\nWhy did the author write this?',
          'To teach facts about baby animals', ['To ask us to visit a zoo', 'To tell a funny story about pets']),
        choice('Look at the title “From Egg to Frog.” Which detail belongs in this book?',
          'A tadpole grows back legs.', ['A duckling grows feathers.', 'A turtle breaks out of its egg.']),
        choice('Little Duck wore two red boots on his feet and a third one on his head. “My hat keeps my beak dry!” he said.\nWhy did the author write this?',
          'To make you laugh', ['To teach how ducks grow', 'To ask you to buy boots']),
      ],
    },
  ],
})

const frog = reading({
  id: 'frog', group: 'Reading', title: 'The Life of a Frog', emoji: '🐸',
  subtitle: 'Find the main idea and facts that support it.',
  readFirst: 'The Life of a Frog, myView pp. 22–33',
  parts: [
    law(30, 'Read about the start of a frog’s life. Choose the best answer.', [
      choice('How does a frog start its life?', 'As an egg', ['As a fish', 'As a chick']),
      choice('In the book, how long does it take the egg to hatch?', 'A few days', ['A few minutes', 'A year']),
      choice('Why does a young tadpole need its tail?', 'To help it swim', ['To help it eat', 'To help it sleep']),
    ]),
    law(30, 'Write a complete sentence for each answer.', [
      sentence('Why does a tadpole need gills?', 'Gills help it breathe underwater.'),
      sentence('What does the young frog need before it can move onto land?', 'It needs legs and lungs.'),
    ]),
    law(31, 'Write the main idea. Then give three different details that support it.', [
      sentence('What is the whole book about?', 'A frog changes as it grows.'),
      sentence('Give one fact about the beginning of its life.', 'A mother frog lays eggs in a pond.'),
      sentence('Give a fact about the tadpole.', 'It uses a tail to swim.'),
      sentence('Give a fact about the frog as it gets ready for land.', 'Its legs get longer.'),
    ]),
    law(34, 'Read about the changes. Pick the best answer.', [
      choice('What helps the frog breathe air on land?', 'Lungs', ['A tail', 'Gills']),
      choice('What grows after the back legs?', 'The front legs', ['A longer tail', 'New gills']),
      choice('What happens to the tadpole’s tail?', 'It gets shorter.', ['It turns into a leg.', 'It gets longer.']),
    ]),
    law(34, 'Answer in complete sentences.', [
      sentence('When the young frog has long legs and a short tail, where can it go?', 'It can go onto land.'),
      sentence('When does the frog go back to the pond? Why?', 'It goes back in spring to lay eggs.'),
    ]),
    law(35, 'Write three important details. Use one sentence for each stage.', [
      sentence('What comes out of an egg?', 'A tadpole hatches from the egg.'),
      sentence('How do the legs change?', 'The back legs grow before the front legs.'),
      sentence('How does the way it breathes change?', 'It uses gills at first and later uses lungs.'),
    ]),
    {
      source: 'IT quiz', title: 'Does this tell the main idea of the whole book? Choose Yes for a main idea and No for just one detail.',
      items: [{
        kind: 'multi', options: ['Yes', 'No'], rows: [
          { prompt: 'A frog changes many times as it grows.', answer: 'Yes' },
          { prompt: 'A tadpole has a tail.', answer: 'No' },
          { prompt: 'An egg becomes a tadpole and then a frog.', answer: 'Yes' },
        ],
      }],
    },
    {
      source: 'myView pp. 35, 39, 46', title: 'Think about the author’s choices.',
      items: [
        choice('How do you know this is informational text?', 'It teaches facts about real frogs.', ['Actors speak the lines.', 'Every line rhymes.']),
        choice('On page 27, a line goes from the word “tail” to the tadpole in the photo. How does the label help you?',
          'It shows where the tail is.', ['It tells how old the tadpole is.', 'It tells how long the tail is.']),
        sentence('How is a young tadpole different from a grown frog?', 'A young tadpole has a tail but a grown frog does not.'),
      ],
    },
    {
      title: 'Use clues from the book.',
      items: [
        order('Put the stages in order.', ['A mother lays eggs.', 'A tadpole hatches.', 'Back legs grow.', 'Front legs grow.', 'The frog moves onto land.'], { vertical: true }),
        choice('Which change helps the frog hop?', 'Its legs grow longer.', ['Its gills go away.', 'Its tail gets shorter.']),
        choice('Why does the book end with the frog laying eggs?', 'The life cycle starts again.', ['The tadpole needs food.', 'The pond dries up.']),
      ],
    },
  ],
}, [
  ['22–27', 'A mother frog lays eggs in a pond. In a few days a tadpole comes out of an egg. It wiggles its tail to swim.'],
  ['28–33', 'At first, the tadpole breathes in water with gills. It grows back legs and then front legs. It loses its gills and uses lungs to breathe air. Its legs get longer and its tail gets shorter. Now it can go on land. In spring the frog goes back to the pond to lay eggs.'],
])

const sunflower = reading({
  id: 'sunflower', group: 'Reading', title: 'The Life Cycle of a Sunflower', emoji: '🌻',
  subtitle: 'Follow the stages and use clues to work out what happens next.',
  readFirst: 'The Life Cycle of a Sunflower, myView pp. 60–71',
  parts: [
    law(38, 'Choose the best answer about the plant.', [
      choice('What four things do the seeds need in this book?', 'Sunlight, soil, water and warmth', ['Ice, soil, water and wind', 'Sunlight, rocks, snow and soil']),
      choice('What peeks out above the soil on page 64?', 'Stems', ['Flowers', 'Buds'], {
        help: {
          term: 'Look back', definition: 'Find the words in the book that answer the question.',
          example: 'A stem holds up a plant.',
          reason: 'On page 64 the stems peek out of the soil. Small leaves grow on the stems.',
        },
      }),
      choice('Where do new seeds form?', 'Inside the flowers', ['Under the roots', 'On the leaves']),
    ]),
    law(38, 'Answer in complete sentences.', [
      sentence('What grows on the stems when they first come up?', 'Small leaves grow on the stems.'),
      sentence('What happens to the buds after they form?', 'The buds open.'),
    ]),
    law(39, 'Put the stages in time order.', [
      order('How does a sunflower grow?', ['Plant the seeds.', 'The seeds sprout.', 'Stems peek out above the soil.', 'Buds start to open.', 'Sunflowers are in full bloom.'], { vertical: true }),
    ]),
    law(42, 'Choose the best answer about the flowers.', [
      choice('What do the buds open into?', 'Flowers', ['Roots', 'Leaves']),
      choice('In the book, which way do the sunflowers turn?', 'Toward the sun', ['Toward the soil', 'Away from the light']),
      choice('What happens the next year in the book?', 'New sunflowers grow.', ['The seeds all turn into leaves.', 'The old flowers stay open.']),
    ]),
    law(42, 'Answer in complete sentences.', [
      sentence('When do the seeds scatter? Where do they land?', 'In fall the seeds scatter over the ground.'),
      sentence('Why do you think the plant is called a sunflower? Give a clue from the book.', 'Its flower turns to face the sun.'),
    ]),
    law(43, 'Use the text and what you know to make a good guess.', [
      sentence('Seeds fall on soil in the fall. What might happen when it gets warm and wet in spring?', 'Some seeds may sprout and grow into new sunflowers.'),
      sentence('What did you read about the things seeds need?', 'Seeds need water, soil, sunlight and warmth.'),
      sentence('What do you already know about a seed on a dry sidewalk?', 'It has no soil or water there.'),
      sentence('A seed lands on a dry sidewalk and stays there. What do you think will happen? Why?', 'It may not sprout because it has no water.'),
    ]),
    {
      source: 'myView pp. 73, 79, 86', title: 'Think about the book.',
      items: [
        choice('What does the title tell you the book will explain?', 'How a sunflower grows and makes seeds', ['How to buy flowers', 'How to make a garden path']),
        choice('Where can you look up what scatter means?', 'The glossary', ['The cover picture', 'The author’s name']),
        choice('How does the author organize the stages?', 'In time order', ['From tallest to shortest', 'In ABC order']),
        sentence('What might happen to seeds that get no water? Why?', 'They may not sprout because seeds need water.'),
      ],
    },
    {
      title: 'Look for a step or a clue.',
      items: [
        choice('A plant has buds but no open flowers. Which step comes next?', 'The buds open.', ['The seeds sprout.', 'The stems first peek out.']),
        choice('The seeds scatter. What does that mean?', 'They spread to many places.', ['They stay in one pile.', 'They open into flowers.']),
        choice('Why is it called a life cycle?', 'It starts with seeds and makes new seeds.', ['It has roots and leaves.', 'It needs water and warmth.']),
      ],
    },
  ],
}, [
  ['62–63', 'A sunflower starts as a seed. The book says the seeds need soil, water, sunlight and warmth. Then they sprout.'],
  ['64–65', 'Stems come up through the soil. Little leaves grow on them. The plants grow more leaves and branches. Buds form on the branches and begin to open.'],
  ['66–71', 'The flowers bloom and face the sun. New seeds grow inside the flowers. In fall the plants bend and the seeds scatter over the ground. New plants grow the next year. A glossary at the end tells what the words mean.'],
])

const animals = reading({
  id: 'animals', group: 'Reading', title: 'Baby Animals Grow', emoji: '🐘',
  subtitle: 'Look for details about three animals and the author’s purpose.',
  readFirst: 'Baby Animals Grow, myView pp. 100–107',
  parts: [
    law(46, 'Choose the best answer about the dolphin.', [
      choice('Where is the baby dolphin born?', 'In water', ['On sand', 'In a nest']),
      choice('What is a baby dolphin called?', 'A calf', ['A chick', 'A cub']),
      choice('Why does the baby dolphin swim to the top of the water?', 'To take a breath', ['To grow teeth', 'To find a nest']),
    ]),
    law(46, 'Answer in complete sentences.', [
      sentence('What is on the baby dolphin’s jaw? What happens to it?', 'It has short hairs that fall off as it grows.'),
      sentence('What does the book say about the baby elephant’s teeth?', 'It is born with teeth. It loses them and grows new ones.'),
    ]),
    law(47, 'Why did the author write each line? Choose the purpose.', [
      'A baby dolphin is called a calf. It has hairs on its jaw.',
      'A baby dolphin swims to the top of the water to breathe.',
      'The baby elephant is born at night in a herd.',
      'A baby elephant loses its baby teeth and grows new teeth.',
    ].map(line => choice(line, 'To inform', ['To persuade', 'To entertain']))),
    law(47, 'Answer in a complete sentence.', [
      sentence('Why did the author write Baby Animals Grow?', 'The author wrote it to teach us how baby animals grow.'),
    ]),
    law(50, 'Choose the answer that matches the book.', [
      choice('When is the baby elephant in the book born?', 'At night', ['At noon', 'In the morning']),
      choice('Where is the eagles’ nest?', 'High in a tree', ['Under the water', 'In a hole in the ground']),
      choice('What will the chicks do when they grow big enough?', 'Fly away', ['Grow gills', 'Go back into their eggs']),
    ]),
    law(50, 'Answer in complete sentences.', [
      sentence('Why do you think the hungry chicks need their parents?', 'Their parents bring them food.'),
      sentence('How does a grown-up take care of you?', 'My dad cooks food for me.'),
    ]),
    law(51, 'Ask two questions about the book. Write an answer to each one.', [
      sentence('Write a question and answer about a dolphin or elephant.', 'What does a calf need to breathe? It needs air.'),
      sentence('Write a question and answer about the eagles.', 'How many eggs are in the nest? There are two.'),
    ]),
    {
      source: 'myView pp. 108–109, 115, 122', title: 'Use facts and pictures from the text.',
      items: [
        choice('What is the author’s main purpose?', 'To teach how baby animals grow', ['To make us laugh at a joke', 'To get us to buy a pet']),
        choice('Look at the elephants. What does the picture tell you about a herd?',
          'A herd is a group of animals.', ['A herd is one baby animal.', 'A herd is a place to sleep.'],
          { picture: '🐘🐘🐘' }),
        sentence('Give one example of how a baby animal changes.', 'An eagle chick grows big enough to fly.'),
        sentence('What else would you like to ask the author about baby animals?', 'How long does a chick stay in the nest?'),
      ],
    },
    {
      title: 'Think about all three animals.',
      items: [
        choice('Which detail is about the elephant in the text?', 'It grows new teeth.', ['It loses hairs on its jaw.', 'It hatches from an egg.']),
        choice('What do all three babies do?', 'They grow bigger.', ['They hatch.', 'They grow wings.']),
        choice('Which fact shows that both eagle parents help?', 'They take turns warming the eggs.', ['The nest is high up.', 'The chicks hatch hungry.']),
        order('Put the events in order.', ['The parents warm the eggs.', 'The chicks hatch.', 'The chicks grow bigger.', 'The young eagles fly away.'], { vertical: true }),
      ],
    },
  ],
}, [
  ['102–103', 'A baby dolphin is a calf. It is born in water. It swims up to take a breath of air. The little hairs on its jaw fall off as it grows.'],
  ['104–105', 'The baby elephant in the book is born at night in a herd. It already has teeth. Later it loses its baby teeth and grows new ones.'],
  ['106–107', 'Two eagles have a nest high in a tree. They take turns keeping two eggs warm. The chicks are hungry when they hatch. As they grow, they get big enough to fly away.'],
])

export const itSections = [...phonics, ...vocabulary, skills, frog, sunflower, animals]
