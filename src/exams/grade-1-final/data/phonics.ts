import { defineSection, type ItemInput, type PartInput } from '../../../components/quiz/types'
import { choice, matches, select, write } from '../../grade-1-midterm-1/helpers'

function part(page: number, title: string, items: ItemInput[]): PartInput {
  return { source: 'Phonics p. ' + page, title, items }
}

// A sound prompt has to work even if it is the only item from this page in a mix.
function listen(word: string, letters: string, ...others: string[]) {
  return choice(word.replace(letters, '___'), letters, others, { speak: word, reveal: word })
}

function spell(words: string) {
  return words.split(' ').map(speak => write('Listen and write the whole word.', speak, { speak }))
}

// "Cage" has both letters. Its c is hard and its g is soft.
function softSound(word: string, letter: 'c' | 'g') {
  const softC = letter === 'c'
  const c = 'c sounds like s'
  const g = 'g sounds like j'
  return choice('Which sound and letter go together in this word?', softC ? c : g, [softC ? g : c], {
    speak: word, reveal: word,
    help: {
      term: 'Soft c and soft g',
      definition: 'Sometimes c sounds like the s in sun. Sometimes g sounds like the j in jam.',
      example: 'City starts with /s/. Gem starts with /j/.',
      reason: word === 'cage'
        ? 'Cage starts with /k/, like cat. At the end, the g sounds like the j in jam.'
        : 'At the end of ' + word + ', ' + (softC ? c : g) + '.',
    },
  })
}

