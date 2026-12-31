import type { Reading } from './poems'

interface Play extends Reading {
  cast: string
  setting: string
}

// Stage directions start with a bullet. Each play has four pictures.
export const plays: Play[] = [
  {
    title: 'A Torn Page', cast: 'Rose and Will', setting: 'In the school library',
    lines: [
      'Rose: Oh no! This page is torn.', 'Will: Can we still read the story?',
      'Rose: Let’s fix it first.', 'Will: I have some tape.',
      '• Will gets a roll of tape.',
      'Rose: I will hold the page still.', 'Will: I will put the tape on.',
      '• They mend the page together.',
      'Will: Now we can read it!', 'Rose: Let’s take turns reading.',
    ],
    choices: [
      ['What is wrong with the book?', 'A page is torn.', 'A page is wet.', 'It has no cover.'],
      ['Which place is the setting?', 'The school library', 'The lunchroom', 'The playground'],
      ['Why does Rose hold the page still?', 'So Will can tape it', 'So Will can draw on it', 'So she can cut it out'],
    ],
    facts: [['Will gets the tape.', true], ['Rose wants to fix the book before reading.', true], ['The children throw the book away.', false]],
    writing: [['What does Rose want to take turns doing?', 'She wants to take turns reading.'], ['How can you take care of a book?', 'I can turn the pages gently.']],
  },
  {
    title: 'A Bath for Spot', cast: 'Nina, Rob and Spot', setting: 'In the yard',
    lines: [
      'Rob: Spot dug a hole in the mud!', 'Nina: Look at his dirty paws.',
      'Rob: Our dog needs a bath.', 'Nina: I will fill the tub.',
      '• Nina puts water in the tub.',
      'Rob: Here is the soap.', 'Nina: Wash his paws, too.',
      '• Rob washes Spot and rinses him.',
      'Nina: I am drying him with my towel.', 'Rob: Spot is clean again!',
    ],
    choices: [
      ['Why does Spot need a bath?', 'He got muddy.', 'He is sleepy.', 'He is hungry.'],
      ['Who puts water in the tub?', 'Nina', 'Rob', 'Spot'],
      ['What does Rob do after he gets the soap?', 'He washes Spot.', 'He digs a hole.', 'He finds a towel.'],
    ],
    facts: [['The bath takes place in a kitchen.', false], ['Spot is a dog.', true], ['Rob uses the towel to dry Spot.', false]],
    writing: [['What does Nina use to dry Spot?', 'She uses a towel.'], ['How could you care for a pet?', 'I could give it fresh water.']],
  },
  {
    title: 'Too High to Reach', cast: 'Lana, Ben and Dad', setting: 'In the park',
    lines: [
      'Ben: Our kite is stuck in that tree!', 'Lana: That branch is too high.',
      'Ben: Let’s stay on the ground.', 'Lana: I will ask Dad for help.',
      '• Lana runs to Dad.',
      'Dad: I can reach it with this pole.', 'Ben: Please be careful.',
      '• Dad lifts the kite off the branch.',
      'Lana: Thank you, Dad!', 'Ben: Let’s fly it away from the trees.',
    ],
    choices: [
      ['Where is the kite stuck?', 'On a branch', 'On a roof', 'In a fence'],
      ['Why does Lana ask Dad for help?', 'The branch is too high.', 'The kite has a hole.', 'The string is too long.'],
      ['What does Dad use to free the kite?', 'A pole', 'A ladder', 'A ball'],
    ],
    facts: [['Ben says to climb the tree.', false], ['Lana thanks Dad.', true], ['Ben wants to fly far from the trees.', true]],
    writing: [['Where does the play take place?', 'It takes place in the park.'], ['Who could help you reach a high shelf?', 'My dad could help me.']],
  },
  {
    title: 'No Bounce', cast: 'Joy and Pete', setting: 'In the gym',
    lines: [
      'Joy: Our basketball will not bounce.', 'Pete: It is flat!',
      'Joy: It needs more air.', 'Pete: I know where the pump is.',
      '• Pete brings the pump to Joy.',
      'Joy: I will pump up the ball.', 'Pete: Try it now.',
      '• Joy bounces the ball three times.',
      'Pete: It works! Pass it to me.', 'Joy: Catch it, Pete!',
    ],
    choices: [
      ['Why will the ball not bounce at first?', 'It needs more air.', 'It is too big.', 'It is too wet.'],
      ['Who brings the pump?', 'Pete', 'Joy', 'A coach'],
      ['How does Joy test the ball?', 'She bounces it.', 'She sits on it.', 'She kicks it.'],
    ],
    facts: [['The children are in a gym.', true], ['Joy bounces the ball twice.', false], ['Pete asks Joy to hide the ball.', false]],
    writing: [['What does Joy do with the pump?', 'She pumps up the ball.'], ['What game do you like to play with a friend?', 'I like to play tag.']],
  },
  {
    title: 'A Slippery Floor', cast: 'Meg and Gus', setting: 'In the kitchen',
    lines: [
      'Gus: I spilled my milk!', 'Meg: The floor is wet.',
      'Gus: Someone could slip.', 'Meg: Let’s clean it up right now.',
      '• Meg gets a mop.',
      'Gus: I will hold the bucket.', 'Meg: I will mop the floor.',
      '• They clean the floor together.',
      'Gus: It is dry now.', 'Meg: Now it is safe to walk here.',
    ],
    choices: [
      ['What spills on the floor?', 'Milk', 'Juice', 'Soup'],
      ['Why do they clean it up right away?', 'Someone could slip.', 'They want to swim.', 'The mop is new.'],
      ['What job does Gus do to help?', 'He holds the bucket.', 'He gets a broom.', 'He washes a cup.'],
    ],
    facts: [['The play takes place in a bedroom.', false], ['Meg uses a mop.', true], ['The floor is dry at the end.', true]],
    writing: [['Why is it safe to walk at the end?', 'The floor is dry.'], ['What job can you do to help at home?', 'I can set the table.']],
  },
]

