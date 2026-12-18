import medal from '../images/medal.webp'
import reporter from '../images/reporter.webp'
import coach from '../images/coach.webp'
import trophy from '../images/trophy.webp'

export const kinds = ['Declarative', 'Interrogative', 'Imperative', 'Exclamatory'] as const
export type Kind = typeof kinds[number]

export const lesson = {
  Declarative: {
    job: 'Tell something',
    verb: 'declare',
    meaning: 'Say something clearly. A judge can announce a winner.',
    line: 'Leo won the race.',
    clue: 'A statement shares a fact or an idea. It ends with a period.',
    src: medal, alt: 'A judge holds up the hand of a runner with a gold medal.',
    color: 'bg-teal-50 text-teal-950 border-teal-200',
  },
  Interrogative: {
    job: 'Ask a question',
    verb: 'ask',
    meaning: 'Ask for an answer. To interrogate is to ask many serious questions, like a detective.',
    line: 'How did you win?',
    clue: 'Look for a question word or a start like “Is” or “Did”. A question ends with ?',
    src: reporter, alt: 'A reporter holds a microphone out to the runner and waits for an answer.',
    color: 'bg-sky-50 text-sky-950 border-sky-200',
  },
  Imperative: {
    job: 'Tell someone what to do',
    verb: 'command',
    meaning: 'Give an order. You can also request something by asking politely.',
    line: 'Stand at the line.',
    clue: 'Often starts with an action word or “Please”. A calm direction ends with a period.',
    src: coach, alt: 'A coach points and directs two runners to the line.',
    color: 'bg-amber-50 text-amber-950 border-amber-200',
  },
  Exclamatory: {
    job: 'Show a strong feeling',
    verb: 'exclaim',
    meaning: 'Speak out suddenly when you feel joy, surprise or fear.',
    line: 'What a huge trophy!',
    clue: 'Listen for a strong feeling as you read. An exclamation ends with !',
    src: trophy, alt: 'A fan stares wide-eyed at the large gold trophy, hands on her cheeks.',
    color: 'bg-rose-50 text-rose-950 border-rose-200',
  },
} as const

export const verbs = {
  declare: { kind: 'Declarative', meaning: 'To declare is to say something clearly for others to know.' },
  interrogate: { kind: 'Interrogative', meaning: 'To interrogate is to ask someone many serious questions to learn the facts.' },
  ask: { kind: 'Interrogative', meaning: 'To ask is to say a question and wait for an answer.' },
  command: { kind: 'Imperative', meaning: 'To command is to give an order for someone to follow.' },
  request: { kind: 'Imperative', meaning: 'To request is to ask politely for something.' },
  exclaim: { kind: 'Exclamatory', meaning: 'To exclaim is to speak out with strong feeling.' },
} as const

export type Verb = keyof typeof verbs
