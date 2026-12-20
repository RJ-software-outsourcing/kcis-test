import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { createServer } from 'vite'

// Use the app's module loader for TypeScript and the imported illustrations.
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null, ws: false },
})
after(() => vite.close())
const { bank, byId, linkBank } = await vite.ssrLoadModule('/src/exams/sentence-types/data/bank.ts')
const { lesson, kinds } = await vite.ssrLoadModule('/src/exams/sentence-types/data/lesson.ts')
const { draw, record, pickLink } = await vite.ssrLoadModule('/src/exams/sentence-types/practice.ts')
const { seededRandom } = await vite.ssrLoadModule('/src/components/quiz/util.tsx')

test('every question has a unique ID, a valid answer and distinct examples', () => {
  assert.equal(byId.size, bank.length)
  const examples = []
  for (const { id, format, item, reason } of bank) {
    assert.ok(reason && !reason.includes('@'), id)
    if (item.kind === 'choice') {
      assert.equal(new Set(item.options).size, 4, id)
      assert.ok(item.options.includes(item.answer), id)
      if (format === 'blank') {
        assert.equal(item.prompt.split('___').length, 2, id)
        assert.ok(!item.prompt.toLowerCase().includes(item.answer), id)
      }
      if (format === 'picture') assert.ok(item.images[0].src && item.images[0].alt, id)
      examples.push(...(format === 'find' ? item.options : [item.prompt]))
    } else if (item.kind === 'link') {
      assert.equal(item.answer, byId.get(id).focus)
      assert.ok(lesson[item.answer]?.job && item.clue)
      examples.push(item.prompt)
    } else {
      assert.equal(new Set(item.pairs.map(pair => pair.right)).size, 4, id)
      examples.push(...item.pairs.map(pair => pair.left))
    }
  }
  assert.equal(new Set(examples).size, examples.length)
})

test('fresh rounds mix six formats and cover all four sentence types', () => {
  for (const size of [5, 6, 7, 10, 20, 30, 50]) {
    for (let seed = 0; seed < 20; seed++) {
      const cards = draw(size, [], seededRandom(seed)).map(id => byId.get(id))
      assert.equal(new Set(cards.map(card => card.family)).size, size)
      assert.equal(new Set(cards.map(card => card.format)).size, Math.min(size, 6))
      for (const kind of kinds) assert.ok(cards.some(card => card.focus === kind))
    }
  }
})

test('two-step rounds balance the four jobs and cycle separately from mixed practice', () => {
  assert.equal(linkBank.length, 70)
  assert.equal(bank.length, 824 + linkBank.length)
  assert.equal(new Set(kinds.map(kind => lesson[kind].job)).size, 4)
  const random = seededRandom(918)
  const ids = draw(linkBank.length, [], random, linkBank)
  assert.equal(new Set(ids).size, linkBank.length)
  assert.ok(ids.every(id => byId.get(id).format === 'link'))
  for (const kind of kinds) {
    assert.equal(ids.slice(0, 4).filter(id => byId.get(id).focus === kind).length, 1)
    assert.ok(Math.abs(ids.filter(id => byId.get(id).focus === kind).length - linkBank.length / 4) < 1)
  }
  const tried = ids.slice(0, -2)
  const next = draw(5, tried, random, linkBank)
  assert.equal(new Set(next).size, 5)
  assert.equal(new Set([...tried, ...next.slice(0, 2)]).size, ids.length)
  const state = record({ seen: ids, linksSeen: ids, missed: [], round: { ids: next, first: [], index: 0 } }, 'correct')
  assert.deepEqual(state.linksSeen, [next[0]])
  assert.equal(state.seen.length, ids.length)
})

test('children who finished the first 20 get the 50 new links before any repeat', () => {
  const previous = Array.from({ length: 20 }, (_, i) => `link-${i}`)
  const next = draw(50, previous, seededRandom(121), linkBank)
  assert.equal(new Set([...previous, ...next]).size, 70)
  assert.ok(next.every(id => byId.get(id).format === 'link'))
})

test('a wrong job or name keeps the first miss and allows a correction at that step', () => {
  for (const { id, item: { answer } } of linkBank) {
    const other = kinds.find(kind => kind !== answer)
    const job = pickLink(answer, answer)
    assert.equal(job.result, undefined)
    assert.deepEqual(job.picks, { job: answer })
    assert.equal(pickLink(answer, answer, job.picks).result, 'correct')
    for (const step of [undefined, job.picks]) {
      const miss = pickLink(answer, other, step)
      assert.equal(miss.result, 'wrong')
      const wrong = record({ seen: [], missed: [], round: { index: 0, ids: [id], first: [] } }, miss.result)
      const retry = pickLink(answer, answer, miss.picks)
      assert.equal(retry.result, step ? 'correct' : undefined)
      const done = step ? retry : pickLink(answer, answer, retry.picks)
      assert.equal(done.result, 'correct')
      const fixed = record(wrong, done.result)
      assert.deepEqual(fixed.round.first, ['wrong'])
      assert.deepEqual(fixed.missed, [id])
    }
  }
})

test('a round spanning the end of the bank uses the remaining cards first', () => {
  const random = seededRandom(101)
  const seen = draw(bank.length - 3, [], random)
  assert.equal(new Set(seen).size, bank.length - 3)
  const next = draw(10, seen, random)
  assert.equal(new Set(next).size, 10)
  assert.equal(new Set([...seen, ...next.slice(0, 3)]).size, bank.length)
})

test('an immediate correction keeps the first try and a later clean try clears the miss', () => {
  const ids = draw(1, [], seededRandom(12))
  const round = { seed: 1, ids, index: 0, first: [] }
  const wrong = record({ round, seen: [], missed: [] }, 'wrong')
  const fixed = record(wrong, 'correct')
  assert.deepEqual(fixed.round.first, ['wrong'])
  assert.deepEqual(fixed.missed, ids)
  const reviewed = record({ ...fixed, round: { ...round, seed: 2 } }, 'correct')
  assert.deepEqual(reviewed.missed, [])
  assert.deepEqual(reviewed.seen, ids)
})
