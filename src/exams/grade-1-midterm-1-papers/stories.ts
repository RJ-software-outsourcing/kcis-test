import type { ChoiceItem, WriteItem } from '../../components/quiz/types'
import type { Look, Passage } from '../../components/paper/types'
import { choice, passage, sentence, tf } from './helpers'

// The myView 1.1 texts read in class (test-raw-material/my-view/<story>/story.md) and
// questions about them. The real midterm uses only these texts (no unseen reading).

export interface Story {
  id: string
  title: string
  passage: Passage
  /** "Color the circle next to the most correct answer." */
  mcq: ChoiceItem[]
  /** True or False */
  tf: ChoiceItem[]
  /** Answered from the text, with a model answer, and its tap version */
  text: { write: WriteItem; tap: ChoiceItem }[]
  /** About you (open, no model answer) */
  me: WriteItem[]
}

const mc = (prompt: string, answer: string, ...others: string[]) => choice(prompt, answer, others)

/** A text question: write it (model answer) or, without writing, pick it. */
const textQ = (prompt: string, answer: string, ...others: string[]) => ({
  write: sentence(prompt, answer),
  tap: mc(prompt, answer, ...others),
})

const REALISTIC: [string, string, string] = [
  'It is a made-up story that could really happen.',
  'It tells true facts about real people.',
  'It gives steps for finishing a task.',
]

// ---------------------------------------------------------------------------
// IT
// ---------------------------------------------------------------------------

export const blackout: Story = {
  id: 'blackout',
  title: 'The Blackout',
  passage: passage('The Blackout', 'myView 1.1 · Unit 1 Week 1', [
    ['text', 'The lights went out during the storm. Everything went quiet.'],
    ['text', '"I will check on Mr. Stevens," Mama says.'],
    ['text', '"I will check on Martha and Todd," Papa says.'],
    ['text', '"I will check on Mrs. Johnson," I say.'],
    ['text', 'I go upstairs with my flashlight.'],
    ['text', "Mrs. Johnson's radio was always on. But now it is silent."],
    ['text', '"I need a battery," Mrs. Johnson mutters.'],
    ['text', 'I give her my battery.'],
    ['text', 'Mrs. Johnson puts my battery in her radio. It works!'],
    ['text', 'Everyone comes. We all listen until the lights come back on.'],
  ]),
  mcq: [
    mc('What happened during the storm?', 'The lights went out.', 'The radio got very loud.', 'The family went to the park.'),
    mc('Who does the boy check on?', 'He checks on Mrs. Johnson.', 'He checks on Mr. Stevens.', 'He checks on Martha and Todd.'),
    mc('Who does Mama check on?', 'She checks on Mr. Stevens.', 'She checks on Mrs. Johnson.', 'She checks on Martha and Todd.'),
    mc('What does the boy take upstairs?', 'He takes his flashlight.', 'He takes a radio.', 'He takes a lamp.'),
    mc("Why is Mrs. Johnson's radio silent?", 'It needs a battery.', 'She turned it off to sleep.', 'The boy took it away.'),
    mc('How does the boy help Mrs. Johnson?', 'He gives her his battery.', 'He turns the lights back on.', 'He brings her some food.'),
    mc(
      'What happens at the end of the story?',
      'Everyone listens to the radio until the lights come back on.',
      'Everyone goes to sleep in the dark.',
      'Mrs. Johnson goes outside to play in the rain.',
    ),
    mc(
      'Why could this story happen in real life?',
      'Storms can make the lights go out, and neighbors can help each other.',
      'The radio talks to the boy like a person.',
      'The boy flies upstairs to Mrs. Johnson.',
    ),
    mc('What do the neighbors in this story do?', 'They check on each other and help.', 'They stay at home alone.', 'They are too busy to help.'),
    mc('"Mrs. Johnson mutters." What does mutters mean?', 'She talks very quietly.', 'She shouts very loudly.', 'She sings a happy song.'),
    mc('Where does Mrs. Johnson live?', 'She lives upstairs.', 'She lives across the street.', 'She lives next to the park.'),
    mc('What happens first?', 'The lights go out.', 'The boy gives Mrs. Johnson his battery.', 'Everyone listens to the radio.'),
  ],
  tf: [
    tf('The lights went out during the storm.', true),
    tf('Papa checks on Mrs. Johnson.', false),
    tf('The boy goes upstairs with his flashlight.', true),
    tf("Mrs. Johnson's radio needs a battery.", true),
    tf('The boy keeps his battery for his flashlight.', false),
    tf('At the end, everyone listens to the radio.', true),
  ],
  text: [
    textQ('How does the boy help Mrs. Johnson?', 'He gives her his battery.', 'He gives her his flashlight.', 'He turns on the lights.'),
    textQ('Why is it quiet when the lights go out?', 'The radio and the lights do not work.', 'Everyone is asleep.', 'The family went away.'),
    textQ('What does everyone do at the end?', 'They listen to the radio together.', 'They go to bed.', 'They play outside.'),
  ],
  me: [
    sentence('What would you do if the lights went out?'),
    sentence('Who would you check on in a storm? Why?'),
  ],
}

