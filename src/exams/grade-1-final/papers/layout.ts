import { PDFDocument, PageSizes, StandardFonts, concatTransformationMatrix, grayscale, type PDFImage, type PDFPage } from 'pdf-lib'
import type { Paper, PaperItem, PaperPart } from '../../../components/paper/types'
import { itemTotal } from '../../../components/paper/grade'
const [height, width] = PageSizes.A4
const left = 29, right = 435, col = 378
const letters = 'ABCDEF'
const points = (p: PaperPart) => p.items.reduce((sum, it) => sum + itemTotal(it), 0)
const getImage = async (url: string) => {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Could not load ' + url)
  return response.arrayBuffer()
}

// Layout coordinates are in points, measured down from the top of the two-column spread.
// Use PDF primitives so lines, type and answer circles stay sharp at any scale.
export async function makeLayout(paper: Paper, form: string, key: boolean, load = getImage) {
  const track = paper.track.toUpperCase()
  const itPaper = paper.track === 'it'
  const list = paper.sections.flatMap(s => s.parts)
  const part = (n: number) => list[n - 1]
  const doc = await PDFDocument.create()
  doc.setTitle('Grade 1 ' + track + ' Final Practice - Form ' + form + (key ? ' - Answer Key' : ''))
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
    page = doc.addPage(PageSizes.A4)
    // Rotate the artwork clockwise at full size. Keep the page itself portrait
    // with no /Rotate flag so the printer can use its default A4 orientation.
    page.pushOperators(concatTransformationMatrix(0, -1, 1, 0, 0, width))
    text(String(n), left, 574, 9, 1)
    text(track + '  /  Form ' + form, right + col - 55, 574, 9)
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
  function answerKey() {
    sheet(1)
    text('Grade 1 ' + track + ' Final Practice   /   Form ' + form + '   /   Answer key', left, 34, 16, 1)
    text('100 points', right + col - 66, 34, 12, 1)
    line(left, 44, width - 2 * left)
    const labels = itPaper ? [
      'Pictures', 'Meanings', 'Word box', 'Your sentence', 'Missing letters', 'Sound check', 'Endings', 'Spelling',
      'Words to Know', 'Frogs', 'True or false', 'Frog responses', 'Sunflowers', 'True or false', 'Plant responses', 'Baby animals',
    ] : ['Pictures', 'Meanings', 'Word box', 'Your sentence', 'Sentence types', 'Questions', 'Exclamations', 'Commands',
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
          const fullWord = itPaper && it.kind === 'choice' && j === 4 ? '  (' + it.speak + ')' : ''
          answers.push(prefix + it.answer + fullWord)
        }
      }
      answers.forEach((s, k) => {
        text((k + 1) + '.   ' + s, x + 12, y, 10, 0, col - 16)
        y += 11.5
      })
      y += 5
    })
    line(left, 505, width - 2 * left)
    if (itPaper) {
      text('Listening script   /   Read each word twice. Pause for an answer.', left, 519, 11, 1, col)
      for (const [k, n] of [5, 6, 8].entries()) {
        const words = part(n).items.map((item, j) => {
          if ((item.kind !== 'choice' && item.kind !== 'write') || !item.speak) throw new Error('Missing listening word')
          return (j + 1) + '. ' + item.speak
        })
        text('Part ' + n + '     ' + words.join('       '), left, 533 + 13 * k, 10.5, 0, col)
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
