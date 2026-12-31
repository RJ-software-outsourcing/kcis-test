type Choice = [question: string, correct: string, other: string, distractor: string]
type Response = [question: string, sample: string]

export interface Article {
  title: string
  paragraphs: [image: number, text: string][]
  choices: Choice[]
  facts?: [statement: string, answer: boolean][]
  writing: Response[]
}

export const frogs: Article[] = [
  {
    title: 'A New Life in the Pond',
    paragraphs: [
      [41, 'A mother frog lays many eggs in a pond. The eggs float in a group.'],
      [42, 'A few days later, a tadpole hatches. Its long tail wiggles as it swims.'],
      [43, 'The tadpole grows back legs. Then its front legs grow. Its tail gets shorter.'],
      [44, 'Now it is a frog. It can hop on land. In spring it goes back to the pond.'],
    ],
    choices: [
      ['What is the whole text mostly about?', 'How a frog grows and changes', 'How a frog finds food', 'Where a frog hides in winter'],
      ['What comes out of an egg?', 'A tadpole', 'A frog with four legs', 'A chick'],
      ['Which legs grow first?', 'The back legs', 'The front legs', 'All four at once'],
    ],
    facts: [['The mother lays just one egg.', false], ['The tail gets shorter as the legs grow.', true]],
    writing: [['What helps the tadpole swim?', 'Its tail helps it swim.'], ['When does the frog go back to the pond?', 'It goes back in spring.']],
  },
  {
    title: 'How Does a Frog Breathe?',
    paragraphs: [
      [41, 'A frog begins life in an egg in water. A tiny tadpole comes out.'],
      [42, 'The tadpole lives underwater. It has gills that help it breathe there.'],
      [43, 'As it grows, the young frog loses its gills. It now uses lungs to breathe air.'],
      [62, 'The frog can leave the pond. It can use its lungs on land, too.'],
    ],
    choices: [
      ['Which body parts help the tadpole breathe?', 'Gills', 'Feet', 'Eyes'],
      ['Which idea fits all four parts?', 'How breathing changes as a frog grows', 'How a frog catches bugs', 'What makes a pond clean'],
      ['Which detail shows a change inside the frog?', 'It starts using lungs.', 'It sits near water.', 'It can hop far.'],
    ],
    facts: [['The egg is in water.', true], ['The young frog keeps its gills forever.', false]],
    writing: [['Where does the tadpole live?', 'It lives underwater.'], ['What does the frog use to breathe air on land?', 'It uses its lungs.']],
  },
  {
    title: 'A Tail and Four Legs',
    paragraphs: [
      [42, 'A tadpole swims in the pond. Its tail moves from side to side. It has no legs yet.'],
      [43, 'Two legs grow at the back. Later two more grow at the front. Now the young frog has four legs.'],
      [44, 'Its legs get longer. Its tail gets shorter until it is gone.'],
      [62, 'The frog jumps from the bank into the water. Its strong back legs help it jump.'],
    ],
    choices: [
      ['What moves from side to side?', 'The tail', 'The pond', 'The bank'],
      ['How many legs are there just before the front legs grow?', 'Two', 'Four', 'Six'],
      ['Which detail tells how the frog can jump?', 'It has strong back legs.', 'Its tail is gone.', 'It lives near a pond.'],
    ],
    facts: [['The tadpole starts with four legs.', false], ['The legs get shorter as the frog grows.', false]],
    writing: [['What happens to the tail at the end?', 'The tail is gone.'], ['Where does the frog jump from?', 'It jumps from the bank.']],
  },
  {
    title: 'From Water to Land',
    paragraphs: [
      [41, 'In a quiet pond, a tadpole hatches from an egg. It stays in the water.'],
      [42, 'The tadpole has gills for breathing. It uses its tail to move through the pond.'],
      [43, 'The young frog grows legs and begins to use its lungs. It can breathe air.'],
      [44, 'An adult frog can hop on land and swim in water. It can live in both places.'],
    ],
    choices: [
      ['What is the topic of this text?', 'A frog’s life in water and on land', 'The plants in a pond', 'The best time to swim'],
      ['Which part does the tadpole use to move?', 'Its tail', 'Its gills', 'Its lungs'],
      ['What lets the young frog take in air?', 'Its lungs', 'Its legs', 'Its tail'],
    ],
    facts: [['A tadpole hatches in the pond.', true], ['An adult frog can swim.', true]],
    writing: [['Name both places where the adult frog can live.', 'It can live on land and in water.'], ['How can the adult frog move on land?', 'It can hop.']],
  },
  {
    title: 'Back to the Pond',
    paragraphs: [
      [62, 'In spring, a grown frog returns to the pond. It is time to lay eggs.'],
      [41, 'There are many eggs together in the water. A few days pass.'],
      [42, 'Out comes a tadpole with a wiggly tail. It has gills and swims under the water.'],
      [43, 'The tadpole grows four legs and loses its tail. One day this frog can start the cycle again.'],
    ],
    choices: [
      ['Why does the grown frog return in spring?', 'To lay eggs', 'To grow its first legs', 'To get its tail back'],
      ['What happens a few days after the eggs are laid?', 'A tadpole hatches.', 'A frog lays its first egg.', 'A chick flies away.'],
      ['Why is this called a cycle?', 'The steps can happen again.', 'The pond is round.', 'The tadpole swims fast.'],
    ],
    facts: [['The eggs are laid on dry land.', false], ['The new tadpole has a wiggly tail.', true]],
    writing: [['How many legs does the tadpole grow in all?', 'It grows four legs.'], ['Give one detail about the eggs in the pond.', 'Many eggs are together.']],
  },
]