const blends = defineSection({
  id: 'blends', title: 'Beginning and ending sounds', group: 'Phonics', emoji: '🥁',
  subtitle: 'Hear two sounds together. Listen for the end of each word, too.',
  parts: [
    part(26, 'Listen. Choose the missing letters at the start.', [
      listen('crab', 'cr', 'cl', 'gr'), listen('flag', 'fl', 'fr', 'sl'),
      listen('drum', 'dr', 'gr', 'tr'), listen('sled', 'sl', 'st', 'gl'),
    ]),
    part(29, 'Listen. Write just the two missing letters at the start.', [
      ['flag', '🇹🇼'], ['crab', '🦀'], ['drum', '🥁'], ['stop', '🛑'],
    ].map(([speak, picture]) => write('___' + speak.slice(2), speak.slice(0, 2), { speak, picture }))),
    part(27, 'Listen and choose the word you hear.', [
      ['fox', 'fog', 'box'], ['ax', 'at', 'ox'], ['box', 'boss', 'fox'],
      ['six', 'sit', 'mix'], ['wax', 'wag', 'tax'], ['ox', 'on', 'ax'],
    ].map(([word, a, b]) => choice('Which word did you hear?', word, [a, b], { speak: word }))),
    part(29, 'Listen and write.', spell('box fix fox six')),
    part(42, 'Listen. Which word ends with the same two sounds?', [
      choice('Find the same ending sounds.', 'stamp', ['tent', 'mask'], { speak: 'lamp' }),
      choice('Find the same ending sounds.', 'left', ['belt', 'best'], { speak: 'gift' }),
    ]),
    part(42, 'Listen for the two sounds at the end. Choose the missing letters.', [
      listen('tent', 'nt', 'nd', 'st'), listen('mask', 'sk', 'st', 'sp'), listen('nest', 'st', 'nt', 'sk'),
    ]),
    part(42, 'Write a sentence for each ending.', [
      write('Use a word ending in nt.', 'Example: We put up a tent.', { lines: 2 }),
      write('Use a word ending in sk.', 'Example: I wear a mask.', { lines: 2 }),
      write('Use a word ending in st.', 'Example: The bird builds a nest.', { lines: 2 }),
    ]),
    part(45, 'Listen. Which two letters spell the last two sounds?', [
      ['fast', 'help', 'mask', 'and'], ['felt', 'hunt', 'nest', 'stamp'],
      ['belt', 'gift', 'land', 'ask'], ['went', 'best', 'held', 'left'], ['pond', 'ramp', 'rest', 'lift'],
    ].map(words => ({
      kind: 'multi', options: [...new Set(words.map(w => w.slice(-2)))].sort(),
      rows: words.map(speak => ({ speak, answer: speak.slice(-2) })),
    }))),
    {
      source: 'IT quiz', title: 'Tap the speaker. Choose the letters you hear.',
      items: [listen('drum', 'dr', 'gr', 'br'), listen('fish', 'sh', 'th', 'ck'),
        listen('this', 'th', 'sh', 'ch'), listen('stop', 'st', 'sl', 'sp')],
    },
    {
      source: 'IT quiz', title: 'Listen. Pick a word with the same sound or sounds.',
      items: [
        choice('Which word starts with the same two sounds?', 'cliff', ['chart', 'comb'], { speak: 'climb' }),
        choice('Listen to the last sound. Which word starts with that sound?', 'sheep', ['crust', 'bruise'], { speak: 'brush' }),
      ],
    },
    {
      title: 'Read each line. Tap all the words that fit.',
      items: [
        select('Find words that start with two consonant sounds.', 'Brad can spot a green frog.', ['Brad', 'spot', 'green', 'frog']),
        select('Find words that end in the /ks/ sound.', 'Rex put a red fox in a box.', ['Rex', 'fox', 'box']),
        select('Find words that end with the same two sounds as pond.', 'hand hunt sand nest bend', ['hand', 'sand', 'bend']),
      ],
    },
    { title: 'Listen and spell each word.', items: spell('trip snap clap lamp gift mix') },
    part(26, 'Listen. Write the word you hear.', spell('crab flag drum sled')),
    {
      title: 'Listen to the end. Choose the missing letter.',
      items: [
        listen('mix', 'x', 's', 'k'), listen('fox', 'x', 's', 'k'),
        listen('wax', 'x', 's', 'k'), listen('six', 'x', 's', 'k'),
        listen('bus', 's', 'k', 'x'), listen('milk', 'k', 'x', 's'),
      ],
    },
    {
      title: 'Listen to the first two sounds. Which word starts the same way?',
      items: [
        choice('Pick the same beginning.', 'frog', ['flag', 'fog'], { speak: 'fruit' }),
        choice('Pick the same beginning.', 'clap', ['cap', 'crab'], { speak: 'clock' }),
        choice('Pick the same beginning.', 'slow', ['snow', 'stop'], { speak: 'sled' }),
        choice('Pick the same beginning.', 'tree', ['top', 'tent'], { speak: 'truck' }),
      ],
    },
  ],
})

const teams = defineSection({
  id: 'teams', title: 'Two letters, one sound', group: 'Phonics', emoji: '🐟',
  subtitle: 'Listen for sh, th and ck.',
  parts: [
    part(30, 'Listen. Choose the missing letters.', [
      listen('shed', 'sh', 'th'), listen('path', 'th', 'sh'), listen('shop', 'sh', 'th'),
      listen('bath', 'th', 'sh'), listen('dish', 'sh', 'th'), listen('thin', 'th', 'sh'),
      listen('then', 'th', 'sh'), listen('shell', 'sh', 'th'),
    ]),
    part(33, 'Look at the picture and listen. Choose the letters you hear together.', [
      ['fish', '🐟'], ['throw', '🤾'], ['shell', '🐚'], ['bath', '🛁'],
    ].map(([word, picture]) => {
      const sh = word.includes('sh')
      return choice('Which letter team do you hear?', sh ? 'sh' : 'th', [sh ? 'th' : 'sh'],
        { speak: word, picture, reveal: word })
    })),
    part(34, 'Listen to each word. Which spelling is right?', [
      ['sock', 'sack', 'sat'], ['rock', 'rip', 'rag'], ['clock', 'clap', 'clip'], ['lock', 'lick', 'lit'],
      ['block', 'black', 'back'], ['black', 'back', 'block'], ['duck', 'dust', 'dock'],
    ].map(([word, ...others]) => choice('Pick the word you hear.', word, others, { speak: word }))),
    part(37, 'Listen and write the word.', spell('black lock sock duck')),
    {
      title: 'Read each clue. Tap every word with that sound.',
      items: [
        select('Say ship. Find its first sound at the start or end of a word.', 'shop thin fish bath shell', ['shop', 'fish', 'shell']),
        select('Find words that end with the same sound as duck.', 'neck path sock book pick dish', ['neck', 'sock', 'book', 'pick']),
        select('Say thin. Find its first sound at the start or end of a word.', 'thick shed path moth wish', ['thick', 'path', 'moth']),
      ],
    },
    { title: 'Tap to listen. Write each word.', items: spell('shop path dish thin rock neck') },
    part(33, 'Listen and write the whole word.', spell('shell fish bath throw')),
  ],
})

