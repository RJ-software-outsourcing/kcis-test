export interface Reading {
  title: string
  lines: string[]
  choices: [prompt: string, answer: string, other: string, distractor: string][]
  facts: [statement: string, trueInText: boolean][]
  writing: [prompt: string, model: string][]
}

// Each group of four lines is one stanza. Read across, then down.
export const poems: Reading[] = [
  {
    title: 'My First Flight',
    lines: [
      'I sit in my nest,', 'up high in a tree.', 'I watch Mama fly.', 'She calls to me.',
      'I stretch my wings', 'and flap them fast.', 'My feet lift up.', 'I fly at last!',
      'Over the tree', 'and over the hill,', 'I fly on my own.', 'What a thrill!',
      'Mama flies near.', 'We glide side by side.', 'I am a little bird,', 'so full of pride.',
    ],
    choices: [
      ['Who is telling the poem?', 'A little bird', 'A tall tree', 'A mother cat'],
      ['Where does the bird sit at first?', 'In a nest', 'On a hill', 'On the grass'],
      ['What lifts up after the bird flaps its wings?', 'Its feet', 'Its nest', 'The tree'],
      ['Which two places does the bird fly over?', 'A tree and a hill', 'A hill and a lake', 'A tree and a house'],
      ['What is the poem mostly about?', 'A bird learns to fly.', 'A bird builds a nest.', 'A bird looks for food.'],
    ],
    facts: [['Mama calls to the little bird.', true], ['The bird never flies alone.', false], ['The nest is on the ground.', false]],
    writing: [['How does the bird feel at the end?', 'The bird feels proud.'], ['Who glides beside the little bird?', 'Mama glides beside the bird.']],
  },
  {
    title: 'One Little Seed',
    lines: [
      'I dig a hole', 'and plant a seed.', 'A little rain', 'is what I need.',
      'A green sprout', 'comes into sight.', 'It has two leaves', 'and loves the light.',
      'My sunflower grows', 'as tall as me.', 'Its yellow petals', 'draw a bee.',
      'Two birds come by', 'to have a treat.', 'My flower has seeds', 'for them to eat.',
    ],
    choices: [
      ['What does the child do before planting?', 'Digs a hole', 'Picks a flower', 'Feeds a bird'],
      ['What comes up out of the ground?', 'A green sprout', 'A yellow bee', 'A brown bird'],
      ['How tall does the sunflower grow?', 'As tall as the child', 'As tall as the house', 'As tall as a tree'],
      ['What comes to the yellow petals?', 'A bee', 'A frog', 'A fly'],
      ['Which title also fits the whole poem?', 'From Seed to Sunflower', 'A Bird Builds a Home', 'Rain All Day'],
    ],
    facts: [['The child hopes for snow.', false], ['The sprout likes the light.', true], ['Two birds visit the flower.', true]],
    writing: [['How many leaves does the sprout have?', 'It has two leaves.'], ['What do the birds eat?', 'They eat seeds.']],
  },
  {
    title: 'Puddle Day',
    lines: [
      'I hear the rain', 'tap on the glass.', 'It fills a hole', 'beside the grass.',
      'I pull on my boots,', 'one and then two.', 'I put on my coat.', 'It is bright blue.',
      'I jump in a puddle.', 'Splash goes the rain!', 'My boots get wet.', 'I jump again.',
      'Out comes the sun.', 'The rain goes away.', 'I smile and sing.', 'What a fine day!',
    ],
    choices: [
      ['What sound does the child hear first?', 'Rain on glass', 'A bird singing', 'Boots on the floor'],
      ['Where does the rain fill a hole?', 'Beside the grass', 'Under the bed', 'In the kitchen'],
      ['What does the child put on after the boots?', 'A coat', 'A scarf', 'A hat'],
      ['Which word tells the sound of the water?', 'Splash', 'Blue', 'Fine'],
      ['Which line shows that the child feels happy?', 'I smile and sing.', 'My boots get wet.', 'I hear the rain.'],
    ],
    facts: [['The coat is blue.', true], ['The child jumps more than once.', true], ['It is still raining at the end.', false]],
    writing: [['What gets wet when the child jumps?', 'The boots get wet.'], ['What comes out when the rain stops?', 'The sun comes out.']],
  },
  {
    title: 'Off to School',
    lines: [
      'The sun peeks in.', 'I open one eye.', 'I stretch my arms', 'up to the sky.',
      'I eat my toast.', 'I drink my milk.', 'My little cat', 'is soft as silk.',
      'Here comes my bus!', 'I wave to Dad.', 'My friend saves a seat.', 'I am so glad!',
      'We stop at school.', 'Down I go.', 'I see my teacher', 'and say hello.',
    ],
    choices: [
      ['What peeks in as the child wakes up?', 'The sun', 'The moon', 'A friend'],
      ['What does the child eat for breakfast?', 'Toast', 'Rice', 'An apple'],
      ['Which animal feels soft as silk?', 'A cat', 'A dog', 'A rabbit'],
      ['Why is the child glad on the bus?', 'A friend saves a seat.', 'Dad drives the bus.', 'The teacher sings.'],
      ['What happens last?', 'The child greets the teacher.', 'The child waves to Dad.', 'The child stretches.'],
    ],
    facts: [['The child drinks juice.', false], ['The child walks all the way to school.', false], ['The bus stops at school.', true]],
    writing: [['Who gets a wave from the child?', 'The child waves to Dad.'], ['What does the child say to the teacher?', 'The child says hello.']],
  },
  {
    title: 'My Snow Friend',
    lines: [
      'I roll some snow', 'into a ball.', 'I push and push.', 'It is not small!',
      'Three balls of snow,', 'one on top of two.', 'My friend stands tall', 'under the sky so blue.',
      'A hat for his head,', 'a scarf for the cold,', 'a long carrot nose', 'and a smile so bold.',
      'The warm sun shines.', 'He melts away.', 'A puddle is left', 'at the end of the day.',
    ],
    choices: [
      ['What does the child roll first?', 'Snow', 'Sand', 'Mud'],
      ['How many snowballs make the friend?', 'Three', 'Two', 'Four'],
      ['Which two things does the snow friend wear?', 'A hat and a scarf', 'A scarf and boots', 'A coat and a hat'],
      ['Why does the snow friend melt?', 'The sun is warm.', 'The wind is cold.', 'More snow falls.'],
      ['What is left at the end of the day?', 'A puddle', 'A tall snowman', 'A new snowball'],
    ],
    facts: [['The first ball stays tiny.', false], ['The sky is blue.', true], ['The snow friend has a short nose.', false]],
    writing: [['What makes the snow friend’s nose?', 'A carrot makes his nose.'], ['What happens to the snow friend at the end?', 'He melts away.']],
  },
]
