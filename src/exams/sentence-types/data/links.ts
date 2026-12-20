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

  ['The king has a silver crown.', 'Declarative', 'You learn what the king owns.'],
  ['Who put the crown on the chair?', 'Interrogative', 'The speaker wants to know which person put it there.'],
  ['Please bring the crown to the queen.', 'Imperative', 'Someone wants you to carry the crown to the queen.'],
  ['What a shiny crown that is!', 'Exclamatory', 'The speaker is amazed by the way the crown shines.'],

  ['What did the spy drop?', 'Interrogative', 'The speaker is waiting for the name of an object.'],
  ['What a clever hiding place!', 'Exclamatory', 'The speaker is impressed by a smart idea.'],
  ['The clue is under a blue sock.', 'Declarative', 'This gives you the location of the clue.'],
  ['Check under the couch for clues.', 'Imperative', 'The speaker wants you to look under the couch.'],

  ['Give the drum three soft taps.', 'Imperative', 'You have a job to do with the drum.'],
  ['Ella plays the drums after school.', 'Declarative', 'This tells you when Ella plays music.'],
  ['Wow, that drum shook the floor!', 'Exclamatory', 'The noise is so strong that the speaker cries out in surprise.'],
  ['How do you hold the drumsticks?', 'Interrogative', 'The speaker wants to learn how to hold them.'],

  ['Oh no, the ice cream is melting!', 'Exclamatory', '“Oh no” shows the speaker is upset.'],
  ['Is there any peach ice cream left?', 'Interrogative', 'Someone wants to find out if there is more ice cream.'],
  ['Put the ice cream back in the freezer.', 'Imperative', 'The speaker tells you to put something away.'],
  ['I like mint ice cream best.', 'Declarative', 'The speaker shares a favorite flavor.'],

  ['Two crabs hide in the sand.', 'Declarative', 'The speaker tells you where the crabs hide.'],
  ['Leave the little crab in the pool.', 'Imperative', 'You are being told to let the crab stay there.'],
  ['Why do crabs walk sideways?', 'Interrogative', '“Why” asks for a reason.'],
  ['How tiny those crab claws are!', 'Exclamatory', 'The speaker is surprised by the size of the claws.'],

  ['When will our train arrive?', 'Interrogative', 'The speaker wants to hear a time.'],
  ['Our train has a quiet car.', 'Declarative', 'You learn something about the train.'],
  ['What a long train this is!', 'Exclamatory', 'The length of the train amazes the speaker.'],
  ['Keep your ticket in your pocket.', 'Imperative', 'The speaker tells you where to keep your ticket.'],

  ['Mix the flour and the eggs.', 'Imperative', 'This is a step for you to follow in a recipe.'],
  ['How fluffy these pancakes are!', 'Exclamatory', 'The speaker is delighted by the soft pancakes.'],
  ['Which pancake has berries in it?', 'Interrogative', 'The speaker wants someone to point out one pancake.'],
  ['Dad flips pancakes with one hand.', 'Declarative', 'You learn how Dad flips pancakes.'],

  ['Hooray, we scored a goal!', 'Exclamatory', 'The speaker cheers because the team scored.'],
  ['Roll the ball to your partner.', 'Imperative', 'The speaker wants you to move the ball.'],
  ['The ball rolled into a puddle.', 'Declarative', 'The speaker reports what happened to the ball.'],
  ['Whose ball is by the fence?', 'Interrogative', 'The speaker wants to know who owns the ball.'],

  ['Our class grew a bean in a jar.', 'Declarative', 'The speaker shares what the class did.'],
  ['How tall is the bean plant now?', 'Interrogative', 'The speaker wants someone to tell its height.'],
  ['How tall our bean plant is!', 'Exclamatory', 'The tall plant fills the speaker with wonder.'],
  ['Set the jar near a sunny window.', 'Imperative', 'You are being told where to put the jar.'],

  ['Does the moon look round tonight?', 'Interrogative', 'The speaker wants a yes or no about the moon.'],
  ['Look for the moon above the trees.', 'Imperative', 'The speaker wants you to look up.'],
  ['I saw the moon on my walk home.', 'Declarative', 'The speaker tells you what they saw.'],
  ['Wow, the moon looks orange!', 'Exclamatory', 'The color of the moon surprises the speaker.'],

  ['Please save me a seat at the show.', 'Imperative', 'The speaker politely asks you to keep a seat open.'],
  ['The puppet show starts at six.', 'Declarative', 'This gives you the start time of the show.'],
  ['Who made the frog puppet?', 'Interrogative', 'The speaker wants the name of the person who made it.'],
  ['What a funny voice that frog has!', 'Exclamatory', 'The speaker is delighted by the funny voice.'],

  ['Oh, how cold the snow feels!', 'Exclamatory', 'The speaker reacts to the cold with strong feeling.'],
  ['Did it snow while we slept?', 'Interrogative', 'The speaker wants to find out what happened overnight.'],
  ['Brush the snow off your coat.', 'Imperative', 'The speaker tells you to get the snow off your coat.'],
  ['Snow covers the steps outside.', 'Declarative', 'You learn what the steps look like.'],

  ['Do you know the way to the pond?', 'Interrogative', 'The speaker is waiting for a yes or no about the way to the pond.'],
  ['Do not step on the wet paint.', 'Imperative', '“Do not” tells you which action to avoid.'],
]