function ending(words: string, suffix: string): ItemInput[] {
  return words.split(' ').map(word =>
    write('Add -' + suffix + ' to ' + word + '. Write the whole word.', word + suffix))
}

const endings = defineSection({
  id: 'endings', title: 'Word endings', group: 'Phonics', emoji: '🐈',
  subtitle: 'One or more, action words and the sounds of final s.',
  parts: [
    part(31, 'Write each action word with its new ending.', ending('tell yell wash lick kick sell', 'ing')),
    part(33, 'Add the ending to each action word.', ending('brush help look pack', 'ing')),
    part(35, 'Look and count. Pick the word that names the picture.', [
      ['🐈', 'cat'], ['🐕🐕', 'dogs'], ['🎩🎩🎩', 'hats'], ['🛏️🛏️', 'beds'], ['🐛🐛', 'bugs'], ['🗺️', 'map'],
    ].map(([picture, word]) => choice('One or more?', word,
      [word.endsWith('s') ? word.slice(0, -1) : word + 's'], { picture }))),
    part(35, 'Make a sentence.', [write('Write a sentence with pets.', 'Example: My pets like to play.', { lines: 2 })]),
    part(37, 'Make each noun mean more than one.', ending('cat bug bed can', 's')),
    part(37, 'Listen to the very last sound. Is it /s/ or /z/?', [
      {
        kind: 'multi', options: ['/s/', '/z/'], rows: [
          { speak: 'cats', answer: '/s/' }, { speak: 'bugs', answer: '/z/' },
          { speak: 'beds', answer: '/z/' }, { speak: 'cans', answer: '/z/' },
        ],
        help: {
          term: 'The sound of final s',
          definition: 'Say just the last sound. Touch your throat. A buzz means /z/. No buzz means /s/.',
          example: 'Say “cups” and listen for a hiss. Say “pens” and feel the buzz.',
          reason: 'In “cats” you hear a hiss after /t/. In “bugs,” “beds” and “cans,” the last sound buzzes.',
        },
      },
    ]),
    part(43, 'Write the action word that goes with he or she.', ending('sit nap mop get stop run hit jump', 's')),
    part(43, 'Start your sentence with He, She or a name.', [
      ['stop', 'She stops at the gate.'], ['run', 'Ben runs fast.'],
      ['hit', 'He hits the ball.'], ['jump', 'May jumps over a log.'],
    ].map(([word, example]) => write('Add -s to ' + word + '. Write a sentence with the new word.',
      'Example: ' + example, { lines: 2 }))),
    {
      title: 'Pick the word that fits the sentence.',
      items: [
        choice('The cat ___ on the mat every day.', 'sits', ['sit', 'sitting']),
        choice('Look! The pups are ___ the ball.', 'kicking', ['kicks', 'kick']),
        choice('The boy ___ to school each day.', 'runs', ['run', 'running']),
        choice('The girls ___ over the log every day.', 'jump', ['jumps', 'jumping']),
        choice('Dad is ___ his teeth now.', 'brushing', ['brush', 'brushes']),
      ],
    },
    {
      title: 'Listen to the last sound.',
      items: [
        ['hats', '/s/'], ['dogs', '/z/'], ['bags', '/z/'],
        ['cups', '/s/'], ['hops', '/s/'], ['runs', '/z/'],
      ].map(([speak, sound]) =>
        choice('Which sound comes last?', sound, [sound === '/z/' ? '/s/' : '/z/'], { speak })),
    },
  ],
})