export const henry: Story = {
  id: 'henry',
  title: 'Henry on Wheels',
  passage: passage('Henry on Wheels', 'myView 1.1 · Unit 1 Week 2', [
    ['text', 'Henry has a red bike. Henry loves to ride his bike. He can ride up and down.'],
    ['text', 'Henry can ride by himself. "I can ride far," Henry says. "I want to take a long ride."'],
    ['text', '"You may go," says Henry\'s mom. "You may go around the block." "Boring!" says Henry.'],
    ['text', '"But I will stay on our block." Henry waves to his mom. Then he rides away.'],
    ['text', 'Henry rides down the street. He rides by a boy on a trike. He rides by a girl skipping rope.'],
    ['text', 'Henry rides past a cat. He rides past two dogs.'],
    ['text', 'Henry turns the corner. He sees a line of people. Henry stops to look. "Wow!" says Henry.'],
    ['text', 'Henry rides some more. He sees a man with a shovel. He sees a mixer too.'],
    ['text', 'Henry stops to watch. The barrel turns. Gravel pours out.'],
    ['text', 'Henry waves good-bye. He rides around a corner. Some big kids ride up.'],
    ['text', '"Nice bike," one kid says. "Way to ride!" they say.'],
    ['text', 'Henry rides down the street. Henry sees kids swinging.'],
    ['text', 'Henry sees kids sliding and playing in the sand. Henry rides past. He waves but does not stop.'],
    ['text', 'Henry hears some noise. He looks up the street. "More machines!" he says.'],
    ['text', 'Henry stops to watch. A bulldozer pushes dirt. A dump truck backs up.'],
    ['text', 'A backhoe digs. The dump truck drives away. "Wow!" says Henry.'],
    ['text', 'Henry watches a crane. The crane swings around. Men unhook the load.'],
    ['text', 'The dump truck comes back. The backhoe fills it up. "What a good day," says Henry.'],
  ]),
  mcq: [
    mc('What does Henry have?', 'Henry has a red bike.', 'Henry has a blue scooter.', 'Henry has a big truck.'),
    mc('Where does Mom say Henry may go?', 'He may go around the block.', 'He may go to the beach.', 'He may go to another town.'),
    mc('Why does Henry say "Boring!"?', 'He wants to take a long ride.', 'He does not like his bike.', 'He wants to stay home.'),
    mc('What does Henry see when he turns the corner?', 'He sees a line of people.', 'He sees his teacher.', 'He sees a big bear.'),
    mc('What does the mixer do?', 'The barrel turns and gravel pours out.', 'It digs a big hole.', 'It swings around and lifts a load.'),
    mc('What do the big kids say to Henry?', '"Nice bike!" and "Way to ride!"', '"Go home!"', '"Can we ride your bike?"'),
    mc('Which machines does Henry see?', 'A bulldozer, a dump truck, a backhoe, and a crane', 'A train and an airplane', 'A boat and a bus'),
    mc('What happens first?', 'Henry waves to his mom and rides away.', 'Henry watches a crane.', 'Henry says, "What a good day."'),
    mc('How does Henry feel at the end?', 'He is happy. "What a good day," he says.', 'He is sad and wants to go home.', 'He is angry at the big kids.'),
    mc('Where does the story happen?', 'On the streets of Henry\'s block', 'On a farm', 'In a classroom'),
    mc(
      'Why could this story happen in real life?',
      'Kids ride bikes and see people and machines on their street.',
      "Henry's bike can talk to him.",
      'The machines play with Henry like friends.',
    ),
    mc('What does the bulldozer do?', 'It pushes dirt.', 'It pours gravel.', 'It swings around.'),
  ],
  tf: [
    tf('Henry has a red bike.', true),
    tf('Henry rides far away to a new town.', false),
    tf('Henry sees a man with a shovel.', true),
    tf('Henry stops to play in the sand.', false),
    tf('A crane swings around.', true),
    tf('Henry thinks it was a boring day.', false),
  ],
  text: [
    textQ('What machines does Henry see on his ride?', 'He sees a mixer, a bulldozer, a dump truck, a backhoe, and a crane.', 'He sees a train and a plane.', 'He sees a boat and a car.'),
    textQ('Why does Henry think the ride will be boring?', 'He wants a long ride, not just around the block.', 'He does not like to ride.', 'His bike is broken.'),
    textQ('Where does Henry ride?', 'He rides around his block.', 'He rides to the zoo.', 'He rides to school.'),
  ],
  me: [
    sentence('Where would you like to ride a bike? Why?'),
    sentence('What can you see on your block?'),
  ],
}

