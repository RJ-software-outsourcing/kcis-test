import type { ItemHelp } from '../../../components/quiz/types'

function explain(term: string, definition: string, example: string) {
  return (reason: string): { help: ItemHelp } => ({
    help: { term, definition, example, reason },
  })
}

export const feeling = explain(
  'Exclamatory sentence',
  'It shows a strong feeling, like joy, fear or surprise. Start with a capital letter and end with an exclamation mark (!).',
  '“What a tall tree!” shows surprise. “The tree is tall.” just tells us about it.',
)

export const command = explain(
  'Imperative sentence',
  'A command or request tells someone what to do. Start with a capital letter. The first word is often an action word or “Please.” Use a period for a calm command.',
  '“Pass the salt.” and “Please pass the salt.” both tell someone what to do.',
)

export const marks = explain(
  'End marks',
  'Use a period (.) for a calm command or a statement. Use a question mark (?) to ask. Use an exclamation mark (!) to show strong feelings.',
  '“Pack your bag.” “Is it time?” “Hooray, we are going!”',
)

export const drama = explain(
  'Drama',
  'A drama is a play. People act out the story. The characters are the people in it. The setting tells when and where. The plot is what happens.',
  'If Lee loses a hat at the park, Lee is a character. The park is the setting. Losing a hat is part of the plot.',
)

export const dialogue = explain(
  'Dialogue',
  'Dialogue is what the characters say. Look for a name followed by a colon (:). A stage direction tells an actor what to do.',
  '“Jo: I see a frog!” gives Jo words to say. “Jo jumps.” tells Jo what to do.',
)

export const infer = explain(
  'Make an inference',
  'Use a clue from the words or a picture and something you know to figure out an idea.',
  'Ben yawns and rubs his eyes. I do that when I am sleepy. Ben may be tired.',
)

export const evidence = explain(
  'Text evidence',
  'Find words in the story that help show why your answer makes sense.',
  'How do I know Jo likes her lunch? She says, “Yum! May I have more?”',
)