const vowels = defineSection({
  id: 'vowels', title: 'Vowels and soft sounds', group: 'Phonics', emoji: '🪁',
  subtitle: 'Long a, long i, the sound in ball and soft c and g.',
  parts: [
    part(38, 'Tap to listen. Which word do you hear?', [
      ['lake', 'like', 'late'], ['cake', 'cape', 'cat'], ['grape', 'grab', 'grade'],
      ['cape', 'cap', 'cave'], ['tape', 'tap', 'take'], ['gate', 'get', 'game'],
      ['skate', 'skit', 'snake'], ['rake', 'rock', 'race'], ['plate', 'plant', 'plane'],
      ['bake', 'back', 'base'],
    ].map(([word, ...others]) => choice('Pick the word.', word, others, { speak: word }))),
    part(38, 'Listen and spell.', spell('lake cake grape cape tape gate skate rake plate')),
    part(41, 'Listen. Choose the word you hear.', [
      ['bake', 'back', 'cake'], ['lake', 'late', 'like'], ['grapes', 'grabs', 'gray'], ['plate', 'plane', 'plant'],
    ].map(([word, ...others]) => choice('Which word did you hear?', word, others, { speak: word }))),
    part(41, 'Listen to the word. Which letters complete it?', [
      {
        ...listen('ball', 'al', 'aw', 'o'), picture: '⚽',
        help: {
          term: 'Same sound, different words',
          definition: 'Two words can sound the same. The picture tells you which one to spell.',
          example: 'You can see with your eyes. A fish lives in the sea.',
          reason: 'You can kick a ball. It ends in all. The word bawl means to cry loudly.',
        },
      },
      {
        ...listen('saw', 'aw', 'al', 'ay'), picture: '🪚',
        help: {
          term: 'Vowel teams',
          definition: 'Two letters can work together to spell one vowel sound.',
          example: 'Say “day” and “paw.” Listen to the different sounds at the end.',
          reason: 'A saw cuts wood. Saw and paw rhyme. Both end in aw.',
        },
      },
      listen('small', 'al', 'aw', 'il'), listen('talk', 'al', 'aw', 'ee'),
    ]),
    part(39, 'Choose the word that fits.', [
      choice('The boy can bounce a ___.', 'ball', ['wall']),
      choice('A ___ can fly high in the sky.', 'hawk', ['paw']),
      choice('My dog has one white ___.', 'paw', ['saw']),
      choice('I ___ the girl wave at me yesterday.', 'saw', ['paw']),
      choice('The dog can fit in my hat. It is ___.', 'small', ['tall']),
      choice('We went to the ___ to buy shoes.', 'mall', ['wall']),
      choice('I use a pen to ___ a picture.', 'draw', ['claw']),
    ]),
    part(46, 'Listen carefully. Pick the word you hear.', [
      ['kite', 'kit'], ['pin', 'pine'], ['line', 'lid'], ['six', 'side'], ['mice', 'mitt'],
      ['bike', 'bit'], ['dime', 'dim'], ['pig', 'pike'], ['slide', 'slid'],
    ].map(([word, other]) => choice('Pick the word.', word, [other], { speak: word }))),
    part(47, 'Listen. Which sound does the letter make?', [
      ...['rice', 'cat', 'mice', 'face'].map(word => choice('What sound does c make?', word === 'cat' ? '/k/' : '/s/',
        [word === 'cat' ? '/s/' : '/k/'], { speak: word, reveal: word })),
      ...['bug', 'cage', 'stage'].map(word => choice('What sound does g make?', word === 'bug' ? '/g/' : '/j/',
        [word === 'bug' ? '/j/' : '/g/'], { speak: word, reveal: word })),
    ]),
    part(49, 'Listen. Write the word or choose its sound.', [
      ...spell('bike hive smile slide'),
      softSound('cage', 'g'), softSound('face', 'c'), softSound('mice', 'c'), softSound('stage', 'g'),
    ]),
    {
      title: 'Listen. What vowel sound do you hear?',
      items: [['cape', 'long a'], ['kite', 'long i'], ['skate', 'long a'], ['paw', 'as in ball'],
        ['smile', 'long i'], ['hawk', 'as in ball']].map(([speak, answer]) =>
        choice('Pick the vowel sound.', answer, ['long a', 'long i', 'as in ball'].filter(x => x !== answer), { speak })),
    },
    {
      title: 'Read the words. Tap all the ones that fit.',
      items: [
        select('Find long a.', 'hat grape skate tap gate', ['grape', 'skate', 'gate']),
        select('Find long i.', 'bike pin fin smile time', ['bike', 'smile', 'time']),
        select('Find soft c, as in city.', 'cat rice cup mice face', ['rice', 'mice', 'face']),
        select('Find soft g, as in gem.', 'gate cage stage gum', ['cage', 'stage']),
      ],
    },
    part(49, 'Say the words. Tap the one with long i, as in time.', [
      choice('Which word has long i?', 'bike', ['bat', 'bread']),
      choice('Which word has long i?', 'hive', ['pig', 'hill']),
      choice('Which word has long i?', 'smile', ['sheep', 'sit']),
      choice('Which word has long i?', 'slide', ['socks', 'sink']),
    ]),
  ],
})

