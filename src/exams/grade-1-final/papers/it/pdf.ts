import type { PaperItem } from '../../../../components/paper/types'
import { makeLayout } from '../layout'
import { makeITForm } from './forms'

export async function renderPDF(form: string, key = false, load?: (url: string) => Promise<ArrayBuffer>) {
  const { doc, part, text, measure, rule, sheet, section, heading, mc, image, left, right, col, letters, dot } =
    await makeLayout(makeITForm(form), form, key, load)
  if (key) return doc.save()

  function options(it: PaperItem, x: number, y: number, w: number, label = false) {
    if (it.kind !== 'choice') throw new Error('Expected options')
    it.options.forEach((s, j) => {
      const pos = x + j * w / it.options.length
      if (label) text(letters[j] + '.', pos, y, 11, 1)
      else dot(pos + 4, y - 4)
      text(s, pos + 18, y, 12, 0, w / it.options.length - 21)
    })
  }

  sheet(2)
  section(2)
  heading(5, left, 70, 'Listen to each word. Circle the missing letters.')
  text('Look at the blank. It can come first or last.', left, 93, 11.5)
  part(5).items.forEach((it, k) => {
    if (it.kind !== 'choice') return
    const y = 145 + 108 * k
    text((k + 1) + '.', left, y, 12, 1)
    text(it.prompt!, left + 43, y, 22, 1)
    options(it, left + 46, y + 37, col - 55, true)
  })
  heading(6, right, 35, 'Listen and fill in one circle for each question.')
  text('Read the question before you listen.', right, 61, 11.5)
  part(6).items.forEach((it, k) => mc(it, k + 1, right, 109 + k * 118, 24))
  text('Adult reader: Use the listening script on the separate answer key.', left, 551, 10, 2, col)

  sheet(3)
  heading(7, left, 35, 'Look at each picture. Choose the correct word.')
  part(7).items.forEach((it, k) => {
    if (it.kind !== 'choice') return
    const row = 60 + 112 * k
    text((k + 1) + '.', left, row + 44, 11, 1)
    image(it.images![0].src, left + 18, row, 88, 88)
    text(it.prompt!, left + 119, row + 33, 12, 0, col - 119)
    options(it, left + 117, row + 66, col - 113)
  })
  heading(8, left, 301, 'Look and listen. Write the whole word.')
  part(8).items.forEach((it, k) => {
    if (it.kind !== 'write') return
    const row = 327 + 115 * k
    text((k + 1) + '.', left, row + 52, 11, 1)
    image(it.images![0].src, left + 19, row, 96, 96)
    rule(left + 136, row + 36, col - 140)
  })
  heading(9, right, 35, 'Words to Know')
  text('Choose the word that makes each sentence complete.', right, 57, 11.5)
  part(9).items.forEach((it, k) => {
    if (it.kind !== 'choice') return
    const y = 104 + k * 81
    text((k + 1) + '.', right, y, 11, 1)
    text(it.prompt!, right + 21, y, 11.8, 0, col - 21)
    options(it, right + 22, y + 31, col - 24)
  })

  function article(n: number) {
    const { title, blocks } = part(n).passage!
    text(title, left, 74, 16, 1, col, true)
    const step = blocks.length === 3 ? 155 : 115
    blocks.forEach((b, k) => {
      const y = 95 + k * step
      const size = blocks.length === 3 ? 111 : 92
      image(b.image!.src, left + col - size, y + (step - size) / 2, size, size)
      const lines: string[] = []
      for (const word of b.text.split(' ')) {
        const j = lines.length - 1
        if (j < 0 || measure(lines[j] + ' ' + word, 12) > col - size - 33) lines.push(word)
        else lines[j] += ' ' + word
      }
      if (lines.length * 20 > step - 8) throw new Error('Paragraph too tall in ' + title)
      const baseline = y + (step - 20 * lines.length) / 2 + 13
      text((k + 1) + '.', left, baseline, 11, 1)
      lines.forEach((line, j) => text(line, left + 20, baseline + j * 20, 12))
    })
  }
  function written(it: PaperItem, number: number, y: number, twice = false) {
    if (it.kind !== 'write') throw new Error('Expected a written answer')
    text(number + '.', right, y, 11, 1)
    text(it.prompt!, right + 19, y, 11.3, 0, col - 19)
    rule(right + 19, y + 13, col - 19)
    if (twice) rule(right + 19, y + 51, col - 19)
  }
  for (const [k, n] of [10, 13].entries()) {
    sheet(k + 4)
    section(k + 3)
    article(n)
    heading(n, right, 35, 'Read the text. Mark the best answer.')
    part(n).items.forEach((it, j) => mc(it, j + 1, right, 64 + 88 * j, 18))
    heading(n + 1, right, 331, 'Circle True or False.')
    part(n + 1).items.forEach((it, j) => {
      if (it.kind !== 'choice') return
      const y = 357 + j * 24
      text((j + 1) + '.     True    False', right, y, 11)
      text(it.prompt!, right + 93, y, 11, 0, col - 93)
    })
    heading(n + 2, right, 411, 'Answer in complete sentences.')
    part(n + 2).items.forEach((it, j) => written(it, j + 1, 439 + 72 * j))
  }

  sheet(6)
  section(5)
  article(16)
  heading(16, right, 35, 'Read the text. Mark the best answers.')
  const questions = part(16).items
  questions.slice(0, 3).forEach((it, j) => mc(it, j + 1, right, 67 + 94 * j, 20))
  text('Answer in complete sentences. Use details from the text.', right, 340, 11, 1, col)
  written(questions[3], 4, 367, true)
  written(questions[4], 5, 472, true)
  return doc.save()
}