export const map: Story = {
  id: 'map',
  title: 'Making a Map',
  passage: passage('Making a Map', 'myView 1.1 p.194–201', [
    ['text', 'Maps help people find their way. Make a map of your neighborhood. It will help others find places.'],
    ['text', 'First, list some places you go.'],
    ['text', 'Then, start your map. Draw the streets near your home.'],
    ['text', 'Add the places from your list. Draw your home first. Use squares to show buildings.'],
    ['text', 'Draw other buildings, such as your school and the library. Add stores too.'],
    ['text', 'Add outdoor places, such as parks and ponds.'],
    ['text', 'Next, color the places. Use red for buildings. Use green for parks and fields. Use blue for water.'],
    ['text', 'Last, make a key. The key shows what the colors on the map mean. Your map is ready to use!'],
  ]),
  mcq: [
    mc(
      'What should you draw on your map first?',
      'You should draw the streets and your home first.',
      'First, you should color the buildings on your map.',
      'Draw the parks and ponds first.',
    ),
    mc(
      'What shape should you use to show buildings?',
      'Use squares to show buildings.',
      'You should draw circles because they look nice on the page.',
      'Map makers should use triangles to show buildings.',
    ),
    mc(
      'Why does the writer tell readers to make a map of their neighborhood?',
      'A map helps other people find places.',
      'Drawing maps is fun and good for you.',
      'Everyone must draw a map to win a prize.',
    ),
    mc('What do you do before you start your map?', 'List some places you go.', 'Make a key.', 'Color the parks green.'),
    mc('Which color is for parks and fields?', 'green', 'red', 'blue'),
    mc('Which color shows water, like a pond?', 'blue', 'green', 'red'),
    mc('Which color is for buildings?', 'red', 'blue', 'green'),
    mc('What does the key show?', 'What the colors on the map mean', 'How to open a door', 'The name of the street'),
    mc('What is the last step?', 'Make a key.', 'Draw the streets.', 'List some places you go.'),
    mc(
      'What does this text teach you?',
      'How to make a map, step by step',
      'A made-up story about a talking map',
      'Facts about animals in a pond',
    ),
    mc('Which words tell the order of the steps?', 'First, Then, Next, Last', 'red, green, blue', 'home, school, library'),
    mc('Which places are outdoor places?', 'parks and ponds', 'the school and the library', 'stores and homes'),
  ],
  tf: [
    tf('The first step is to make a key.', false),
    tf('You use squares to show buildings.', true),
    tf('Water is blue on the map.', true),
    tf('Parks are red on the map.', false),
    tf('The key shows what the colors mean.', true),
  ],
  text: [
    textQ('Why are there steps to making a map?', 'The steps help you make the map in the right order.', 'The steps make the map pretty.', 'The steps tell a story.'),
    textQ('What color would you use for a pond? Why?', 'I would use blue because blue is for water.', 'Red, because it is a building.', 'Green, because it is a park.'),
    textQ('What does a map key do?', 'It shows what the colors on the map mean.', 'It opens a door.', 'It tells you a story.'),
  ],
  me: [sentence('What would you draw on your map?'), sentence('What places would you put on a map of your neighborhood?')],
}