interface Finale {
  title: string
  setting: string
  lines: string[]
  poem: string
  verse: string[]
  cast: [string, string, string]
  element: [string, string, string, string]
  rhyme: [string, string]
  quoteLine: number
}

export const finales: Finale[] = [
  {
    title: 'A Tug on the Line', setting: 'At the lake',
    lines: ['Dad: Let’s go fishing.', 'Lucy: May I hold a rod?', 'Dad: Yes. Sit here beside me.',
      '• They sit by the water.', 'Lucy: I feel a tug!', 'Dad: Pull it in slowly.', '• Lucy writes a poem about the fish.'],
    poem: 'My Catch', verse: ['I sit and wait.', 'I watch my bait.', 'A fish swims by.', 'I give a cry!'],
    cast: ['Lucy and Dad', 'Lucy and Mom', 'Max and Dad'],
    element: ['Which line is dialogue in this play?', 'I feel a tug!', 'They sit by the water.', 'Lucy writes a poem about the fish.'],
    rhyme: ['wait', 'bait'], quoteLine: 2,
  },
  {
    title: 'A Treat for Gran', setting: 'In the kitchen',
    lines: ['Sam: Let’s bake a cake for Gran.', 'Mom: You can mix the eggs.', 'Sam: I have a big bowl.',
      '• Sam stirs the eggs.', 'Mom: I will put the cake in the oven.', 'Sam: I can write a poem for Gran!', '• Sam gets a pencil.'],
    poem: 'For Gran', verse: ['We mix and bake', 'a little cake.', 'A slice for you,', 'and one for me, too!'],
    cast: ['Sam and Mom', 'Sam and Gran', 'Gran and Mom'],
    element: ['What does a stage direction tell us here?', 'What someone does', 'What the play is called', 'Which words rhyme'],
    rhyme: ['you', 'too'], quoteLine: 2,
  },
  {
    title: 'Stars Above Us', setting: 'On the hill',
    lines: ['Grandpa: The sky is clear.', 'Lily: Can I look at the stars?', 'Grandpa: Try my telescope.',
      '• Lily looks through the telescope.', 'Lily: I see a bright star!', 'Grandpa: Tell me about it.', '• Lily makes up a poem.'],
    poem: 'One Star', verse: ['One little star', 'shines from afar.', 'It sends its light', 'into the night.'],
    cast: ['Lily and Grandpa', 'Lily and Dad', 'Grandpa and Ben'],
    element: ['Which line tells an action instead of spoken words?', 'Lily makes up a poem.', 'The sky is clear.', 'Try my telescope.'],
    rhyme: ['light', 'night'], quoteLine: 5,
  },
  {
    title: 'Up We Go', setting: 'On a mountain trail',
    lines: ['Kai: This path is long.', 'Dad: We can rest by that rock.', 'Kai: I can see our town!',
      '• Dad and Kai sit down.', 'Dad: How small it looks!', 'Kai: I want to write about our walk.', '• Kai writes four lines.'],
    poem: 'Our Walk', verse: ['We walk up high', 'under the sky.', 'We look way down', 'and see our town.'],
    cast: ['Dad and Kai', 'Mom and Kai', 'Dad and Tom'],
    element: ['What is the setting of a play?', 'Where and when it happens', 'The words the actors say', 'The people in the play'],
    rhyme: ['down', 'town'], quoteLine: 0,
  },
  {
    title: 'Gifts from the Waves', setting: 'On the beach',
    lines: ['Mom: Look in the sand.', 'Bella: I found a shell!', 'Mom: Is it empty?',
      '• Bella looks inside.', 'Bella: Yes. It is smooth and pink.', 'Mom: Let’s make a poem about it.', '• They say the poem together.'],
    poem: 'My Shell', verse: ['I hear the sea.', 'A wave rolls to me.', 'I find a shell', 'shaped like a bell.'],
    cast: ['Bella and Mom', 'Bella and Dad', 'Mom and Rose'],
    element: ['What does dialogue mean in a play?', 'Words the characters say', 'A place by the water', 'A list of characters'],
    rhyme: ['shell', 'bell'], quoteLine: 4,
  },
]
