import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { PDFDocument, PDFName } from 'pdf-lib'
import { createServer } from 'vite'

const vite = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false, watch: null, ws: false } })
after(() => vite.close())
const load = name => vite.ssrLoadModule('/src/exams/grade-1-final/papers/' + name + '.ts')
const { forms } = await load('shared')
const { makeITForm } = await load('it/forms')
const { renderPDF } = await load('it/pdf')
const { words } = await load('it/vocabulary')
const { sounds } = await load('it/phonics')
const { itemTotal, gradeItem, score, responseCount } = await vite.ssrLoadModule('/src/components/paper/grade.ts')
const unique = list => assert.equal(new Set(list).size, list.length, list.join(' | '))
const law = ('life frog changes grows starts eggs mother pond hatches born tadpole wiggly gills breathe underwater lungs ' +
  'sunflower seeds sunlight soil warmth sprout stems leaves branches flower buds bloom face inside scatter ' +
  'baby dolphin calf hairs jaw air breath elephant night herd teeth nest eagle father chicks hatch').split(' ').concat('life cycle')
const sight = 'my saw little help come goes her too make all she jump walk take what ride part four your five blue from use this think into know many don’t after'.split(' ')

test('IT forms cover all 48 LAW words and all six Words to Know lists', () => {
  const all = words.flatMap(w => [...w.pictures.map(r => r[0]), ...Object.keys(w.meanings), ...w.gaps.map(r => r[1])])
  assert.deepEqual(new Set(all), new Set(law))
  unique(words.flatMap(w => w.pictures.map(r => r[0])))
  unique(words.flatMap(w => Object.keys(w.meanings)))
  unique(words.flatMap(w => w.gaps.map(r => r[0])))
  unique(sounds.flatMap(s => s.sight.map(r => r[0])))
  const targets = sounds.flatMap(s => s.sight.map(r => r[1].toLowerCase()))
  assert.deepEqual(targets.sort(), sight.sort())
  unique(sounds.flatMap(s => s.spell))
  const articles = forms.flatMap(f => makeITForm(f).sections.slice(2).map(section => section.parts[0].passage))
  unique(articles.map(a => a.title))
  unique(articles.flatMap(a => a.blocks.map(b => b.text)))
  unique(forms.flatMap(f => makeITForm(f).sections.slice(2).flatMap(s => s.parts.flatMap(p => p.items.map(x => x.prompt)))))
})

for (const [i, form] of forms.entries()) {
  const paper = makeITForm(form)
  const parts = paper.sections.flatMap(s => s.parts)
  const items = parts.flatMap(p => p.items)
  test('IT ' + form + ' · stable answers, 50 responses, 100 points and isolated progress', () => {
    assert.match(paper.id, new RegExp('^it-final-' + form + '-'))
    assert.equal(paper.track, 'it')
    assert.deepEqual(makeITForm(form).sections, paper.sections)
    unique(items.map(it => it.id))
    assert.deepEqual(parts.map(p => p.items.reduce((n, it) => n + itemTotal(it), 0)), [4,4,8,2,8,8,4,4,12,6,4,6,6,4,6,14])
    const r = { paper, answers: {}, marks: {} }
    assert.deepEqual(score(r), { earned: 0, total: 100 })
    for (const it of items) {
      if (it.kind === 'match') {
        const answers = it.pairs.map(pair => pair.right)
        unique(answers)
        assert.deepEqual([...it.rightOrder].sort(), [...answers].sort())
        it.rightOrder.forEach((v, k) => assert.notEqual(v, answers[k]))
        r.answers[it.id] = { kind: 'match', value: answers }
      } else if (it.kind === 'choice') {
        assert.ok(it.keepOrder && it.options.includes(it.answer))
        unique(it.options)
        for (const value of it.options) {
          assert.equal(gradeItem(it, { kind: 'choice', value }).earned, value === it.answer ? 2 : 0)
        }
        r.answers[it.id] = { kind: 'choice', value: it.answer }
      } else {
        assert.equal(it.kind, 'write')
        assert.ok(it.answer)
        r.answers[it.id] = { kind: 'write', strokes: 3 }
        assert.equal(gradeItem(it, r.answers[it.id]), undefined)
        r.marks[it.id] = true
      }
    }
    assert.deepEqual(responseCount(items, r.answers), { answered: 50, total: 50 })
    assert.deepEqual(score(r), { earned: 100, total: 100 })
    assert.deepEqual(paper.sections.map((_, n) => score(r, n).earned), [18,36,16,16,14])
  })

  test('IT ' + form + ' · audio matches each blank, sound comparison and spelling key', () => {
    const s = sounds[i]
    const spoken = items.filter(it => it.speak).map(it => it.speak)
    assert.deepEqual(spoken, [...s.missing, ...s.compare].map(row => row[0]).concat(s.spell))
    unique(spoken)
    for (const it of parts[4].items) assert.equal(it.prompt.replace('___', it.answer), it.speak)
    for (const it of parts[5].items) assert.ok(!it.options.includes(it.speak))
    for (const it of parts[7].items) {
      assert.equal(it.answer, it.speak)
      assert.ok(it.images[0].src)
      assert.ok(!it.prompt && !it.images[0].alt.includes(it.answer))
    }
    for (const p of [9, 12]) {
      assert.equal(parts[p].passage.blocks.length, 4)
      assert.deepEqual(parts[p].passage, parts[p + 2].passage)
    }
    assert.equal(parts[15].passage.blocks.length, 3)
    const w = words[i]
    unique([...w.box, ...w.pictures.map(r => r[0]), ...Object.keys(w.meanings), ...w.starters.map(s => s.split(' ')[0])])
    assert.ok(w.box.every(word => law.includes(word)))
    assert.equal(w.box.length, 6)
    assert.equal(w.gaps.filter(([q, a]) => q.includes('___') && w.box.includes(a)).length, 4)
  })

  test('IT ' + form + ' · six portrait A4 sheets and a separate script with no student pictures', async () => {
    const pdf = await PDFDocument.load(await renderPDF(form, false, async url => {
      assert.match(url, /^\/src\/exams\/grade-1-final\/images\/IT-\d+\.jpg$/)
      return readFile('.' + url)
    }))
    assert.match(pdf.getTitle(), /IT Final Practice/)
    const pages = pdf.getPages()
    assert.equal(pages.length, 6)
    assert.deepEqual(pages.map(p => p.node.Resources().lookup(PDFName.of('XObject')).keys().length), [4,0,4,4,4,3])
    const adult = await PDFDocument.load(await renderPDF(form, true, () => assert.fail('Unexpected picture')))
    assert.equal(adult.getPageCount(), 1)
    for (const page of [...pages, ...adult.getPages()]) {
      assert.equal(Math.round(page.getWidth()), 595)
      assert.equal(Math.round(page.getHeight()), 842)
      assert.equal(page.getRotation().angle, 0)
    }
    assert.match(adult.getTitle(), /Answer Key/)
  })
}