/** "Match the character or picture from each story to the book's name": clues per IT story. */
export const storyClues: Record<string, string[]> = {
  'The Blackout': [
    '🔦 A boy goes upstairs with his flashlight.',
    '📻 Mrs. Johnson needs a battery for her radio.',
    '⛈️ The lights go out during a storm.',
    '👵 Mrs. Johnson mutters.',
  ],
  'Henry on Wheels': [
    '🚲 A boy with a red bike and a helmet',
    '🏗️ A boy watches a mixer, a bulldozer, and a crane.',
    '👋 A boy waves to his mom and rides around the block.',
  ],
  'Making a Map': [
    '🗺️ A boy holds a map of his neighborhood.',
    '🟥 Use red for buildings and blue for water.',
    '🔑 Make a key that shows what the colors mean.',
  ],
}

export const itStories = [blackout, henry, map]

// ---------------------------------------------------------------------------
// LT — realistic fiction
// ---------------------------------------------------------------------------

export const click: Story = {
  id: 'click',
  title: 'Click, Clack, Click!',
  passage: passage('Click, Clack, Click!', 'myView 1.1', [
    ['text', "Amena just moved here. She doesn't know anyone. Amena and her mom walk to the center to meet friends."],
    ['text', '"What are you playing?" Amena asks. "These are pieces of wood," Adnan says. "You clink them together."'],
    ['text', '"What are you playing?" Amena asks. "It is a wooden box," Kim says. "You beat on it."'],
    ['text', '"What are you playing?" Amena asks. "It is a gourd," Gabriel says. "You move the beads."'],
    ['text', '"Do you want to join our neighborhood band?" they ask. "I don\'t have an instrument to play," Amena says.'],
    ['text', '"Yes, you do!" they say. "You have a jar." Now Amena has an instrument. And friends too!'],
  ]),
  mcq: [
    mc('How do you play the pieces of wood?', 'You clink them together.', 'You shake them.', 'You beat on them.'),
    mc('Why does Amena think she cannot play in the band?', 'She does not have an instrument.', 'She does not know the songs.', 'She does not know the children.'),
    mc(
      'How can details help readers understand characters in realistic fiction?',
      'They tell us why characters act the way they do.',
      'They tell us how to spell every word.',
      'They go to school to play in the classroom.',
    ),
    mc('What does Gabriel play in the band?', 'He plays a gourd and moves the beads.', 'He plays pieces of wood and clinks them together.', 'He plays a wooden box and beats on it.'),
    mc('What does Amena have at the end of the story?', 'She has an instrument and friends.', 'She has a new book and a friend.', 'She has a toy and a new home.'),
    mc('What does Kim play?', 'A wooden box. You beat on it.', 'A gourd. You move the beads.', 'Pieces of wood. You clink them together.'),
    mc('Where do Amena and her mom go to meet friends?', 'They walk to the center.', 'They go to the park.', 'They go to school.'),
    mc('How does Amena feel at the beginning of the story?', 'She is new and does not know anyone.', 'She is angry at her mom.', 'She is sleepy and wants to go home.'),
    mc('What instrument do the children say Amena has?', 'a jar', 'a drum', 'a gourd'),
    mc('Why is "Click, Clack, Click!" realistic fiction?', ...REALISTIC),
    mc('Who asks Amena to join the band?', 'Adnan, Kim, and Gabriel', "Amena's mom", "Amena's teacher"),
    mc('Which word tells how Amena feels at the end?', 'happy', 'lonely', 'angry'),
  ],
  tf: [
    tf('Adnan, Kim, and Gabriel all play the same instrument.', false),
    tf('The children do not want Amena to join their neighborhood band.', false),
    tf('Kim plays a wooden box and beats on it.', true),
    tf('Amena just moved to the neighborhood.', true),
    tf('Amena walks to the center with her dad.', false),
    tf('Gabriel plays a gourd.', true),
    tf('Adnan clinks pieces of wood together.', true),
    tf('At the end, Amena still has no friends.', false),
  ],
  text: [
    textQ('What instrument can Amena play to make music?', 'Amena can play a jar.', 'Amena can play a gourd.', 'Amena can play a piano.'),
    textQ('What does Adnan play?', 'Adnan plays pieces of wood.', 'Adnan plays a jar.', 'Adnan plays a gourd.'),
    textQ('Why do Amena and her mom go to the center?', 'They go to the center to meet friends.', 'They go to buy food.', 'They go to read books.'),
  ],
  me: [
    sentence('What instrument can you play?'),
    sentence('How would you help a new friend?'),
    sentence('What would you play in a neighborhood band?'),
  ],
}