function fill(page: number, rows: [string, string, string][]) {
  return part(page, 'Choose the word that completes each sentence.',
    rows.map(([prompt, answer, other]) => choice(prompt, answer, [other])))
}

const sight = defineSection({
  id: 'sight', title: 'Words to Know', group: 'Words to Know', emoji: '📖',
  subtitle: 'Read a sentence and find the missing word.',
  parts: [
    fill(28, [
      ['I gave a card to ___ sister.', 'my', 'saw'], ['Logan ___ a rainbow today.', 'saw', 'come'],
      ['The ___ bird ate a worm.', 'little', 'help'], ['Can I ___ you?', 'help', 'my'],
      ['Let’s wait for Emma to ___ over.', 'come', 'little'],
    ]),
    part(32, 'Match the two parts to make a sentence.', matches({
      'Kate goes': 'to the beach.', 'She brings her pail and': 'a shovel too.',
      'She will make': 'a sandcastle.', 'All of her friends': 'will help.',
    }).map(item => ({ ...item, sentences: true }))),
    fill(32, [
      ['Kate ___ to the beach every week.', 'goes', 'make'],
      ['Kate takes ___ pail to the beach.', 'her', 'too'],
      ['She brings a shovel, ___.', 'too', 'all'],
      ['She will ___ a sandcastle.', 'make', 'goes'],
      ['___ of Kate’s friends will help.', 'All', 'Her'],
    ]),
    fill(36, [
      ['___ has a new pet.', 'She', 'Take'], ['A frog can ___ very far in one leap.', 'jump', 'what'],
      ['A goldfish cannot ___ or run.', 'walk', 'what'], ['Hannah will ___ her pet home.', 'take', 'what'],
      ['___ is her new pet?', 'What', 'Take'],
    ]),
    fill(40, [
      ['Ethan and Jacob will ___ in a bike race.', 'ride', 'four'],
      ['Would you share ___ of the snack?', 'part', 'ride'],
      ['Many animals have ___ legs.', 'four', 'ride'],
      ['We could play at ___ house or my house.', 'your', 'part'],
      ['Two girls join three more. Now ___ girls will play basketball.', 'five', 'four'],
    ]),
    fill(44, [
      ['Sophia’s pet bird is ___.', 'blue', 'use'], ['It sips water ___ a cup.', 'from', 'think'],
      ['Can the bird ___ its feet to eat?', 'use', 'from'], ['___ bird is funny.', 'This', 'From'],
      ['I ___ Sophia has a great pet.', 'think', 'this'],
    ]),
    fill(48, [
      ['We walk ___ the classroom.', 'into', 'after'], ['Do you ___ the teacher’s name?', 'know', 'after'],
      ['There are ___ desks and chairs.', 'many', 'know'], ['We ___ have our books!', 'don’t', 'into'],
      ['We can play ___ we eat lunch.', 'after', 'know'],
    ]),
    {
      title: 'Find the missing word.',
      items: [
        choice('Dad, can you ___ me tie this knot?', 'help', ['little', 'my']),
        choice('I keep ___ lunch in a bag.', 'my', ['come', 'saw']),
        choice('The bus ___ to school each day.', 'goes', ['make', 'all']),
        choice('We ___ a tower with blocks.', 'make', ['goes', 'too']),
        choice('Kim lost ___ hat.', 'her', ['all', 'too']),
        choice('I like pears. Kim does ___.', 'too', ['goes', 'make']),
        choice('We ate ___ the grapes. The bowl is empty.', 'all', ['too', 'goes']),
      ],
    },
    part(44, 'Fill in the missing vowels to finish the word.', [
      choice('The sky is bl___.', 'ue', ['oo', 'ea']),
      choice('I got a letter fr___m my friend.', 'o', ['u', 'a']),
      choice('May I ___se your pencil?', 'u', ['a', 'i']),
      choice('Th___s is my desk.', 'i', ['e', 'a']),
      choice('I th___nk it will rain.', 'i', ['a', 'o']),
    ]),
    {
      title: 'Read the clues. Pick the missing word.',
      items: [
        choice('We have three red kites and one green kite. We have ___ kites in all.', 'four', ['five', 'your']),
        choice('I have two red balls and three blue ones. I have ___ balls in all.', 'five', ['four', 'part']),
        choice('I can ___ my bike to the park.', 'ride', ['from', 'what']),
        choice('I ate only ___ of my lunch. The rest is in my bag.', 'part', ['all', 'too']),
        choice('You left ___ coat on the chair. Please get it.', 'your', ['after', 'think']),
        choice('The bird flew ___ the open box. Now it is inside.', 'into', ['from', 'after']),
        choice('I ___ like peas. I never eat them.', 'don’t', ['into', 'many']),
        choice('I ___ the answer. It is ten!', 'know', ['many', 'after']),
        choice('How ___ books did you read?', 'many', ['into', 'know']),
        choice('We wash our hands before we eat and again ___ we eat.', 'after', ['know', 'into']),
      ],
    },
    {
      title: 'Which word makes sense in the sentence?',
      items: [
        choice('Yesterday I ___ a frog by the pond.', 'saw', ['come', 'goes']),
        choice('Please ___ over here and sit by me.', 'come', ['saw', 'her']),
        choice('The ___ mouse can fit in my hand.', 'little', ['many', 'help']),
        choice('Mia is my sister. ___ likes to sing.', 'She', ['What', 'This']),
        choice('The rabbit can ___ over the log.', 'jump', ['blue', 'think']),
        choice('It may rain. Please ___ your umbrella with you.', 'take', ['after', 'goes']),
        choice('We go to school on foot. We ___ to school.', 'walk', ['know', 'use']),
        choice('___ is in your bag?', 'What', ['She', 'Many']),
        choice('I ___ a pencil to write my name.', 'use', ['blue', 'into']),
        choice('The sky is bright ___ today.', 'blue', ['this', 'what']),
        choice('The letter is ___ my grandma.', 'from', ['many', 'know']),
        choice('___ is my lunch box. That one is yours.', 'This', ['All', 'Your']),
        choice('I ___ our team will win.', 'think', ['from', 'many']),
      ],
    },
    part(32, 'Read the sentences. Tap all five Words to Know.', [
      select('Find all, her, too, goes and make.',
        'Kate goes to the beach. She brings her pail and a shovel too. She will make a sandcastle. All of the children will help.',
        ['goes', 'her', 'too', 'make', 'All']),
    ]),
  ],
})

export const phonics = [blends, teams, endings, vowels, sight]
