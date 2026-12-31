import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { PDFDocument, PDFName } from 'pdf-lib'
import { createServer } from 'vite'

const vite = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false, watch: null, ws: false } })
after(() => vite.close())
const load = name => vite.ssrLoadModule('/src/exams/grade-1-final/papers/' + name + '.ts')
const { forms, makeForm } = await load('forms')
const { language } = await load('language')
const { plays, finales } = await load('plays')
const { poems } = await load('poems')
const { renderPDF } = await load('pdf')
const { responseCount, score, gradeItem, itemTotal } = await vite.ssrLoadModule('/src/components/paper/grade.ts')
const unique = arr => assert.equal(new Set(arr).size, arr.length, arr.join(' | '))
const scope = new Set(('eat dig den sleep through winter chill snowfalls spring summer coat brown blend dirt burrow icy ' +
  'bigger shoes big race fast running small superfast need new points what should maybe help both').split(' '))

test('Five independent sets of vocabulary tasks, pictures, poems, plays and questions', () => {
  assert.deepEqual(forms, ['A', 'B', 'C', 'D', 'E'])
  unique(language.flatMap(l => l.pictures.map(([w]) => w)))
  unique(language.flatMap(l => Object.keys(l.meanings)))
  unique(language.flatMap(l => [...l.gaps.map(g => g[0]), ...l.scenes.map(s => s[1]), ...l.questions.map(q => q[2])]))
  unique([...poems, ...plays].flatMap(r => [...r.choices, ...r.facts, ...r.writing].map(x => x[0])))
  unique([...poems, ...plays, ...finales, ...language.map(l => l.comic)].map(r => r.title))
  unique(finales.map(f => f.poem))
})

for (const [i, form] of forms.entries()) {
  const paper = makeForm(form)
  const parts = paper.sections.flatMap(s => s.parts)
  const items = parts.flatMap(p => p.items)
  test(form + ' · 50 responses with a reproducible order, weighted grading and no missing answers', () => {
    assert.deepEqual(makeForm(form).sections, paper.sections)
    unique(items.map(it => it.id))
    assert.deepEqual(parts.map(p => responseCount(p.items, {}).total), [4,4,4,1,4,4,2,2,2,5,3,2,3,3,2,5])
    assert.deepEqual(parts.map(p => p.items.reduce((n, it) => n + itemTotal(it), 0)), [4,4,8,2,8,8,8,6,6,10,6,4,6,6,4,10])
    const r = { paper, answers: {}, marks: {} }
    assert.deepEqual(score(r), { earned: 0, total: 100 })
    for (const it of items) {
      if (it.kind === 'choice') {
        unique(it.options)
        assert.ok(it.keepOrder && it.options.includes(it.answer))
        for (const value of it.options) {
          const result = gradeItem(it, { kind: 'choice', value })
          assert.equal(result.earned, value === it.answer ? 2 : 0)
        }
        r.answers[it.id] = { kind: 'choice', value: it.answer }
      } else if (it.kind === 'match') {
        const answers = it.pairs.map(p => p.right)
        unique(answers)
        assert.deepEqual([...it.rightOrder].sort(), [...answers].sort())
        it.rightOrder.forEach((v, k) => assert.notEqual(v, answers[k]))
        const half = { kind: 'match', value: answers.slice(0, 2) }
        assert.equal(gradeItem(it, half).earned, 2)
        assert.equal(responseCount([it], { [it.id]: half }).answered, 2)
        r.answers[it.id] = { kind: 'match', value: answers }
      } else {
        assert.equal(it.kind, 'write')
        assert.ok(it.answer && it.prompt)
        r.answers[it.id] = { kind: 'write', strokes: 1 }
        assert.equal(gradeItem(it, r.answers[it.id]), undefined)
        assert.equal(gradeItem(it, r.answers[it.id], false).earned, 0)
        r.marks[it.id] = true
      }
    }
    assert.deepEqual(score(r), { earned: 100, total: 100 })
    assert.deepEqual(responseCount(items, r.answers), { answered: 50, total: 50 })
    assert.deepEqual(paper.sections.map((_, k) => score(r, k).earned), [18, 36, 20, 16, 10])
  })
  test(form + ' · word lists, clues, punctuation, speakers and rhymes agree', () => {
    const l = language[i], f = finales[i]
    const words = [...l.pictures.map(x => x[0]), ...Object.keys(l.meanings), ...l.box, ...l.starters.map(s => s.split(' ')[0])]
    unique(words)
    for (const w of words) assert.ok(scope.has(w), w)
    assert.equal(l.box.length, 6)
    unique(l.gaps.map(row => row[1]))
    for (const [s, word] of l.gaps) assert.ok(l.box.includes(word) && s.split('___').length === 2)
    unique(l.questions.map(q => q[0]))
    for (const [word, other, question, reply, clue] of l.questions) {
      assert.ok(word !== other && question.endsWith('?') && reply.includes(clue))
    }
    for (const [, answer] of l.scenes) assert.ok(answer.endsWith(({ interrogative: '?', exclamatory: '!' })[l.target] ?? '.'))
    for (const [starter, sentence] of [l.comic.tell, l.comic.ask]) assert.ok(sentence.startsWith(starter + ' '))
    assert.match(l.comic.tell[1], /\.$/)
    assert.match(l.comic.ask[1], /\?$/)
    assert.equal(poems[i].lines.length, 16)
    assert.equal(plays[i].lines.filter(s => s.startsWith('•')).length, 2)
    const speaker = f.lines[f.quoteLine].split(': ')[0]
    assert.equal(parts[15].items[4].answer, speaker)
    assert.ok(f.cast[0].split(' and ').includes(speaker))
    assert.deepEqual(f.rhyme, [['wait','bait'], ['you','too'], ['light','night'], ['down','town'], ['shell','bell']][i])
    for (const w of f.rhyme) assert.equal(f.verse.join(' ').toLowerCase().match(/[a-z]+/g).filter(s => s === w).length, 1)
  })
  test(form + ' · six portrait A4 pages with all 26 illustrations and a separate one-page key', async () => {
    const urls = new Set()
    const pdf = await PDFDocument.load(await renderPDF(form, false, async url => {
      assert.ok(url.startsWith('/src/exams/grade-1-final/images/' + form + '-'))
      urls.add(url)
      return readFile('.' + url)
    }))
    assert.equal(urls.size, 26)
    const pages = pdf.getPages()
    assert.equal(pages.length, 6)
    assert.deepEqual(pages.map(p => p.node.Resources().lookup(PDFName.of('XObject')).keys().length), [4,5,8,4,4,1])
    const key = await PDFDocument.load(await renderPDF(form, true))
    assert.equal(key.getPageCount(), 1)
    for (const page of [...pages, ...key.getPages()]) {
      assert.equal(Math.round(page.getWidth()), 595)
      assert.equal(Math.round(page.getHeight()), 842)
      assert.equal(page.getRotation().angle, 0)
    }
    assert.match(key.getTitle(), /Answer Key/)
    assert.doesNotMatch(pdf.getTitle(), /Answer Key/)
  })
}