export const garden: Story = {
  id: 'garden',
  title: 'Garden Party',
  passage: passage('Garden Party', 'myView 1.1 p.150–155', [
    ['text', '"We got the spot for our garden!" said Dad. "How can we plant the garden?" asked Jamal. "It\'s so big."'],
    ['text', '"We can have a garden party," said Mom. "Right," said Dad. "Our neighbors will help." "They will?" asked Jamal.'],
    ['text', 'First, they went to the tall apartment building on State Street. "We will help," their neighbors said.'],
    ['text', 'Next, they went to the red brick houses near the park. "We will help," their neighbors said.'],
    ['text', 'Last, they went to all the little stores on Main Street. "We will help," their neighbors said.'],
    ['text', '"You were right, Dad," said Jamal. "Our neighbors did help!" "That\'s what neighbors do," said Dad.'],
  ]),
  mcq: [
    mc('What did the family get?', 'They got a spot for their garden.', 'They got a new apartment.', 'They got a new car.'),
    mc('Why is Jamal worried?', 'The garden spot is so big.', 'He does not like flowers.', 'It is raining.'),
    mc('Who does Dad say will help?', 'Their neighbors will help.', "Jamal's teacher will help.", 'Nobody will help.'),
    mc('Where did they go first?', 'The tall apartment building on State Street', 'The little stores on Main Street', 'The red brick houses near the park'),
    mc('Where did they go last?', 'The little stores on Main Street', 'The tall apartment building on State Street', 'The red brick houses near the park'),
    mc('Where are the red brick houses?', 'near the park', 'on Main Street', 'next to the school'),
    mc('What did the neighbors say every time?', '"We will help."', '"We are too busy."', '"Go away."'),
    mc('How does Jamal feel at the end?', 'He is happy because the neighbors did help.', 'He is sad because nobody came.', 'He is angry at Dad.'),
    mc('Dad says, "That\'s what neighbors do." What does he mean?', 'Neighbors help each other.', 'Neighbors live far away.', 'Neighbors never talk.'),
    mc('Why is "Garden Party" realistic fiction?', ...REALISTIC),
    mc('What did Mom say they can have?', 'a garden party', 'a birthday party', 'a picnic at the beach'),
    mc('What did the neighbors bring to the garden?', 'Plants, watering cans, and garden tools', 'Toys and balls', 'Books and pencils'),
  ],
  tf: [
    tf('Jamal thinks the garden spot is small.', false),
    tf('Mom says they can have a garden party.', true),
    tf('The neighbors on State Street say they will not help.', false),
    tf('The red brick houses are near the park.', true),
    tf('The little stores are on Main Street.', true),
    tf('At the end, Jamal says Dad was right.', true),
    tf("Jamal's family plants the garden all by themselves.", false),
    tf('Dad says the neighbors will help.', true),
  ],
  text: [
    textQ("Who helped Jamal's family plant the garden?", 'Their neighbors helped them plant the garden.', 'Nobody helped them.', 'Their teacher helped them.'),
    textQ("Where did Jamal's family go first?", 'They went to the tall apartment building on State Street.', 'They went to the stores on Main Street.', 'They went to the beach.'),
    textQ('What did Jamal learn about neighbors?', 'Neighbors help each other.', 'Neighbors are too busy.', 'Neighbors live far away.'),
  ],
  me: [
    sentence('What would you plant in a garden?'),
    sentence('How can you help your neighbors?'),
    sentence('Who are your neighbors?'),
  ],
}

export const ltFiction = [click, garden]

// ---------------------------------------------------------------------------
// LT — informational text
// ---------------------------------------------------------------------------

/** Look Both Ways! as laid out in myView: headings, photos, labels, glossary. */
const LOOK_BOTH_WAYS: [Look, string][] = [
  ['title', 'Look Both Ways!'],
  ['heading', 'Lines'],
  ['text', 'What do these lines in the street tell you?'],
  ['picture', '[Photo: wide white stripes across a street]'],
  ['label', 'Crosswalk'],
  ['text', 'Lines show a safe place to cross. First, look both ways!'],
  ['heading', 'Crossing Guards'],
  ['text', 'What does this guard tell you?'],
  ['picture', '[Photo: a crossing guard in a safety vest holds up a STOP sign]'],
  ['text', 'Walk when this guard tells you it is safe. First, look both ways!'],
  ['heading', 'Pictures'],
  ['text', 'What do these two pictures tell you?'],
  ['picture', '[Photo: a street light with an orange hand]'],
  ['label', 'Wait'],
  ['picture', '[Photo: a street light with a walking person]'],
  ['label', 'Walk'],
  ['text', 'Walk when the picture shows a person. First, look both ways!'],
  ['heading', 'Safety'],
  ['text', 'Look at all the traffic! How will you walk safely?'],
  ['picture', '[Photo: a busy street full of cars, taxis, and trucks]'],
  ['label', 'Traffic'],
  ['text', 'Look left, look right, look left again. Then walk safely!'],
]

