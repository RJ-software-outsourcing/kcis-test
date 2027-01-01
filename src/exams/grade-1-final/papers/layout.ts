import { makeCanvas } from './canvas'
import type { Paper, PaperItem } from '../../../components/paper/types'
import { letters, makeAnswerKey, partPoints } from './answerKey'
export async function makeLayout(paper: Paper, form: string, key: boolean, load?: (url: string) => Promise<ArrayBuffer>) {
  const track = paper.track.toUpperCase()
  const itPaper = paper.track === 'it'
  const list = paper.sections.flatMap(s => s.parts)
  const part = (n: number) => list[n - 1]
  const urls = new Set<string>()
  if (!key) {
    for (const p of list) {
      for (const block of p.passage?.blocks ?? []) if (block.image) urls.add(block.image.src)
      for (const it of p.items) {
        if (it.kind === 'match') Object.values(it.rightImages ?? {}).forEach(im => urls.add(im.src))
        if (it.kind === 'choice' || it.kind === 'write') it.images?.forEach(im => urls.add(im.src))
      }
    }
  }
  const title = 'Grade 1 ' + track + ' Final Practice - Form ' + form + (key ? ' - Answer Key' : '')
  const { doc, text, line, measure, rule, box, sheet, image, left, right, col, dot, width } =
    await makeCanvas(title, track + '  /  Form ' + form, urls, load)
  function section(n: number) {
    text(paper.sections[n - 1].title, left, 35, 12, 1, col)
  }
  function heading(n: number, x: number, y: number, title = part(n).title) {
    text('Part ' + n + ': ' + title, x, y, 10.9, 1, col - 48)
    line(x + col - 42, y + 1, 20)
    text('/ ' + partPoints(part(n)), x + col - 19, y, 10.5, 1, 22)
  }
  function bank(n: number, y: number) {
    const words = part(n).bank!
    box(right + 10, y, col - 20, 20 * words.length / 3)
    words.forEach((w, k) => text(w, right + 10 + (k % 3) * 119, y + 14 + Math.floor(k / 3) * 20, 11, 1, 119, true))
  }
  function match(n: number, x: number, y: number, space: number) {
    const m = part(n).items[0]
    if (m.kind !== 'match') throw new Error('Expected pairs')
    heading(n, x, y)
    text('Use a ruler to draw each line.', x, y + 16)
    m.pairs.forEach(({ left: word }, k) => {
      const row = y + 23 + space * (k + 0.5)
      text((k + 1) + '.', x, row + 4, 11, 1)
      text(word, x + 23, row + 4, 12)
      dot(x + 91, row)
      const r = m.rightOrder![k]
      const im = m.rightImages?.[r]
      const end = x + (im ? 256 : 171)
      dot(end, row)
      text(letters[k], end + 12, row + 4, 10, 1)
      if (im) image(im.src, end + 25, row - 36, 94, 72)
      else text(r, end + 25, row + 4, 11, 0, col - 197)
    })
  }
  function mc(it: PaperItem, number: number, x: number, y: number, step = 20) {
    if (it.kind !== 'choice') throw new Error('Expected a choice')
    text(number + '.', x, y, 11, 1)
    text(it.prompt!, x + 20, y, 11.3, 0, col - 20)
    it.options.forEach((opt, k) => {
      dot(x + 30, y + (k + 1) * step - 4)
      text(opt, x + 43, y + (k + 1) * step, 11, 0, col - 43)
    })
  }
  function answerKey() {
    sheet(1)
    text('Grade 1 ' + track + ' Final Practice   /   Form ' + form + '   /   Answer key', left, 34, 16, 1)
    text('100 points', right + col - 66, 34, 12, 1)
    line(left, 44, width - 2 * left)
    const keyParts = makeAnswerKey(paper)
    let y = 65
    for (const p of keyParts) {
      if (p.number === 9) y = 65
      const x = p.number < 9 ? left : right
      text('Part ' + p.number + '   ' + p.title + '   / ' + p.points, x, y, 11, 1)
      y += 13
      p.answers.forEach((answer, k) => {
        text((k + 1) + '.   ' + answer.text, x + 12, y, 10, 0, col - 16)
        y += 11.5
      })
      y += 5
    }
    line(left, 505, width - 2 * left)
    if (itPaper) {
      text('Listening script   /   Read each word twice. Pause for an answer.', left, 519, 11, 1, col)
      for (const [k, p] of keyParts.filter(p => p.listening.length).entries()) {
        const words = p.listening.map(({ number, word }) => number + '. ' + word)
        text('Part ' + p.number + '     ' + words.join('       '), left, 533 + 13 * k, 10.5, 0, col)
      }
      text('Checking the writing', right, 519, 11, 1)
      text('Accept other correct complete sentences. Check spelling in Part 8.', right, 533, 10.5, 0, col)
      text('Each pair earns 1 point. Each sentence in Parts 12 and 15 earns 3.', right, 546, 10.5, 0, col)
      text('Part 16 writing earns 4 each. All other answers earn 2 each.', right, 559, 10.5, 0, col)
      return
    }
    text('Checking the writing', left, 523, 11, 1)
    text('Accept other complete sentences that fit the picture, story or personal question. Check the first capital and the ending mark.', left, 539, 10.5)
    text('Each match earns 1 point. Each answer in Part 7 earns 4 points. Parts 8 and 9 give 3 points per answer. All other answers earn 2 points.', left, 555, 10.5)
  }
  function vocabulary() {
    // 1. Vocabulary
    sheet(1)
    text('Grade 1 ' + track + ' Final Practice  -  Fall 2026', left, 39, 17, 1, col, true)
    text('Level: E2      Form ' + form, left, 62, 11, 1)
    const fields = ['Student No.', 'English Name', 'English Class', 'Teacher’s Signature', 'Parent’s Signature']
    fields.forEach((s, k) => {
      const x = k < 2 ? left : left + 181, y = k < 2 ? 83 + k * 21 : 62 + (k - 2) * 21
      const w = text(s, x, y, 10.5, 1)
      line(x + w + 6, y + 2, (k < 2 ? 164 : 195) - w - 6)
    })
    text('Section 1: Vocabulary (18%)', left, 134, 12, 1)
    match(1, left, 161, 91)
    match(2, right, 35, 41)
    heading(3, right, 242)
    bank(3, 254)
    part(3).items.forEach((it, k) => {
      if (it.kind !== 'choice') return
      const [before, after] = it.prompt!.split('___')
      const y = 331 + k * 46
      const w = text((k + 1) + '.   ' + before, right, y)
      const gap = Math.min(123, col - w - measure(after) - 12)
      rule(right + w + 4, y - 18, gap)
      text(after, right + w + gap + 8, y)
    })
    heading(4, right, 495)
    bank(4, 503)
    rule(right + 4, 529, col - 8)
  }
  if (key) answerKey()
  else vocabulary()
  return { doc, part, text, line, measure, rule, box, sheet, section, heading, mc, image, left, right, col, letters, dot }
}
