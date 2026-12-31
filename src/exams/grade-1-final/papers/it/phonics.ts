type Pick = [prompt: string, correct: string, other: string, distractor: string]
interface Sounds {
  missing: [say: string, blank: string, correct: string, other: string, distractor: string][]
  compare: [say: string, ...Pick][]
  endings: [Pick, Pick]
  spell: [string, string]
  sight: Pick[]
}

const vowel = 'Which word has the same vowel sound?'
const start = 'Which word starts with the same sound?'
const end = 'Which word ends with the same sound?'

export const sounds: Sounds[] = [
  {
    missing: [
      ['grin', '___in', 'gr', 'br', 'sp'], ['hand', 'ha___', 'nd', 'mp', 'nt'],
      ['wish', 'wi___', 'sh', 'ng', 'th'], ['box', 'bo___', 'x', 'st', 'nd'],
    ],
    compare: [
      ['lake', vowel, 'tape', 'tap', 'tip'], ['time', vowel, 'ride', 'rim', 'red'],
      ['ball', vowel, 'tall', 'bag', 'bell'], ['city', start, 'sun', 'cat', 'jam'],
    ],
    endings: [
      ['Two ___ sit together.', 'dogs', 'dog', 'puppy'],
      ['She is ___ rope now.', 'jumping', 'jumps', 'jump'],
    ],
    spell: ['cake', 'kite'],
    sight: [
      ['Can you ___ me open this jar?', 'help', 'saw', 'little'],
      ['The train ___ past our house.', 'goes', 'go', 'make'],
      ['Can a rabbit ___ over a log?', 'jump', 'what', 'she'],
      ['Two and two make ___.', 'four', 'five', 'part'],
      ['I got a card ___ my aunt.', 'from', 'use', 'this'],
      ['Do you ___ the way home?', 'know', 'many', 'after'],
    ],
  },
  {
    missing: [
      ['duck', 'du___', 'ck', 'st', 'mp'], ['clap', '___ap', 'cl', 'fl', 'tr'],
      ['thick', '___ick', 'th', 'sh', 'st'], ['lamp', 'la___', 'mp', 'nd', 'st'],
    ],
    compare: [
      ['fall', vowel, 'wall', 'fill', 'fell'], ['gem', start, 'jet', 'go', 'sad'],
      ['nose', end, 'pens', 'cups', 'cap'], ['black', 'Which word starts with the same two sounds?', 'block', 'book', 'lake'],
    ],
    endings: [
      ['Three ___ have long tails.', 'cats', 'cat', 'kitten'],
      ['Every day, Max ___ the ball.', 'kicks', 'kick', 'kicking'],
    ],
    spell: ['rake', 'bike'],
    sight: [
      ['Yesterday I ___ a red bird.', 'saw', 'see', 'come'],
      ['I can ___ a paper boat.', 'make', 'goes', 'all'],
      ['Please ___ this note to Dad.', 'take', 'she', 'what'],
      ['I can ___ my new pony.', 'ride', 'your', 'four'],
      ['The sky is ___ today.', 'blue', 'use', 'from'],
      ['The duck dives ___ the pond.', 'into', 'many', 'after'],
    ],
  },
  {
    missing: [
      ['tent', 'te___', 'nt', 'nd', 'mp'], ['fox', 'fo___', 'x', 'st', 'ck'],
      ['ship', '___ip', 'sh', 'th', 'sl'], ['stop', '___op', 'st', 'ch', 'fl'],
    ],
    compare: [
      ['rice', end, 'bus', 'buzz', 'rug'], ['wave', vowel, 'save', 'win', 'wig'],
      ['hill', 'Which word has a DIFFERENT vowel sound?', 'fine', 'pin', 'lip'],
      ['call', vowel, 'small', 'cat', 'cool'],
    ],
    endings: [
      ['I see two black ___.', 'hats', 'hat', 'bat'],
      ['The boy is ___ very fast.', 'running', 'run', 'runs'],
    ],
    spell: ['plate', 'slide'],
    sight: [
      ['This is ___ bag. It belongs to me.', 'my', 'her', 'your'],
      ['I like pears. Lily likes them, ___.', 'too', 'all', 'goes'],
      ['___ is in your lunch box?', 'What', 'She', 'Take'],
      ['May I have ___ of your apple?', 'part', 'your', 'ride'],
      ['We ___ a brush to paint.', 'use', 'this', 'from'],
      ['We play ___ we eat lunch.', 'after', 'into', 'many'],
    ],
  },
  {
    missing: [
      ['bath', 'ba___', 'th', 'sh', 'ck'], ['flag', '___ag', 'fl', 'dr', 'st'],
      ['milk', 'mi___', 'lk', 'lt', 'st'], ['sock', 'so___', 'ck', 'ng', 'ft'],
    ],
    compare: [
      ['giant', start, 'jump', 'gate', 'cake'], ['nine', vowel, 'line', 'lid', 'led'],
      ['bus', end, 'maps', 'bags', 'dogs'], ['late', vowel, 'snake', 'snack', 'stick'],
    ],
    endings: [
      ['There are three ___ on the table.', 'cups', 'cup', 'plate'],
      ['Every night, Jo ___ a book.', 'reads', 'to read', 'reading'],
    ],
    spell: ['grapes', 'lime'],
    sight: [
      ['Please ___ to my party.', 'come', 'little', 'my'],
      ['Amy wears ___ own red hat.', 'her', 'she', 'goes'],
      ['My sister sings. ___ sings well.', 'She', 'Her', 'Take'],
      ['I have three shells and get two more. Now I have ___.', 'five', 'four', 'part'],
      ['I ___ it will rain soon.', 'think', 'from', 'blue'],
      ['How ___ stars can you see?', 'many', 'know', 'into'],
    ],
  },
  {
    missing: [
      ['drum', '___um', 'dr', 'pl', 'sl'], ['six', 'si___', 'x', 'ck', 'ng'],
      ['gift', 'gi___', 'ft', 'st', 'mp'], ['brush', 'bru___', 'sh', 'th', 'ck'],
    ],
    compare: [
      ['face', end, 'ice', 'page', 'bag'], ['fish', 'Which word starts with the last sound you hear?', 'shop', 'thin', 'sock'],
      ['dive', vowel, 'hive', 'give', 'have'], ['page', end, 'cage', 'cup', 'rice'],
    ],
    endings: [
      ['These two ___ are a pair.', 'socks', 'sock', 'shoe'],
      ['Look! Ben is ___ in the pool.', 'swimming', 'swims', 'swim'],
    ],
    spell: ['gate', 'five'],
    sight: [
      ['The mouse is very ___.', 'little', 'saw', 'come'],
      ['I ate ___ the rice. None is left.', 'all', 'too', 'goes'],
      ['We ___ to school on foot.', 'walk', 'what', 'she'],
      ['This is ___ book. It belongs to you.', 'your', 'my', 'her'],
      ['___ is my friend Ann.', 'This', 'From', 'Use'],
      ['I ___ like soup. I never eat it.', 'don’t', 'know', 'many'],
    ],
  },
]