export const lookPieces = LOOK_BOTH_WAYS.map(([look, text]) => ({ look, text }))

export const look: Story = {
  id: 'look',
  title: 'Look Both Ways!',
  passage: passage('Look Both Ways!', 'myView 1.1 p.12–19', [
    ...LOOK_BOTH_WAYS.slice(1),
    ['heading', 'Glossary'],
    ['text', 'crosswalk — a safe place to cross the street'],
    ['text', 'traffic — cars and trucks on the road'],
  ]),
  mcq: [
    mc(
      'What genre is this reading?',
      'Informational Text – a text that tells facts about real people, things, or events.',
      'Realistic Fiction – a made-up story that could actually happen in real life.',
      'Procedural Text – step-by-step instructions for finishing a task.',
    ),
    mc('What do the lines in the street show?', 'A safe place to cross', 'A place to park cars', 'A place to play games'),
    mc('When should you walk past the crossing guard?', 'When the guard tells you it is safe', 'When you see a lot of traffic', 'When you are in a hurry'),
    mc('What does the picture of a hand tell you?', 'Wait.', 'Walk.', 'Run.'),
    mc('When should you walk at the street light?', 'When the picture shows a person', 'When the picture shows a hand', 'When there are many cars'),
    mc('What should you always do first?', 'Look both ways!', 'Run across the street.', 'Close your eyes.'),
    mc('How do you look both ways?', 'Look left, look right, look left again.', 'Look up and look down.', 'Look at your shoes.'),
    mc('What does the crossing guard hold up?', 'A STOP sign', 'A map', 'A flashlight'),
    mc('What is traffic?', 'Cars and trucks on the road', 'A safe place to cross', 'A person who keeps kids safe'),
    mc('Why does the writer use photos?', 'To show real streets, signs, and people', 'To tell a made-up story', 'To show a map key'),
    mc('Which heading tells about the hand and the person on the street light?', 'Pictures', 'Lines', 'Crossing Guards'),
    mc('Which heading tells about the white stripes in the street?', 'Lines', 'Safety', 'Pictures'),
  ],
  tf: [
    tf('Lines in the street show a safe place to cross.', true),
    tf('You should walk when the picture shows a hand.', false),
    tf('A crossing guard tells you when it is safe to walk.', true),
    tf('You only need to look one way.', false),
    tf('A busy street has a lot of traffic.', true),
    tf('A crosswalk is a safe place to cross the street.', true),
    tf('The crossing guard holds a sign that says GO.', false),
  ],
  text: [
    textQ('What should you do before you cross the street?', 'I look left, look right, and look left again.', 'I run fast.', 'I close my eyes.'),
    textQ('Who helps children cross the street safely?', 'A crossing guard helps children cross the street.', 'A doctor helps children cross the street.', 'Nobody helps children.'),
    textQ('When should you walk at the street light?', 'I walk when the picture shows a person.', 'I walk when the picture shows a hand.', 'I walk when there is a lot of traffic.'),
  ],
  me: [sentence('How do you stay safe when you walk to school?'), sentence('Where do you cross the street near your home?')],
}

/** "Answer the question in a complete sentence." — text features. */
export const featureQs = [
  textQ('How do headings help you understand a text?', 'A heading tells what a part of the text is about.', 'A heading tells you how to spell words.', 'A heading is a picture of a person.'),
  textQ('What does a label tell you?', 'A label tells the name of something in a picture.', 'A label tells the end of the story.', 'A label tells you who wrote the book.'),
  textQ('Why does a text have a glossary?', 'A glossary tells what words mean.', 'A glossary shows a map.', 'A glossary tells a story.'),
  textQ('How do photos help you understand a text?', 'Photos show what real things look like.', 'Photos tell you how to spell words.', 'Photos make the text longer.'),
]
