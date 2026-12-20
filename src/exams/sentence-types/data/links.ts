import type { Kind } from './lesson'

export interface LinkItem {
  kind: 'link'
  prompt: string
  answer: Kind
  clue: string
}

// Keep entries in order so existing rounds and missed-question lists stay valid.
export const links: [sentence: string, type: Kind, clue: string][] = [
  ['My kitten sleeps in a basket.', 'Declarative', 'You learn where the kitten sleeps.'],
  ['Where did the red balloon go?', 'Interrogative', 'The speaker wants someone to say where the balloon went.'],
  ['Please tie my apron.', 'Imperative', 'The speaker wants you to tie the apron. “Please” makes it polite.'],
  ['What a huge wave!', 'Exclamatory', 'The speaker is amazed by the size of the wave.'],
  ['Pack a snack for the trip.', 'Imperative', 'You are being told to put a snack in your bag.'],
  ['How fast that rabbit runs!', 'Exclamatory', 'The speaker is surprised by how fast the rabbit runs.'],
  ['Our bus stops by the bakery.', 'Declarative', 'The speaker shares a fact about the bus stop.'],
  ['Did Mia find her mitten?', 'Interrogative', 'The speaker is waiting for a yes or no.'],
  ['Wow, our seeds grew overnight!', 'Exclamatory', '“Wow” shows how surprised the speaker is.'],
  ['We share a desk at school.', 'Declarative', 'The speaker tells you what happens at school.'],
  ['Who left these tiny tracks?', 'Interrogative', 'The speaker wants to find out who made the tracks.'],
  ['Do not feed the ducks.', 'Imperative', '“Do not” tells you to stop or avoid an action.'],
  ['What is inside the tent?', 'Interrogative', 'The speaker wants you to name what is in the tent.'],
  ['How bright the stars are tonight!', 'Exclamatory', 'The speaker is full of wonder at the bright stars.'],
  ['Put your boots by the mat.', 'Imperative', 'You are being told where to put your boots.'],
  ['The fridge keeps our milk cold.', 'Declarative', 'You learn what the fridge does.'],
  ['My brother can stand on one foot.', 'Declarative', 'The speaker tells you about a skill.'],
  ['Hooray, the whole team made it!', 'Exclamatory', '“Hooray” shows how happy the speaker feels.'],
  ['Please pass the green paint.', 'Imperative', 'The speaker politely asks you to pass the paint.'],
  ['How many wheels does it have?', 'Interrogative', 'The speaker wants a number as the answer.'],
]
