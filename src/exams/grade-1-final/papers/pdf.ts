import { PDFDocument, PageSizes, StandardFonts, grayscale, type PDFImage, type PDFPage } from 'pdf-lib'
import type { PaperItem, PaperPart } from '../../../components/paper/types'
import { itemTotal } from '../../../components/paper/grade'
import { forms, makeForm } from './forms'
import { language } from './language'
import { finales, plays } from './plays'
import { poems } from './poems'

const [height, width] = PageSizes.A4
const left = 29, right = 435, col = 378
const letters = 'ABCDEF'
const points = (p: PaperPart) => p.items.reduce((sum, it) => sum + itemTotal(it), 0)
const getImage = async (url: string) => {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Could not load ' + url)
  return response.arrayBuffer()
}

// Coordinates are in points, measured down from the top of a landscape sheet.
// Use PDF primitives so lines, type and answer circles stay sharp at any scale.
export async function renderPDF(form: string, key = false, load = getImage) {
  const index = forms.indexOf(form)
  const paper = makeForm(form)
  const list = paper.sections.flatMap(s => s.parts)
  const part = (n: number) => list[n - 1]
  const lang = language[index], poem = poems[index], play = plays[index], last = finales[index]
  const doc = await PDFDocument.create()
  doc.setTitle('Grade 1 LT Final Practice - Form ' + form + (key ? ' - Answer Key' : ''))
  const fonts = await Promise.all([StandardFonts.Helvetica, StandardFonts.HelveticaBold, StandardFonts.HelveticaBoldOblique].map(f => doc.embedFont(f)))
  let page: PDFPage
  const images = new Map<string, PDFImage>()
  if (!key) {
    const urls = new Set<string>()
    for (const p of list) {
      for (const block of p.passage?.blocks ?? []) if (block.image) urls.add(block.image.src)
      for (const it of p.items) {
        if (it.kind === 'match') Object.values(it.rightImages ?? {}).forEach(im => urls.add(im.src))
        if (it.kind === 'choice' || it.kind === 'write') it.images?.forEach(im => urls.add(im.src))
      }
    }
    await Promise.all([...urls].map(async url => images.set(url, await doc.embedJpg(await load(url)))))
  }
  const image = (src: string, x: number, y: number, w: number, h: number) => {
    const im = images.get(src)!
    const size = im.scaleToFit(w, h)
    page.drawImage(im, { ...size, x: x + (w - size.width) / 2, y: height - y - (h + size.height) / 2 })
  }
  const measure = (s: string, size = 11, style = 0) => fonts[style].widthOfTextAtSize(s, size)
  function text(s: string, x: number, y: number, size = 11, style = 0, max = width - left - x, center = false) {
    const actual = Math.min(size, size * max / (measure(s, size, style) || 1))
    if (actual < 8.5 || y > height - 16) throw new Error('Text does not fit: ' + s)
    const w = measure(s, actual, style)
    page.drawText(s, { x: center ? x + (max - w) / 2 : x, y: height - y, size: actual, font: fonts[style] })
    return w
  }
  function line(x: number, y: number, length: number, dashed = false, weight = 0.65) {
    page.drawLine({ start: { x, y: height - y }, end: { x: x + length, y: height - y },
      thickness: weight, color: grayscale(dashed ? 0.52 : 0.15), dashArray: dashed ? [4, 3] : undefined })
  }
  function rule(x: number, y: number, w: number, starter = '') {
    line(x, y, w)
    line(x, y + 10, w, true)
    line(x, y + 20, w)
    line(x, y + 29, w, false, 0.45)
    if (starter) text(starter, x + 5, y + 19, 17)
  }
  function box(x: number, y: number, w: number, h: number) {
    page.drawRectangle({ x, y: height - y - h, width: w, height: h, borderWidth: 0.85, borderColor: grayscale(0.1) })
  }
  const dot = (x: number, y: number) => page.drawCircle({ x, y: height - y, size: 4.5, borderWidth: 0.9, borderColor: grayscale(0) })
  function sheet(n: number) {
    page = doc.addPage([width, height])
    text(String(n), left, 574, 9, 1)
    text('LT  /  Form ' + form, right + col - 55, 574, 9)
  }
  function section(n: number) {
    text(paper.sections[n - 1].title, left, 35, 12, 1, col)
  }
  function heading(n: number, x: number, y: number, title = part(n).title) {
    text('Part ' + n + ': ' + title, x, y, 10.9, 1, col - 48)
    line(x + col - 42, y + 1, 20)
    text('/ ' + points(part(n)), x + col - 19, y, 10.5, 1, 22)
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
  function answerKey() {
    sheet(1)
    text('Grade 1 LT Final Practice   /   Form ' + form + '   /   Answer key', left, 34, 16, 1)
    text('100 points', right + col - 66, 34, 12, 1)
    line(left, 44, width - 2 * left)
    const labels = ['Pictures', 'Meanings', 'Word box', 'Your sentence', 'Sentence types', 'Questions', 'Exclamations', 'Commands',
      'Comic', 'Poem', 'True or false', 'Poem responses', 'Play', 'True or false', 'Play responses', 'Drama and poetry']
    let y = 65
    list.forEach((p, j) => {
      if (j === 8) y = 65
      const x = j < 8 ? left : right
      text('Part ' + (j + 1) + '   ' + labels[j] + '   / ' + points(p), x, y, 11, 1)
      y += 13
      const answers: string[] = []
      for (const it of p.items) {
        if (it.kind === 'match') {
          it.pairs.forEach(pair => answers.push(pair.left + '  -  ' + letters[it.rightOrder!.indexOf(pair.right)] + '  (' + pair.right + ')'))
        } else if (it.kind === 'choice' || it.kind === 'write') {
          const prefix = it.kind === 'choice' && j === 4 ? letters[it.options.indexOf(it.answer)] + '.  ' : ''
          answers.push(prefix + it.answer)
        }
      }
      answers.forEach((s, k) => {
        text((k + 1) + '.   ' + s, x + 12, y, 10, 0, col - 16)
        y += 11.5
      })
      y += 5
    })
    line(left, 505, width - 2 * left)
    text('Checking the writing', left, 523, 11, 1)
    text('Accept other complete sentences that fit the picture, story or personal question. Check the first capital and the ending mark.', left, 539, 10.5)
    text('Each match earns 1 point. Each answer in Part 7 earns 4 points. Parts 8 and 9 give 3 points per answer. All other answers earn 2 points.', left, 555, 10.5)
  }
  if (key) {
    answerKey()
    return doc.save()
  }

  // 1. Vocabulary
  sheet(1)
  text('Grade 1 LT Final Practice  -  Fall 2026', left, 39, 17, 1, col, true)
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
