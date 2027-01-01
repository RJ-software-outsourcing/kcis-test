import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { PDFDocument } from 'pdf-lib'
import { createServer } from 'vite'

const vite = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false, watch: null, ws: false } })
after(() => vite.close())
const load = name => vite.ssrLoadModule('/src/exams/grade-1-final/' + name + '.ts')
const { itBook } = await load('writing/it')
const { ltBook } = await load('writing/lt')
const { tasksOn } = await load('writing/book')
const { writingPDF } = await load('writing/pdf')
const { words } = await load('papers/it/vocabulary')
const { sounds } = await load('papers/it/phonics')

test('Handwriting covers each word list and all listening prompts have a matching answer', () => {
  const law = words.flatMap(w => [...w.pictures.map(([a]) => a), ...Object.keys(w.meanings), ...w.gaps.map(([, a]) => a)])
  const answers = itBook.slice(0, 4).flatMap(tasksOn).map(t => t.answer.toLowerCase())
  for (const target of law) assert.ok(answers.some(a => (' ' + a + ' ').includes(' ' + target + ' ')), target)
  const sight = sounds.flatMap(s => s.sight.map(row => row[1].toLowerCase()))
  assert.deepEqual(itBook.slice(7, 9).flatMap(tasksOn).map(t => t.answer.toLowerCase()).sort(), sight.sort())
  const lt = 'eat dig den sleep through winter chill snowfalls spring summer coat brown blend dirt burrow icy bigger shoes big race fast running small superfast need new points what should maybe help both'
  assert.deepEqual(ltBook.slice(0, 2).flatMap(tasksOn).map(t => t.answer.toLowerCase()).sort(), lt.split(' ').sort())
  const listening = itBook.flatMap(tasksOn).filter(t => t.speak)
  assert.equal(listening.length, 14)
  for (const t of listening) {
    const blank = t.prompt.split(' ')[0]
    assert.equal(blank.includes('___') ? blank.replace('___', t.answer) : t.answer, t.speak)
  }
})

for (const [track, pages, length, count] of [['it', itBook, 12, 128], ['lt', ltBook, 10, 90]]) {
  test(track + ' handwriting pages, rows, separate keys and portrait print dimensions', async () => {
    assert.equal(pages.length, length)
    assert.equal(pages.flatMap(tasksOn).length, count)
    for (const task of pages.flatMap(tasksOn)) {
      assert.ok(task.prompt.trim() && task.answer.trim())
      if (task.example) {
        assert.ok(task.lines >= 2)
        assert.match(task.answer, /^[A-Z].*[.!?]$/)
      }
    }
    for (const key of [false, true]) {
      const pdf = await PDFDocument.load(await writingPDF(track, pages, key, url => {
        assert.equal(key, false)
        assert.match(url, /^\/src\/exams\/grade-1-final\/images\/(IT|[A-E])-\d+\.jpg$/)
        return readFile('.' + url)
      }))
      assert.equal(pdf.getPageCount(), key ? 3 : length)
      for (const page of pdf.getPages()) {
        assert.deepEqual(page.getSize(), { width: 595.28, height: 841.89 })
        assert.equal(page.getRotation().angle, 0)
      }
    }
  })
}