export const plants: Article[] = [
  {
    title: 'From a Seed to a Flower',
    paragraphs: [
      [45, 'A sunflower seed gets water, warmth and sunlight in the soil. It starts to sprout.'],
      [46, 'A stem peeks out of the soil. Little leaves grow on the stem.'],
      [47, 'Branches grow. Buds form on the branches. Each bud begins to open.'],
      [63, 'A flower blooms. New seeds form inside the flower.'],
    ],
    choices: [
      ['What does the seed do when it has what it needs?', 'It sprouts.', 'It makes petals.', 'It scatters.'],
      ['What peeks out above the soil before the leaves grow?', 'A stem', 'A flower', 'A bud'],
      ['Where do the buds form?', 'On branches', 'On roots', 'Under the soil'],
    ],
    facts: [['The flower opens before the stem appears.', false], ['New seeds grow inside the flower.', true]],
    writing: [['Where is the seed when it starts to sprout?', 'It is in the soil.'], ['What grows on the stem after it peeks out?', 'Little leaves grow on it.']],
  },
  {
    title: 'What Each Part Does',
    paragraphs: [
      [45, 'A sunflower starts as a seed. Its roots grow down into the soil.'],
      [46, 'Roots hold the plant in place and take in water. The stem carries water up from the roots.'],
      [47, 'The stem holds up leaves and buds. The leaves catch sunlight for the plant.'],
      [63, 'The buds open into flowers. The flowers make more seeds. Each part has a job.'],
    ],
    choices: [
      ['Which part takes in water from the soil?', 'The roots', 'The petals', 'The buds'],
      ['Which part carries water up the plant?', 'The stem', 'The seeds', 'The flower'],
      ['What happens just before flowers can make seeds?', 'The buds open.', 'Seeds scatter.', 'Leaves fall off.'],
    ],
    facts: [['The roots grow down.', true], ['The petals hold the plant in place.', false]],
    writing: [['What do leaves catch for the plant?', 'They catch sunlight.'], ['Name one thing the stem holds up.', 'It holds up the leaves.']],
  },
  {
    title: 'The Seeds Travel',
    paragraphs: [
      [64, 'A row of sunflowers blooms in a garden. The flowers face the sun.'],
      [63, 'Inside each big flower, many new seeds form.'],
      [48, 'In fall, the tall plants bend. Seeds scatter. Some land near the old plants and some land far away.'],
      [45, 'Next year, some seeds sprout. A new group of sunflowers begins to grow.'],
    ],
    choices: [
      ['Which way do the flowers face?', 'Toward the sun', 'Toward their roots', 'Toward a fence'],
      ['What happens right before the seeds scatter?', 'The plants bend.', 'New plants sprout.', 'Roots take up water.'],
      ['What does scatter mean here?', 'Spread out', 'Stay in one spot', 'Grow taller'],
    ],
    facts: [['All the seeds land in one place.', false], ['The plants bend in fall.', true]],
    writing: [['What forms inside each big flower?', 'New seeds form inside it.'], ['What do some seeds do next year?', 'Some seeds sprout.']],
  },
  {
    title: 'Our Garden Notes',
    paragraphs: [
      [45, 'First we put a striped seed in soil. We give it water. The sun keeps it warm.'],
      [46, 'A green stem comes up. Next we see two small leaves.'],
      [47, 'Later we see more leaves and branches. Three closed buds grow on the plant.'],
      [64, 'At last the buds open. We see bright flowers facing the sun.'],
    ],
    choices: [
      ['Which job do the children do first?', 'Put a seed in soil', 'Count the buds', 'Pick a flower'],
      ['How many leaves do they see at first?', 'Two', 'Three', 'Six'],
      ['How are these notes put in order?', 'By what happens first, next and last', 'By the colors of the flowers', 'By the sizes of the seeds'],
    ],
    facts: [['The children water the seed.', true], ['Buds appear before any leaves.', false]],
    writing: [['What keeps the seed warm?', 'The sun keeps it warm.'], ['How many closed buds do the children count?', 'They count three buds.']],
  },
  {
    title: 'A Circle of Sunflowers',
    paragraphs: [
      [46, 'A stem comes up from a seed. Leaves grow on it. Soon branches grow, too.'],
      [47, 'Buds appear on the branches. They open into flowers.'],
      [63, 'The flowers make seeds. In fall the plants bend and the seeds scatter on the ground.'],
      [45, 'A seed gets warmth, water and sunlight in the soil. Next year it can sprout. The cycle begins again.'],
    ],
    choices: [
      ['What grows after the leaves but before the buds?', 'Branches', 'Flowers', 'New seeds'],
      ['What comes from an open bud?', 'A flower', 'A root', 'A new stem'],
      ['Which event starts another turn of the cycle?', 'A seed sprouts.', 'A flower faces the sun.', 'A leaf falls.'],
    ],
    facts: [['The branches make seeds before buds appear.', false], ['In fall the seeds spread out on the ground.', true]],
    writing: [['Name two things the seed needs before it sprouts.', 'It needs water and warmth.'], ['Which season is named in the text?', 'The text names fall.']],
  },
]
