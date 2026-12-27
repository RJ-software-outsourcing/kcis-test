import { defineSection } from '../../../components/quiz/types'
import { choice, lawVocabParts, write } from '../../grade-1-midterm-1/helpers'

type List = Parameters<typeof lawVocabParts>[0]

function list(page: number, title: string, emoji: string, example: string, meanings: List['meanings'],
  sentences: List['sentences'], extra: [string, string, string, string][]) {
  return defineSection({
    id: 'words-' + page, title, emoji, group: 'Vocabulary',
    subtitle: Object.keys(meanings).join(' · '),
    parts: [
      ...lawVocabParts({
        pages: ['IT LAW p. ' + page, 'IT LAW p. ' + (page + 1)],
        draw: false, meanings, sentences, example,
      }),
      {
        title: 'Read the clue. Choose the word that fits.',
        items: extra.map(([prompt, answer, a, b]) => choice(prompt, answer, [a, b])),
      },
    ],
  })
}

export const vocabulary = [
  list(28, 'At the pond', '🐸', 'A frog jumps into the pond.', {
    life: 'Being alive', frog: 'An animal that hops and can live near water',
    changes: 'Becomes different', grows: 'Gets bigger',
    starts: 'Begins', eggs: 'What baby frogs hatch from',
    mother: 'Another word for mom', pond: 'A small body of water',
  }, [
    ['A ___ is a little green animal that can jump.', 'frog', 'pond'],
    ['The ___ frog lays her eggs in the pond.', 'mother', 'life'],
    ['A frog’s ___ begins in the pond.', 'life', 'starts'],
    ['The frog’s shape ___ as it gets older.', 'changes', 'eggs'],
    ['A frog’s body ___ as it gets older.', 'grows', 'mother'],
    ['Frogs lay many tiny ___ in the pond.', 'eggs', 'grows'],
    ['Baby frogs live and grow in a ___.', 'pond', 'changes'],
    ['A frog ___ its life as a little egg.', 'starts', 'frog'],
  ], [
    ['My puppy gets bigger every week. It ___.', 'grows', 'starts', 'hatches'],
    ['The light ___ from red to green.', 'changes', 'grows', 'hatches'],
    ['The bell rings when class ___.', 'starts', 'grows', 'hatches'],
    ['We saw ducks swim across the ___.', 'pond', 'nest', 'jaw'],
    ['A butterfly begins its ___ as an egg.', 'life', 'pond', 'nest'],
    ['It hops and says “ribbit.” It is a ___.', 'frog', 'fish', 'chick'],
    ['The hen sat on three white ___ until the chicks came out.', 'eggs', 'leaves', 'teeth'],
    ['My mom is my ___.', 'mother', 'father', 'sister'],
  ]),
  list(32, 'From egg to frog', '🥚', 'A tadpole swims with its tail.', {
    hatches: 'Comes out of an egg', born: 'Brought into the world as a baby',
    tadpole: 'A young frog with a tail', wiggly: 'Moving from side to side like a worm',
    gills: 'Parts that help a fish breathe in water', breathe: 'Take air in and let it out',
    underwater: 'Below the top of the water', lungs: 'Parts inside your chest that fill with air',
  }, [
    ['The fish swims ___.', 'underwater', 'gills'],
    ['A tadpole ___ from a frog egg.', 'hatches', 'wiggly'],
    ['A baby frog with a tail is called a ___.', 'tadpole', 'breathe'],
    ['A young tadpole has ___ to help it breathe underwater.', 'gills', 'born'],
    ['I can see the worm move its ___ body.', 'wiggly', 'lungs'],
    ['Fish use gills to ___ underwater.', 'breathe', 'hatches'],
    ['Frogs use ___ to breathe air on land.', 'lungs', 'tadpole'],
    ['This puppy was ___ just a few hours ago.', 'born', 'gills'],
  ], [
    ['A crack opens in the egg. A chick ___.', 'hatches', 'starts', 'lays'],
    ['This tooth moves back and forth. It is ___.', 'wiggly', 'born', 'underwater'],
    ['My ___ fill with air when I take a deep breath.', 'lungs', 'gills', 'eggs'],
    ['I use my nose to ___ in and out.', 'breathe', 'hatch', 'grow'],
    ['My birthday is the day I was ___.', 'born', 'underwater', 'hatched'],
    ['It just came out of a frog egg. It has a tail but no legs. It is a ___.', 'tadpole', 'calf', 'chick'],
    ['A fish takes in what it needs to breathe through its ___.', 'gills', 'fins', 'teeth'],
    ['I put my face below the water. Now my nose is ___.', 'underwater', 'in the air', 'on land'],
  ]),
  list(36, 'Starting a garden', '🌱', 'I plant seeds in the soil.', {
    'life cycle': 'The stages a living thing goes through as it grows',
    sunflower: 'A tall plant with a large yellow flower',
    seeds: 'Small parts that can grow into new plants', sunlight: 'Light from the sun',
    soil: 'Dirt that plants grow in', warmth: 'Gentle heat',
    sprout: 'Start to grow out of a seed', stems: 'Plant parts that hold up leaves and flowers',
  }, [
    ['Plant a seed in good ___ to help it grow.', 'soil', 'sunflower'],
    ['Plants grow from tiny ___.', 'seeds', 'sunlight'],
    ['The sun gives plants ___ to help them grow.', 'warmth', 'sprout'],
    ['A shoot comes out when a seed starts to ___.', 'sprout', 'life cycle'],
    ['A ___ is a tall plant with yellow petals.', 'sunflower', 'stems'],
    ['Leaves use ___ to make food.', 'sunlight', 'seeds'],
    ['These plants are tall because they have long ___.', 'stems', 'warmth'],
    ['The ___ of a sunflower starts with a seed.', 'life cycle', 'soil'],
  ], [
    ['We dug a hole in the dark, soft ___.', 'soil', 'warmth', 'sunlight'],
    ['I feel the ___ of the fire on my hands.', 'warmth', 'soil', 'seeds'],
    ['A tiny green tip came out. The seed began to ___.', 'sprout', 'face', 'scatter'],
    ['The ___ hold the flowers up above the ground.', 'stems', 'seeds', 'buds'],
    ['An egg, a tadpole and a frog are stages in a frog’s ___.', 'life cycle', 'soil', 'sunlight'],
    ['A tall ___ has a big yellow head full of seeds.', 'sunflower', 'branch', 'leaf'],
    ['We planted five little ___. Each one grew into a bean plant.', 'seeds', 'buds', 'flowers'],
    ['The clouds moved away. Bright ___ came through the window.', 'sunlight', 'soil', 'seeds'],
  ]),
  list(40, 'Flowers and seeds', '🌻', 'The buds open into flowers.', {
    leaves: 'Flat, often green parts of a plant', branches: 'Parts that grow out from a tree trunk',
    flower: 'The part of a plant that has petals', buds: 'Small, closed parts that can open into flowers',
    bloom: 'Open up as a flower', face: 'Turn toward something',
    inside: 'The opposite of outside', scatter: 'Spread out in many directions',
  }, [
    ['Trees have many green ___ that move in the wind.', 'leaves', 'scatter'],
    ['Small ___ open into beautiful flowers.', 'buds', 'inside'],
    ['Bees love the smell of a ___ in the garden.', 'flower', 'branches'],
    ['I can see the seeds ___ when the wind blows.', 'scatter', 'leaves'],
    ['The tree’s ___ hold the leaves.', 'branches', 'bloom'],
    ['The petals open when flowers ___.', 'bloom', 'face'],
    ['Sunflower seeds grow ___ the flower.', 'inside', 'buds'],
    ['Sunflowers turn to ___ the sun.', 'face', 'flower'],
  ], [
    ['The wind makes the dry leaves ___ all over the yard.', 'scatter', 'bloom', 'sprout'],
    ['I put the seeds ___ a bag and shut it.', 'inside', 'face', 'scatter'],
    ['Please turn around and ___ the class.', 'face', 'sprout', 'bloom'],
    ['We saw pink ___ that had not opened yet.', 'buds', 'branches', 'stems'],
    ['In fall we rake the red and yellow ___ into a pile.', 'leaves', 'roots', 'buds'],
    ['Two thick ___ grow out of the tree trunk. A bird sits on one.', 'branches', 'flowers', 'seeds'],
    ['The bee lands on a ___ with six white petals.', 'flower', 'seed', 'leaf'],
    ['The roses start to ___. Their petals open wide.', 'bloom', 'scatter', 'sprout'],
  ]),
  list(44, 'Growing bigger', '🐬', 'The dolphin swims up for air.', {
    baby: 'A very young child or animal', dolphin: 'A sea animal with a fin on its back that breathes air',
    calf: 'A young cow, dolphin or elephant', hairs: 'Thin strands that grow on skin',
    jaw: 'The part of your face that moves when you chew', air: 'What we breathe',
    breath: 'One time you take air in and let it out', elephant: 'A large animal with a trunk and big ears',
  }, [
    ['An ___ is a huge animal with big ears and a trunk.', 'elephant', 'air'],
    ['A young cow or elephant is called a ___.', 'calf', 'breath'],
    ['A ___ is a very young child or animal.', 'baby', 'jaw'],
    ['A dolphin has short ___ on its jaw when it is born.', 'hairs', 'baby'],
    ['A ___ lives in the ocean and can jump and play.', 'dolphin', 'elephant'],
    ['When you eat, your ___ moves up and down.', 'jaw', 'calf'],
    ['We need to breathe ___ to stay alive.', 'air', 'jaw'],
    ['Take a deep ___ and let it out.', 'breath', 'hairs'],
  ], [
    ['A baby cow is called a ___.', 'calf', 'chick', 'herd'],
    ['A balloon gets bigger when you fill it with ___.', 'air', 'jaw', 'hairs'],
    ['Take one deep ___ before you sing.', 'breath', 'breathe', 'teeth'],
    ['I feel my ___ move when I chew an apple.', 'jaw', 'hair', 'air'],
    ['My new sister is only one day old. She is a ___.', 'baby', 'mother', 'teacher'],
    ['A ___ has flippers and comes up for air through a hole on its head.', 'dolphin', 'frog', 'fish'],
    ['After I brush my dog, I see little brown ___ on the brush.', 'hairs', 'teeth', 'gills'],
    ['The ___ picks up a log with its long trunk.', 'elephant', 'eagle', 'dolphin'],
  ]),
  list(48, 'Families in the wild', '🦅', 'The chicks are in the nest.', {
    night: 'The dark time after day', herd: 'A group of cows or elephants',
    teeth: 'What you bite and chew with', nest: 'A place where birds lay eggs',
    eagle: 'A large bird with strong claws and a curved beak', father: 'Another word for dad',
    chicks: 'Baby birds', hatch: 'Come out of an egg',
  }, [
    ['An eagle made a ___ in the tall tree.', 'nest', 'herd'],
    ['I brush my ___ in the morning and at night.', 'teeth', 'father'],
    ['The black and white ___ flew high in the sky.', 'eagle', 'night'],
    ['A ___ of cows walked across the field.', 'herd', 'chicks'],
    ['Baby birds ___ from their eggs in a nest.', 'hatch', 'teeth'],
    ['We can see many stars at ___.', 'night', 'nest'],
    ['The mother bird fed her little ___ some worms.', 'chicks', 'hatch'],
    ['My ___ reads me a story before I go to sleep.', 'father', 'eagle'],
  ], [
    ['A whole ___ of elephants walked to the river.', 'herd', 'nest', 'calf'],
    ['The ___ open their beaks when the mother bird brings food.', 'chicks', 'eggs', 'teeth'],
    ['Two of my baby ___ fell out. Now I have a gap in my smile.', 'teeth', 'hairs', 'chicks'],
    ['The birds made a ___ of twigs to hold their eggs.', 'nest', 'herd', 'pond'],
    ['The sun has set. It is dark outside. Day has turned to ___.', 'night', 'noon', 'morning'],
    ['A big ___ swooped down and caught a fish in its claws.', 'eagle', 'frog', 'dolphin'],
    ['I call my ___ “Dad.”', 'father', 'brother', 'mother'],
    ['When the chicks ___, they break out of their eggs.', 'hatch', 'fly', 'sleep'],
  ]),
  defineSection({
    id: 'it-sentences', group: 'Vocabulary', emoji: '✍️', title: 'Words in sentences',
    subtitle: 'Choose the right word and write your own sentences.',
    parts: [
      {
        source: 'IT quiz', title: 'Pick one word. Write a complete sentence with it.',
        items: [write('breath • mother • frog', 'Example: I take a deep breath.', { lines: 2 })],
      },
      {
        title: 'Pick one word. Write a complete sentence with it.',
        items: [
          ['seeds • soil • bloom', 'The flowers bloom in spring.'],
          ['calf • air • hairs', 'The calf stays near its mom.'],
          ['herd • chicks • hatch', 'A herd of cows walks past me.'],
        ].map(([words, example]) => write(words, 'Example: ' + example, { lines: 2 })),
      },
      {
        source: 'IT quiz', title: 'Read the clue. Choose the word that fits the blank.',
        items: [
          choice('A tiny bird breaks out of its egg. It ___.', 'hatches', ['grows', 'changes']),
          choice('Every week the little tree gets taller. It ___.', 'grows', ['hatches', 'scatters']),
          choice('The caterpillar ___ into a butterfly.', 'changes', ['hatches', 'breathes']),
        ],
      },
    ],
  }),
]
