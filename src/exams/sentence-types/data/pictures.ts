import type { Verb } from './lesson'
import crossing from '../images/crossing.webp'
import gate from '../images/gate.webp'
import giraffe from '../images/giraffe.webp'
import nest from '../images/nest.webp'
import puppy from '../images/puppy.webp'
import blocks from '../images/blocks.webp'
import prints from '../images/prints.webp'
import chess from '../images/chess.webp'
import cookies from '../images/cookies.webp'
import pumpkin from '../images/pumpkin.webp'
import painting from '../images/painting.webp'
import hands from '../images/hands.webp'
import prize from '../images/prize.webp'
import music from '../images/music.webp'
import magic from '../images/magic.webp'
import butterflies from '../images/butterflies.webp'
import king from '../images/king.webp'
import jewel from '../images/jewel.webp'
import guards from '../images/guards.webp'
import dragon from '../images/dragon.webp'
import agent from '../images/agent.webp'
import diamond from '../images/diamond.webp'
import chief from '../images/chief.webp'
import traffic from '../images/traffic.webp'

// Short lines serve as speech bubbles. The children can read them at any zoom.
export const pictures: [src: string, alt: string, speech: string, verb: Verb][] = [
  [crossing, 'A crossing guard holds up her hand to two children.', 'The guard says, “Stop at the curb.”', 'command'],
  [gate, 'A ranger at a microphone opens the gates to the park.', 'The ranger says, “The park is now open.”', 'declare'],
  [giraffe, 'A wide-eyed boy points up at a giraffe.', 'The boy cries, “What a long neck!”', 'exclaim'],
  [nest, 'A girl holds a microphone toward a ranger near a nest.', 'The girl says, “What do the baby birds eat?”', 'ask'],
  [puppy, 'A little girl throws her arms up as a puppy peeks out of a box.', 'The girl cries, “Wow, a puppy!”', 'exclaim'],
  [blocks, 'Dad points to a box as a boy puts away his blocks.', 'Dad says, “Put the blocks away now.”', 'command'],
  [prints, 'A boy with a notebook and detective hat looks at his sister beside muddy tracks.', 'The little detective wants every detail. “Who came in? When? Which way did they go?”', 'interrogate'],
  [chess, 'Mom holds up a boy’s hand at the end of a chess game.', 'Mom tells the family, “Ben is the winner.”', 'declare'],
  [cookies, 'A girl with a detective hat and pencil faces a boy beside a jar of crumbs.', 'The detective studies the boy. “Where were you? Who took the cookies? When?”', 'interrogate'],
  [pumpkin, 'A boy stares at a pumpkin as tall as he is.', 'The boy cries, “What a giant pumpkin!”', 'exclaim'],
  [painting, 'The principal holds a painting up to the crowd at a microphone.', 'The principal says, “This painting wins first prize.”', 'declare'],
  [hands, 'A teacher holds up a hand. Her students follow her lead.', 'The teacher says, “Raise your hands.”', 'command'],
  [prize, 'A girl on stage holds up a gold star at the microphone.', 'The host says, “The winner is our school band.”', 'declare'],
  [music, 'A conductor raises his baton in front of violin players.', 'The leader says, “Start playing now.”', 'command'],
  [magic, 'A boy holds a microphone toward a magician and his rabbit.', 'The boy says, “How did you do that trick?”', 'ask'],
  [butterflies, 'A girl opens her mouth wide as butterflies fly out of a hat.', 'The girl cries, “Oh, how beautiful!”', 'exclaim'],
  [king, 'A crowned king holds a scroll and speaks to a cheering crowd.', 'The king tells his people, “We have won the battle.”', 'declare'],
  [jewel, 'An investigator with a notebook questions a baker beside a crown.', 'The royal detective says, “Who had the crown? When? Where is the jewel?”', 'interrogate'],
  [guards, 'A captain points at the gates as the guards move them.', 'The captain says, “Close the gates.”', 'command'],
  [dragon, 'A princess watches a tiny dragon hatch.', 'The princess cries, “Wow, a baby dragon!”', 'exclaim'],
  [agent, 'An FBI agent shows a photo of a car to a suspect across the table.', 'The FBI agent wants the facts. “Is this your car? Where were you? Who was with you?”', 'interrogate'],
  [diamond, 'A detective spots a sparkling diamond in a shoe.', 'The detective cries, “Oh, what a big diamond!”', 'exclaim'],
  [chief, 'A police chief speaks into microphones beside a picture of a diamond.', 'The chief tells the reporters, “The case is closed.”', 'declare'],
  [traffic, 'An officer holds up a hand in front of a car.', 'The officer tells the driver, “Stop here.”', 'command'],
]
