import type { ItemHelp } from '../../../components/quiz/types'

export function concept(term: string, definition: string, example: string) {
  return (reason: string): { help: ItemHelp } => ({
    help: { term, definition, example, reason },
  })
}

export const declarative = concept(
  'Declarative sentence',
  'A declarative sentence tells you something. It can tell a fact or what someone thinks. Start with a capital letter and usually end with a period (.).',
  '“My bag is red.” You learn the color of my bag.',
)

export const interrogative = concept(
  'Interrogative sentence',
  'An interrogative sentence asks a question. The speaker wants an answer. Start with a capital letter and end with a question mark (?).',
  '“Is my bag red?” You can answer yes or no.',
)

export const sentenceKinds = concept(
  'Telling or asking?',
  'A declarative sentence tells you something and usually ends with a period (.). An interrogative sentence asks for an answer and ends with a question mark (?).',
  '“I can skate.” tells you what I can do. “Can you skate?” asks what you can do.',
)

export const poetryHelp = concept(
  'Poetry',
  'A poem is written in lines. A poet can choose words for their sound or beat, or to help you picture something.',
  '“A little seed / wakes in the sun.” The slash shows where a new line begins.',
)

export const verseLine = concept(
  'Lines in a poem',
  'A line is one row of words the poet puts together. The poet chooses where the next line starts.',
  'In “I skip / You hop,” the slash marks the start of the second line.',
)

export const rhyme = concept(
  'Rhyme',
  'Words rhyme when their ending sounds match. Say the words aloud and listen.',
  '“Moon” and “spoon” both end in the sound “oon.”',
)

export const rhythm = concept(
  'Rhythm',
  'Rhythm is the pattern of beats you hear as you say a poem. You can tap or clap along.',
  'Say “I hop, I skip, I run.” Tap on “hop,” “skip,” and “run.”',
)

export const textEvidence = concept(
  'Text evidence',
  'Text evidence is a word or a line in the reading that helps show why your idea makes sense.',
  '“Sam shivered and pulled on mittens.” The word “shivered” helps you figure out that Sam feels cold.',
)

export const genres = concept(
  'Fiction and nonfiction',
  'Fiction tells a made-up story. Nonfiction gives facts about the real world. A poem can do either.',
  'A story about a fox cooking soup is fiction. A book of facts about foxes is nonfiction.',
)

export const synthesis = concept(
  'Put details together',
  'A detail is one small thing you read or see. Put two details together and tell what you learned from both.',
  'Mia puts on boots and opens an umbrella. Together, these clues suggest that Mia expects rain.',
)
