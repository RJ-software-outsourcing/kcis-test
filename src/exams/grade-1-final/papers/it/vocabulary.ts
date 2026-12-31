interface WordSet {
  pictures: [string, string][]
  meanings: Record<string, string>
  box: string[]
  gaps: [string, string][]
  starters: string[]
  example: string
}

export const words: WordSet[] = [
  {
    pictures: [['frog', 'A hopping animal with long back legs'], ['seeds', 'Striped parts that can grow into plants'],
      ['nest', 'A bird’s home made of twigs'], ['dolphin', 'A sea mammal jumping out of the water']],
    meanings: { 'life cycle': 'The stages of a living thing’s life', gills: 'Parts fish use to breathe in water',
      breath: 'One puff of air in and out', scatter: 'To spread in many directions' },
    box: ['grows', 'night', 'born', 'sprout', 'teeth', 'leaves'],
    gaps: [
      ['A puppy ___ bigger each week.', 'grows'],
      ['We bite into apples with our ___.', 'teeth'],
      ['A seed can ___ in warm, wet soil.', 'sprout'],
      ['A dolphin calf is ___ in water.', 'born'],
    ],
    starters: ['pond (n.)', 'bloom (v.)', 'wiggly (adj.)'], example: 'A duck swims in the pond.',
  },
  {
    pictures: [['tadpole', 'A young frog with a long tail'], ['leaves', 'Two flat parts of a plant'],
      ['elephant', 'An animal with a long trunk'], ['teeth', 'The white parts of a smile']],
    meanings: { warmth: 'Gentle heat', calf: 'A young cow or dolphin', bloom: 'To open into a flower', father: 'Another word for dad' },
    box: ['baby', 'soil', 'face', 'air', 'hatch', 'buds'],
    gaps: [
      ['A very young child is a ___.', 'baby'],
      ['I fill my lungs with ___.', 'air'],
      ['Birds ___ from eggs.', 'hatch'],
      ['Turn your head to ___ the door.', 'face'],
    ],
    starters: ['seeds (n.)', 'grows (v.)', 'nest (n.)'], example: 'My plant grows taller.',
  },
  {
    pictures: [['eggs', 'Three oval shells'], ['sunflower', 'A tall plant with a large flower'],
      ['eagle', 'A large bird with a hooked beak'], ['lungs', 'Two organs that help us breathe']],
    meanings: { changes: 'Becomes different', underwater: 'Below the surface of the water',
      stems: 'Plant parts that hold leaves up', hairs: 'Thin strands that grow on skin' },
    box: ['breath', 'flower', 'pond', 'starts', 'teeth', 'scatter'],
    gaps: [
      ['A bee lands on a yellow ___.', 'flower'],
      ['Our class ___ at eight each day.', 'starts'],
      ['The wind can ___ seeds far apart.', 'scatter'],
      ['Take a deep ___ and blow out the candles.', 'breath'],
    ],
    starters: ['mother (n.)', 'hatch (v.)', 'branches (n.)'], example: 'Chicks hatch from eggs.',
  },
  {
    pictures: [['pond', 'A small body of water with reeds'], ['branches', 'The arms of a tree'],
      ['chicks', 'Young birds'], ['night', 'A dark sky with a moon and stars']],
    meanings: { life: 'Being alive', wiggly: 'Moving from side to side', breathe: 'To take air in and let it out', inside: 'The opposite of outside' },
    box: ['warmth', 'calf', 'bloom', 'hairs', 'soil', 'grows'],
    gaps: [
      ['A baby elephant is called a ___.', 'calf'],
      ['A soft blanket gives me ___.', 'warmth'],
      ['The buds open and the flowers ___.', 'bloom'],
      ['Tiny ___ grow on my arm.', 'hairs'],
    ],
    starters: ['frog (n.)', 'sprout (v.)', 'eagle (n.)'], example: 'The eagle has strong wings.',
  },
  {
    pictures: [['herd', 'A group of elephants'], ['buds', 'Flowers that have not opened yet'],
      ['mother', 'A mom holding a child'], ['soil', 'Garden dirt beside a tool']],
    meanings: { starts: 'Begins', hatches: 'Comes out of an egg', jaw: 'The part you move to chew', sunlight: 'Light from the sun' },
    box: ['nest', 'breathe', 'changes', 'father', 'stems', 'inside'],
    gaps: [
      ['We use our lungs to ___.', 'breathe'],
      ['My dad is my ___.', 'father'],
      ['The light ___ from red to green.', 'changes'],
      ['I put a note ___ the box and shut it.', 'inside'],
    ],
    starters: ['elephant (n.)', 'leaves (n.)', 'face (v.)'], example: 'Please face the board.',
  },
]
