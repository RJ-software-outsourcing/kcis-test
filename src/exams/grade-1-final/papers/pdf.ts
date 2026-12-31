import { forms, makeForm } from './forms'
import { language } from './language'
import { finales, plays } from './plays'
import { poems } from './poems'

import { makeLayout } from './layout'

export async function renderPDF(form: string, key = false, load?: (url: string) => Promise<ArrayBuffer>) {
  const index = forms.indexOf(form)
  const { doc, part, text, line, measure, rule, box, sheet, section, heading, mc, image, left, right, col, letters } =
    await makeLayout(makeForm(form), form, key, load)
  if (key) return doc.save()
  const lang = language[index], poem = poems[index], play = plays[index], last = finales[index]
  function followUp(n: number, y: number) {
    heading(n, right, y, 'Circle True or False for each sentence.')
    part(n).items.forEach((it, k) => {
      if (it.kind !== 'choice') return
      const row = y + 26 + k * 25
      text((k + 1) + '.', right, row, 11, 1)
      text('True      False', right + 19, row, 11)
      text(it.prompt!, right + 101, row, 11, 0, col - 102)
    })
    heading(n + 1, right, y + 106)
    part(n + 1).items.forEach((it, k) => {
      if (it.kind !== 'write') return
      const row = y + 131 + k * 74
      text((k + 1) + '.    ' + it.prompt, right, row, 11.2, 0, col)
      rule(right + 18, row + 11, col - 18)
    })
  }
  // 2. Picture choices and question words
  sheet(2)
  section(2)
  heading(5, left, 64, 'Underline the ' + lang.target + ' sentence')
  text('that matches each picture.', left, 81)
  part(5).items.forEach((it, k) => {
    if (it.kind !== 'choice') return
    const row = 99 + k * 117
    text((k + 1) + '.', left, row + 48, 11, 1)
    image(it.images![0].src, left + 20, row, 104, 92)
    it.options.forEach((s, j) => text(letters[j] + '.   ' + s, left + 139, row + 21 + 28 * j, 11.6, 0, col - 139))
  })
  heading(6, right, 35, 'Read the plan and the replies.')
  text('Write the correct question word from each pair.', right, 52)
  text(lang.plan[0], right, 84, 14, 1, col, true)
  image(part(6).passage!.blocks[0].image!.src, right + 3, 94, 88, 82)
  lang.plan[1].split('. ').forEach((s, k) => text(s + (k ? '' : '.'), right + 103, 123 + k * 25, 11.4, 0, col - 103))
  part(6).items.forEach((it, k) => {
    if (it.kind !== 'choice') return
    const [, , rest, reply, clue] = lang.questions[k]
    const row = 198 + k * 95
    text((k + 1) + '.', right, row + 19, 11, 1)
    rule(right + 22, row, 124)
    text(rest, right + 153, row + 19, 12, 0, col - 153)
    text('(' + it.options.join(' / ') + ')', right + 22, row + 46, 11, 0, 124, true)
    text(reply, right + 22, row + 69, 11.5)
    line(right + 22 + measure(reply.split(clue)[0], 11.5), row + 71, measure(clue, 11.5))
  })

  // 3. Replies, commands and illustrated dialogue
  sheet(3)
  for (const n of [7, 8]) {
    const top = n === 7 ? 35 : 305
    heading(n, left, top, n === 7 ? 'Write an exclamatory sentence for each picture.' : 'Finish each command. Use an imperative sentence.')
    part(n).items.forEach((it, k) => {
      if (it.kind !== 'write') return
      const row = top + 23 + k * 117
      text((k + 1) + '.', left, row + 52, 11, 1)
      image(it.images![0].src, left + 16, row, 97, 92)
      const [prompt, starter] = it.prompt!.split('\n')
      text(prompt, left + 121, row + 25, 11, 0, col - 121)
      rule(left + 121, row + 42, col - 121, starter?.replace(' ___', ''))
    })
  }
  heading(9, right, 35, 'Look at the comic and read the dialogue.')
  text('Finish both lines. Write complete sentences that fit the story.', right, 52)
  text(lang.comic.title, right, 75, 13, 1, col, true)
  const panels = part(9).passage!.blocks
  panels.forEach((panel, k) => {
    const x = right + (k % 2) * 187 + 5, y = 84 + Math.floor(k / 2) * 111
    box(x, y, 181, 107)
    text(String(k + 1), x + 5, y + 13, 10, 1)
    panel.text.split('\n').forEach((s, j) => text(s, x + 15, y + 12 + j * 12, 9.3, 1, 161, true))
    image(panel.image!.src, x + 14, y + 28, 153, 76)
  })
  const conversation = panels.flatMap(p => p.text.split('\n'))
  conversation.slice(0, 5).forEach((s, k) => text(s, right + 4, 325 + k * 20, 11.2))
  for (const [k, pos] of [5, 6].entries()) {
    const [name, starter] = conversation[pos].split(': ')
    const y = 419 + k * 63
    text(name + ':', right + 4, y + 17, 11, 1)
    rule(right + 41, y, col - 41, starter.split(' ___')[0])
    text(k ? '(Write an interrogative sentence.)' : '(Write a declarative sentence.)', right + 42, y + 45, 10, 2)
  }
  text(conversation[7], right + 4, 550, 11.2)

  // 4. Poetry
  sheet(4)
  section(3)
  text(poem.title, left, 60, 14, 1, col, true)
  part(10).passage!.blocks.forEach((block, k) => {
    const x = left + (k % 2) * 193, y = 85 + Math.floor(k / 2) * 125
    text((k + 1) + '.', x, y, 10.5, 1)
    block.text.split('\n').forEach((s, j) => text(s, x + (j === 0 ? 14 : 0), y + 25 * j, 10.8, 0, j === 0 ? 167 : 117))
    image(block.image!.src, x + 119, y + 11, 65, 79)
  })
  heading(10, left, 338, 'Fill in the circle next to the best answer.')
  part(10).items.forEach((it, k) => mc(it, k + 1, k < 2 ? left : right, k < 2 ? 369 + k * 104 : 36 + (k - 2) * 92))
  followUp(11, 313)

  // 5. Drama
  sheet(5)
  section(4)
  text(play.title, left, 72, 15, 1, col, true)
  text('Characters: ' + play.cast, left, 105, 11.2, 1)
  text('Setting: ' + play.setting, left, 133, 11.2, 1)
  play.lines.forEach((s, k) => text(s, left + (s.startsWith('•') ? 8 : 0), 174 + k * 40, 11.2, s.startsWith('•') ? 2 : 0, 226))
  part(13).passage!.blocks.slice(1).forEach((b, k) => image(b.image!.src, left + 241, 102 + k * 114, 136, 103))
  heading(13, right, 35, 'Fill in the circle next to the best answer.')
  part(13).items.forEach((it, k) => mc(it, k + 1, right, 62 + k * 86, 18))
  followUp(14, 313)

  // 6. A short play with a related poem
  sheet(6)
  section(5)
  text(last.title, left, 82, 16, 1, col, true)
  text('Setting: ' + last.setting, left, 118, 12, 1, col, true)
  last.lines.forEach((s, k) => text(s, left + (s.startsWith('•') ? 8 : 0), 160 + k * 31, 11.5, s.startsWith('•') ? 2 : 0, 225))
  image(part(16).passage!.blocks[1].image!.src, left + 239, 140, 138, 188)
  text(last.poem, left, 397, 13, 1, col, true)
  last.verse.forEach((s, k) => text(s, left, 430 + k * 32, 12, 0, col, true))
  heading(16, right, 35, 'Read the play and poem. Answer the questions.')
  const q = part(16).items
  text('1.    Where does the play take place?', right, 79, 11.5)
  text('Setting:', right + 20, 119, 11.5)
  rule(right + 78, 99, col - 88)
  mc(q[1], 2, right, 167, 22)
  mc(q[2], 3, right, 268, 22)
  text('4.    Find a word in the poem that rhymes with ' + last.rhyme[0] + '.', right, 377, 11.5, 0, col)
  rule(right + 25, 399, 128, last.rhyme[0])
  text('and', right + 165, 417, 11.5)
  rule(right + 197, 399, 160)
  mc(q[4], 5, right, 471, 23)
  return doc.save()
}
