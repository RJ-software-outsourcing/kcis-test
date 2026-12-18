// Four subjects per topic. Each one has its own job in the bank, so a full
// sentence used in a matching set never turns up again in a choice card.
// Each row gives a statement, question, direction and exclamation in that order.
type Topic = [subjects: string, tell: string, ask: string, doIt: string, feel: string]

export const topics: Topic[] = [
  // Around the house
  ['door|window|gate|box', 'The @ is open.', 'Is the @ open?', 'Please open the @.', 'How heavy this @ is!'],
  ['rug|mat|blanket|towel', 'My @ is wet.', 'Why is the @ wet?', 'Hang up the @.', 'Oh no, my @ is soaked!'],
  ['cup|plate|bowl|glass', 'Your @ is on the table.', 'Where is my @?', 'Wash your @.', 'What a shiny @!'],
  ['sock|shoe|boot|slipper', 'One @ is missing.', 'Who found my @?', 'Look for the other @.', 'Oh, there is my @!'],
  ['book|magazine|comic|map', 'Dad reads the @.', 'Did you see my @?', 'Please pass the @.', 'What a big @!'],
  ['clock|watch|timer|radio', 'The @ is on the shelf.', 'Can you hear the @?', 'Listen to the @.', 'How loud the @ is!'],
  ['pillow|quilt|cushion|sheet', 'I like the blue @.', 'Which @ do you like?', 'Put the @ on the bed.', 'How soft this @ is!'],
  ['chair|stool|bench|desk', 'We made a @.', 'Who made this @?', 'Paint the @ green.', 'What a fine @!'],
  ['toy|puzzle|game|doll', 'This @ is mine.', 'Whose @ is this?', 'Put the @ away.', 'Wow, I love this @!'],
  ['bag|basket|bucket|tub', 'The @ is full.', 'What is in that @?', 'Empty the @.', 'How much this @ can hold!'],

  // At school
  ['pen|pencil|crayon|marker', 'I use a red @.', 'Which @ is yours?', 'Please lend me a @.', 'Oh no, my @ broke!'],
  ['notebook|folder|paper|card', 'My name is on the @.', 'Is your name on the @?', 'Write your name on the @.', 'What a neat @!'],
  ['circle|square|star|heart', 'There is a @ on the board.', 'Who drew the @?', 'Draw a small @.', 'What a perfect @!'],
  ['story|poem|song|play', 'We wrote a @ together.', 'What is the @ about?', 'Read the @ to us.', 'What a funny @!'],
  ['bell|drum|horn|whistle', 'I hear a @.', 'When will we hear the @?', 'Wait for the @.', 'Wow, that @ is loud!'],
  ['paintbrush|ruler|stamp|glue stick', 'I keep a @ in my bag.', 'Do you have a @?', 'Put the @ in the drawer.', 'Oh, I lost my @!'],
  ['sticker|badge|ribbon|medal', 'Mia got a @ today.', 'How did Mia get a @?', 'Show me your @.', 'Hooray, I got a @ too!'],
  ['picture|poster|chart|painting', 'Our @ hangs on the wall.', 'Where should the @ go?', 'Hold the @ up high.', 'How colorful the @ is!'],
  ['word|line|letter|number', 'Ben copied the @.', 'Did you copy the @?', 'Find the last @.', 'Oops, I missed a @!'],
  ['books|blocks|cards|toys', 'We share our @.', 'How many @ do we have?', 'Count the @ with me.', 'What a lot of @!'],

  // In the kitchen
  ['cake|pie|pizza|loaf', 'Mom made a @.', 'Who made the @?', 'Cut the @ in half.', 'What a lovely @!'],
  ['soup|rice|milk|tea', 'The @ is hot.', 'Is the @ too hot?', 'Let the @ cool.', 'Ouch, that @ is hot!'],
  ['apple|orange|peach|pear', 'I packed an extra @.', 'Would you like my @?', 'Wash the @ first.', 'What a juicy @!'],
  ['beans|peas|carrots|grapes', 'There are @ in my bowl.', 'Do you like @?', 'Please pass the @.', 'Yum, these @ are good!'],
  ['bread|cheese|butter|jam', 'We need more @.', 'How much @ is left?', 'Please get some @.', 'Oh dear, we are out of @!'],
  ['spoon|fork|straw|napkin', 'My @ fell down.', 'Where did the @ go?', 'Pick up the @.', 'Oh no, the @ is dirty!'],
  ['cookie|muffin|bun|pancake', 'I saved a @ for you.', 'Who ate the last @?', 'Share the @ with Lee.', 'What a tasty @!'],
  ['juice|water|lemonade|cocoa', 'Sam poured the @.', 'Which cup has @ in it?', 'Pour the @ slowly.', 'Oh no, I spilled the @!'],
  ['pot|pan|tray|lid', 'The @ is clean.', 'Is the @ clean yet?', 'Dry the @ with a cloth.', 'How shiny this @ looks!'],
  ['sandwich|snack|lunch|salad', 'I made my own @.', 'What did you put in your @?', 'Eat your @ at the table.', 'Wow, your @ looks great!'],

  // Animals
  ['cat|dog|rabbit|hamster', 'Our @ is asleep.', 'Is the @ awake?', 'Do not wake the @.', 'How cute the @ looks!'],
  ['duck|goose|swan|frog', 'A @ swims in the pond.', 'Can a @ swim?', 'Look for the @ in the pond.', 'What a noisy @!'],
  ['horse|goat|pony|sheep', 'The @ eats grass.', 'What does the @ eat?', 'Give the @ some water.', 'What a hungry @!'],
  ['butterfly|bee|bird|bat', 'A @ flew past me.', 'Where did the @ fly?', 'Watch the @ fly away.', 'Wow, the @ came back!'],
  ['tiger|lion|bear|wolf', 'We saw a @ at the zoo.', 'Did you see the @?', 'Stay behind the fence near the @.', 'What big teeth the @ has!'],
  ['fish|crab|snail|turtle', 'The @ hides under a rock.', 'Where is the @ hiding?', 'Leave the @ alone.', 'What a tiny @!'],
  ['kitten|puppy|bunny|chick', 'I named my @ Pip.', 'What is your @ called?', 'Be gentle with the @.', 'How sweet your @ is!'],
  ['monkey|panda|koala|squirrel', 'A @ sits in a tree.', 'How did that @ get up there?', 'Point to the @.', 'What a good climber that @ is!'],
  ['penguin|seal|whale|dolphin', 'A @ dives into the water.', 'How deep can a @ dive?', 'Take a photo of the @.', 'What a big splash the @ made!'],
  ['ants|spiders|worms|beetles', 'Some @ live in our yard.', 'How many @ can you see?', 'Watch the @ move.', 'Wow, those @ are tiny!'],

  // Sports and outdoor play
  ['ball|beanbag|ring|frisbee', 'Leo caught the @.', 'Who threw the @?', 'Toss the @ to me.', 'Wow, the @ went so far!'],
  ['bike|scooter|skateboard|sled', 'My @ is new.', 'Where is your @?', 'Bring your @ outside.', 'How fast that @ goes!'],
  ['runner|swimmer|skater|rider', 'The @ is ready.', 'Is the @ ready?', 'Cheer for the @.', 'What a speedy @!'],
  ['red|blue|green|yellow', 'I play on the @ team.', 'Which team wears @?', 'Join the @ team.', 'Hooray, the @ team won!'],
  ['race|game|match|contest', 'The @ starts at noon.', 'When does the @ start?', 'Come to the @ early.', 'What a close finish to the @!'],
  ['hat|cap|helmet|visor', 'My @ fits me.', 'Does your @ fit?', 'Put on your @.', 'What a cool @!'],
  ['kite|balloon|flag|ribbon', 'The @ moves in the wind.', 'Why is the @ moving?', 'Hold on to the @.', 'How high the @ is!'],
  ['swing|slide|bridge|ladder', 'The @ is made of wood.', 'Who is on the @?', 'Wait by the @.', 'What a fun @!'],
  ['team|class|group|family', 'Our @ went first.', 'Which @ goes next?', 'Stay with your @.', 'What a great @ we have!'],
  ['jump|kick|throw|catch', 'That was my first @.', 'Did you see that @?', 'Try one more @.', 'What a great @!'],

  // Nature
  ['rose|sunflower|tulip|daisy', 'A @ grows by the path.', 'What color is the @?', 'Smell the @.', 'What a pretty @!'],
  ['seed|bean|bulb|nut', 'A @ is in the soil.', 'Will this @ grow?', 'Plant the @ here.', 'Wow, my @ has a root!'],
  ['tree|bush|plant|vine', 'The @ has new leaves.', 'Why does the @ need water?', 'Water the @ today.', 'How much the @ has grown!'],
  ['rock|shell|leaf|stone', 'I found a @ by the lake.', 'Where did you find the @?', 'Put the @ back.', 'What a strange @!'],
  ['rain|snow|hail|wind', 'The @ has stopped.', 'When will the @ stop?', 'Watch the @ from inside.', 'Oh, here comes the @ again!'],
  ['sun|moon|star|cloud', 'I can see the @ now.', 'Can you see the @?', 'Paint the @ in your sky.', 'How bright that @ looks!'],
  ['hill|mountain|cliff|tower', 'The @ is far away.', 'How tall is the @?', 'Draw the @ on the map.', 'What a view from the @!'],
  ['river|lake|stream|pond', 'We sat by the @.', 'Where does the path to the @ start?', 'Walk with me to the @.', 'How clear the @ is!'],
  ['flowers|trees|ferns|bushes', 'We planted @ in the yard.', 'Who planted these @?', 'Give the @ room to grow.', 'How lovely these @ are!'],
  ['beach|park|farm|garden', 'My aunt lives near the @.', 'How far is the @?', 'Meet us at the @.', 'What a fun day at the @!'],

  // On the move
  ['bus|train|boat|plane', 'The @ is late.', 'When will the @ come?', 'Wait for the @ with me.', 'At last, here comes the @!'],
  ['truck|car|van|taxi', 'A @ stopped outside.', 'Who is driving the @?', 'Wave to the driver of the @.', 'What a bright red @!'],
  ['zoo|museum|pool|library', 'The @ is closed today.', 'Is the @ open on Sunday?', 'Meet me outside the @.', 'Hooray, the @ is open again!'],
  ['street|road|path|trail', 'This @ leads home.', 'Where does this @ go?', 'Follow this @.', 'What a long @!'],
  ['shop|store|market|mall', 'We walked to the @.', 'Which @ sells hats?', 'Turn left at the @.', 'Oh, that @ is crowded!'],
  ['ticket|passport|key|wallet', 'Dad has my @.', 'Who has the @?', 'Keep your @ safe.', 'Oh no, I forgot my @!'],
  ['tent|cabin|house|tree house', 'Our @ has two rooms.', 'How big is your @?', 'Come inside the @.', 'How cozy the @ is!'],
  ['backpack|suitcase|lunch bag|purse', 'I packed my @.', 'Is your @ packed?', 'Zip up your @.', 'What a heavy @!'],
  ['sign|fountain|statue|clock tower', 'We passed a @.', 'Did we pass a @?', 'Stop by the @.', 'What a huge @!'],
  ['left|right|first floor|top floor', 'The door on the @ is locked.', 'Is the door on the @ locked?', 'Use the door on the @.', 'Oh no, the door on the @ is stuck!'],

  // Music and make-believe
  ['piano|guitar|violin|flute', 'I play the @.', 'Who plays the @?', 'Play the @ for us.', 'How sweet the @ sounds!'],
  ['singer|dancer|clown|magician', 'The @ came on stage.', 'Where is the @ now?', 'Clap for the @.', 'What a clever @!'],
  ['king|queen|prince|princess', 'The @ has a crown.', 'Where is the @ going?', 'Bow to the @.', 'What a grand crown the @ has!'],
  ['dragon|giant|monster|robot', 'In my story a @ can talk.', 'Can your @ talk?', 'Give the @ a name.', 'How funny the @ sounds!'],
  ['mask|wig|cape|costume', 'I wore a @ in the play.', 'Who made your @?', 'Try on this @.', 'What a silly @!'],
  ['song|tune|rhyme|beat', 'I know this @.', 'Do you know this @?', 'Clap along with the @.', 'How I love this @!'],
  ['light|lamp|flashlight|lantern', 'The @ is on.', 'Why is the @ on?', 'Turn off the @.', 'What a bright @!'],
  ['puppet|teddy bear|toy car|toy train', 'I made this @ myself.', 'How did you make the @?', 'Show the @ to your friends.', 'What a wonderful @!'],
  ['castle|fort|palace|tower', 'We built a @ with blocks.', 'What is inside your @?', 'Add a door to the @.', 'Oh no, the @ fell down!'],
  ['dance|trick|step|move', 'I learned a new @.', 'Who taught you that @?', 'Show us the @ again.', 'What an amazing @!'],

  // People and routines
  ['Sam|Kim|Ann|Max', '@ feeds the dog.', 'Does @ feed the dog?', 'Help @ feed the dog.', 'Wow, @ taught the dog a trick!'],
  ['Lily|Ben|Tom|Amy', '@ gets up early.', 'When does @ get up?', 'Please wake @ up.', 'Oh dear, @ is late!'],
  ['Mom|Dad|Grandma|Grandpa', '@ is cooking dinner.', 'What is @ cooking?', 'Help @ in the kitchen.', 'Yum, @ made my favorite meal!'],
  ['Mia|Jo|Ted|Sue', '@ likes to swim.', 'Where does @ swim?', 'Swim next to @.', 'How fast @ can swim!'],
  ['Nick|Ella|Dan|May', '@ is my friend.', 'How old is @?', 'Sit next to @.', 'I am so glad to see @!'],
  ['Anna|Pat|Jay|Lucy', '@ lives next door.', 'Does @ live near us?', 'Take this note to @.', 'What a nice neighbor @ is!'],
  ['Lee|Kay|Ray|Jane', '@ has a pet bird.', 'What kind of bird does @ have?', 'Tell @ about my bird.', 'Wow, the bird can say my name, @!'],
  ['Zoe|Finn|Jake|Kate', 'I saw @ in the hall.', 'Who saw @ today?', 'Please wait for @.', 'Hooray, @ is here!'],
  ['Grace|Beth|Jack|Henry', 'This gift is for @.', 'What did @ get?', 'Hand the gift to @.', 'What a surprise for @!'],
  ['Emma|Ned|Sara|Will', '@ can ride a bike.', 'Can @ ride a bike?', 'Ride slowly with @.', 'How well @ can ride!'],

  // Special days and small surprises
  ['party|picnic|trip|parade', 'The @ is tomorrow.', 'When is the @?', 'Get ready for the @.', 'I am so excited about the @!'],
  ['Monday|Tuesday|Friday|Saturday', 'Our club meets on @.', 'Do we meet on @?', 'Bring your bag on @.', 'Hooray, today is @!'],
  ['spring|summer|fall|winter', 'We visit the farm in @.', 'What do you do in @?', 'Tell me about @.', 'How I love @!'],
  ['two|three|four|five', 'I have @ shells.', 'Do you have @ shells?', 'Give me @ shells, please.', 'Wow, I found @ more shells!'],
  ['pink|purple|green|gold', 'I picked the @ paper.', 'Which box has @ paper?', 'Fold the @ paper.', 'What a lovely shade of @!'],
  ['gift|package|parcel|letter', 'A @ came for me.', 'Who sent this @?', 'Open the @ carefully.', 'What a surprise to get a @!'],
  ['cake|sandcastle|snowman|kite', 'We made a @ together.', 'How long did the @ take to make?', 'Take a picture of the @.', 'What a beautiful @ we made!'],
  ['smile|wave|hug|cheer', 'She gave me a @.', 'Did you get a @ too?', 'Give your friend a @.', 'What a big @!'],
  ['candle|star|flower|heart', 'I put a @ on my card.', 'Where is the @ on my card?', 'Color the @ yellow.', 'How lovely that @ looks!'],
  ['rainbow|waterfall|sunset|shooting star', 'We saw a @ on our trip.', 'Have you ever seen a @?', 'Draw a picture of the @.', 'What a wonderful @!'],
]
