interface Language {
  pictures: [word: string, description: string][]
  meanings: Record<string, string>
  box: string[]
  gaps: [sentence: string, word: string][]
  starters: string[]
  example: string
  target: string
  scenes: [description: string, correct: string, other: string, wrongPicture: string][]
  plan: [string, string, string]
  questions: [word: string, other: string, question: string, reply: string, clue: string][]
  feelings: [subject: string, example: string][]
  commands: [situation: string, example: string][]
  comic: {
    title: string
    cast: [string, string]
    lines: string[]
    tell: [string, string]
    ask: [string, string]
    reply: string
  }
}

export const language: Language[] = [
  {
    pictures: [['den', 'A bear’s rocky home'], ['shoes', 'A pair of sneakers'], ['eat', 'A boy bites an apple'], ['points', 'A girl shows a star with her finger']],
    meanings: { chill: 'A cold feeling', both: 'The two together', blend: 'To look like what is around you', should: 'A word for what is right to do' },
    box: ['summer', 'dig', 'through', 'help', 'big', 'race'],
    gaps: [
      ['We ran ___ the open gate.', 'through'],
      ['Can you ___ me lift this box?', 'help'],
      ['The hottest season is ___.', 'summer'],
      ['The dog can ___ a hole.', 'dig'],
    ],
    starters: ['need (v.)', 'brown (adj.)', 'winter (n.)'],
    example: 'I need a pencil.',
    target: 'declarative',
    scenes: [
      ['A kite in the air', 'The boy flies a kite.', 'How high can it go?', 'The boy flies a plane.'],
      ['A girl in a helmet', 'She rides a bike.', 'What a nice bike!', 'She rides a horse.'],
      ['A ball on the grass', 'He kicks the ball.', 'Kick the ball.', 'He catches the ball.'],
      ['A boy on the water', 'He rows a boat.', 'Is he in a boat?', 'He swims in the lake.'],
    ],
    plan: ['A Class Trip', 'Ben is going on a trip with his class. He asks his teacher about their day.', 'A bus at the zoo'],
    questions: [
      ['Where', 'Who', 'will we go?', 'We will go to the zoo.', 'to the zoo'],
      ['How', 'What', 'will we get there?', 'We will go by bus.', 'by bus'],
      ['Who', 'Where', 'will sit with me?', 'Sam will sit with you.', 'Sam'],
      ['What', 'How', 'will we see?', 'We will see giraffes.', 'giraffes'],
    ],
    feelings: [['the ice cream', 'What a big ice cream cone!'], ['the fireworks', 'Those lights are so bright!']],
    commands: [['The flowers need water.', 'Please water the flowers.'], ['The pool deck is slippery.', 'Don’t run by the pool.']],
    comic: {
      title: 'A Day in the Sand', cast: ['Amy', 'Jay'],
      lines: ['We are at the beach!', 'Let’s build a castle.', 'Fill your bucket.', 'I have lots of sand.', 'What does our castle look like?'],
      tell: ['Our castle', 'Our castle has two flags.'], ask: ['What', 'What did you find?'], reply: 'I found a shell.',
    },
  },
  {
    pictures: [['burrow', 'A rabbit in a hole under the grass'], ['race', 'Runners at a finish line'], ['sleep', 'A boy rests in bed'], ['summer', 'Hot sun at the beach']],
    meanings: { new: 'The opposite of old', dig: 'To make a hole in the ground', fast: 'Quick', coat: 'Fur that keeps an animal warm' },
    box: ['both', 'spring', 'shoes', 'what', 'eat', 'den'],
    gaps: [
      ['A bear rests in its ___.', 'den'],
      ['We wear ___ on our feet.', 'shoes'],
      ['Rabbits like to ___ carrots.', 'eat'],
      ['The season after winter is ___.', 'spring'],
    ],
    starters: ['help (v.)', 'small (adj.)', 'dirt (n.)'],
    example: 'The ant is small.',
    target: 'interrogative',
    scenes: [
      ['An apple tree', 'Is she picking an apple?', 'She picks an apple.', 'Is she riding a pony?'],
      ['A boy on a farm', 'Who is on the tractor?', 'Look at the tractor.', 'Who is on the train?'],
      ['Two farm birds', 'Is he feeding the hens?', 'He feeds the hens.', 'Is he milking a cow?'],
      ['A girl with an animal', 'Is she petting a lamb?', 'How soft the lamb is!', 'Is she brushing a dog?'],
    ],
    plan: ['A Visit to the Farm', 'May will spend a day on a farm. She asks Mom about the trip.', 'A girl visits a farm'],
    questions: [
      ['Who', 'What', 'will meet me?', 'Uncle Ted will meet you.', 'Uncle Ted'],
      ['What', 'Where', 'can I feed?', 'You can feed the ducks.', 'the ducks'],
      ['Where', 'How', 'do the cows sleep?', 'They sleep in the barn.', 'in the barn'],
      ['How', 'Who', 'can I get home?', 'You can go home by car.', 'by car'],
    ],
    feelings: [['the pumpkin', 'That pumpkin is huge!'], ['the rainbow', 'What a pretty rainbow!']],
    commands: [['Keep the cold air out.', 'Please close the door.'], ['Protect the flowers.', 'Don’t step on the flowers.']],
    comic: {
      title: 'A Boat for the Pond', cast: ['Kim', 'Leo'],
      lines: ['I have some paper.', 'Let’s make a boat!', 'Fold this part up.', 'Now it is ready.', 'Where is our boat now?'],
      tell: ['The boat', 'The boat is on the pond.'], ask: ['What', 'What is next to it?'], reply: 'A duck is next to it.',
    },
  },
  {
    pictures: [['dig', 'A boy makes a hole with a shovel'], ['winter', 'A snowman beside a snowy tree'], ['small', 'A tiny mouse next to an elephant'], ['help', 'A boy shares a heavy load']],
    meanings: { icy: 'Covered with ice', maybe: 'A word to use when you are not sure', bigger: 'Larger than something else', through: 'In one side and out the other' },
    box: ['need', 'brown', 'fast', 'race', 'points', 'sleep'],
    gaps: [
      ['She ___ at the moon with one finger.', 'points'],
      ['Milk chocolate is usually ___.', 'brown'],
      ['All plants ___ water to grow.', 'need'],
      ['The first runner to finish wins the ___.', 'race'],
    ],
    starters: ['big (adj.)', 'eat (v.)', 'summer (n.)'],
    example: 'We eat lunch at noon.',
    target: 'imperative',
    scenes: [
      ['A painting on an easel', 'Paint the sun.', 'The boy paints the sun.', 'Paint a fish.'],
      ['A girl with scissors', 'Cut the paper.', 'Is she cutting paper?', 'Cut the ribbon.'],
      ['Two builders', 'Build a tower with blocks.', 'What a high tower!', 'Build a sandcastle.'],
      ['A child with a book', 'Read the book.', 'He reads a book.', 'Wash the dishes.'],
    ],
    plan: ['Art Club', 'Sam wants to make a card. He asks his friend Mia about art club.', 'Crayons and brushes'],
    questions: [
      ['What', 'Who', 'should I bring?', 'Bring some crayons.', 'some crayons'],
      ['Where', 'What', 'do we meet?', 'We meet in the art room.', 'in the art room'],
      ['How', 'Where', 'do I make green?', 'Mix blue and yellow.', 'Mix blue and yellow'],
      ['Who', 'How', 'can help me?', 'Miss Lee can help you.', 'Miss Lee'],
    ],
    feelings: [['the dinosaur bones', 'Those teeth are so big!'], ['the puppies', 'How cute the puppies are!']],
    commands: [['Keep the park clean.', 'Please put the paper in the bin.'], ['The chair may tip over.', 'Don’t stand on the chair.']],
    comic: {
      title: 'The Lost Kitten', cast: ['Liz', 'Dan'],
      lines: ['This kitten looks lost.', 'It has a tag.', 'The tag gives its address!', 'Let’s take it home.', 'Where is the kitten going?'],
      tell: ['The kitten', 'The kitten is going home.'], ask: ['Who', 'Who owns the kitten?'], reply: 'Mrs. Bell owns the kitten.',
    },
  },
  {
    pictures: [['icy', 'A frozen road with icicles'], ['dirt', 'A pile of soil'], ['through', 'A child goes in one end of a tunnel and out the other'], ['spring', 'New flowers and butterflies']],
    meanings: { need: 'Must have', den: 'A wild animal’s home', points: 'Shows where with a finger', superfast: 'Very, very quick' },
    box: ['should', 'burrow', 'shoes', 'bigger', 'winter', 'blend'],
    gaps: [
      ['An elephant is ___ than a mouse.', 'bigger'],
      ['A white hare can ___ in with snow.', 'blend'],
      ['The coldest season is ___.', 'winter'],
      ['You ___ say sorry if you hurt a friend.', 'should'],
    ],
    starters: ['new (adj.)', 'dig (v.)', 'race (n.)'],
    example: 'My new bag is red.',
    target: 'exclamatory',
    scenes: [
      ['A girl with two sticks', 'What a loud drum!', 'She plays a drum.', 'What a loud horn!'],
      ['A boy at the keys', 'What a big piano!', 'Is that a piano?', 'What a big guitar!'],
      ['A singer with a microphone', 'She sings so well!', 'Sing a song.', 'She skates so well!'],
      ['A boy on a stage', 'What a great dancer!', 'The boy dances.', 'What a great swimmer!'],
    ],
    plan: ['Our School Show', 'It is the day of the show. Ella asks her teacher about the stage and the music.', 'A stage with curtains'],
    questions: [
      ['How', 'Where', 'can I sing more loudly?', 'Use a microphone.', 'Use a microphone'],
      ['Who', 'Where', 'will play the drums?', 'Jack will play the drums.', 'Jack'],
      ['What', 'How', 'will we sing?', 'We will sing a song about rain.', 'a song about rain'],
      ['Where', 'Who', 'will our parents sit?', 'They will sit in the front row.', 'in the front row'],
    ],
    feelings: [['the ride', 'This ride is so much fun!'], ['the cake', 'What a lovely cake!']],
    commands: [['Get ready to run.', 'Please tie your shoes.'], ['Draw on paper instead.', 'Don’t draw on the wall.']],
    comic: {
      title: 'Back on the Road', cast: ['Sue', 'Max'],
      lines: ['My car is broken.', 'A wheel came off.', 'Can you find it?', 'Here it is!', 'What are you doing now?'],
      tell: ['I am', 'I am fixing the car.'], ask: ['How', 'How fast does it go?'], reply: 'It goes very fast now!',
    },
  },
  {
    pictures: [['chill', 'A child shivers in a scarf'], ['running', 'A boy moves quickly on foot'], ['coat', 'A sheep with thick wool'], ['snowfalls', 'Flakes coming down from the sky']],
    meanings: { shoes: 'Things you wear on your feet', big: 'Large', help: 'To make a job easier for someone', brown: 'The color of milk chocolate' },
    box: ['both', 'sleep', 'small', 'new', 'dig', 'summer'],
    gaps: [
      ['My socks are too ___ for my big feet.', 'small'],
      ['I close my eyes and go to ___.', 'sleep'],
      ['I have two hands. I wash ___ of them.', 'both'],
      ['This book is not old. It is ___.', 'new'],
    ],
    starters: ['fast (adj.)', 'blend (v.)', 'spring (n.)'],
    example: 'A fast train goes by.',
    target: 'declarative',
    scenes: [
      ['A boy with a rolling pin', 'He rolls the dough.', 'Roll the dough.', 'He cuts the bread.'],
      ['A girl with a pitcher', 'She fills a glass.', 'What a big glass!', 'She fills a bowl.'],
      ['At the sink', 'He washes a plate.', 'Is the plate clean?', 'He washes a cup.'],
      ['Before dinner', 'She sets the table.', 'Set the table.', 'She sweeps the floor.'],
    ],
    plan: ['Cooking Together', 'Luca is in a cooking class. He asks the cook how to make a snack.', 'Two young cooks'],
    questions: [
      ['Where', 'How', 'are the eggs?', 'The eggs are in the fridge.', 'in the fridge'],
      ['What', 'Who', 'will we make?', 'We will make pancakes.', 'pancakes'],
      ['Who', 'What', 'will pour the milk?', 'Olive will pour the milk.', 'Olive'],
      ['How', 'Where', 'can I mix it all?', 'Mix it with a spoon.', 'with a spoon'],
    ],
    feelings: [['the whale', 'That whale jumped so high!'], ['the snowman', 'What a tall snowman!']],
    commands: [['Keep your teeth clean.', 'Please brush your teeth.'], ['Wait for your turn.', 'Don’t grab the toy.']],
    comic: {
      title: 'Tiny Picnic Guests', cast: ['Eva', 'Tim'],
      lines: ['Let’s open the basket.', 'I am hungry!', 'Ants are coming!', 'Let’s move our lunch.', 'Where can we put the food?'],
      tell: ['We can', 'We can put it on the table.'], ask: ['What', 'What are you eating?'], reply: 'I am eating a sandwich.',
    },
  },
]
