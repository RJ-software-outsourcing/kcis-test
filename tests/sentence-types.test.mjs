import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { createServer } from 'vite'

// Use the app's module loader for TypeScript and the imported illustrations.
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null, ws: false },
})
after(() => vite.close())
const { bank, byId } = await vite.ssrLoadModule('/src/exams/sentence-types/data/bank.ts')
const { draw, record } = await vite.ssrLoadModule('/src/exams/sentence-types/practice.ts')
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
    } else {
      assert.equal(new Set(item.pairs.map(pair => pair.right)).size, 4, id)
      examples.push(...item.pairs.map(pair => pair.left))
    }
  }
  assert.equal(new Set(examples).size, examples.length)
})

test('fresh short rounds cover five formats and four types with varied topics', () => {
  for (const size of [5, 7, 10, 20, 30, 50]) {
    for (let seed = 0; seed < 20; seed++) {
      const cards = draw(size, [], seededRandom(seed)).map(id => byId.get(id))
      assert.equal(new Set(cards.map(card => card.family)).size, size)
      assert.equal(new Set(cards.map(card => card.format)).size, 5)
      assert.equal(new Set(cards.map(card => card.focus)).size, 5) // Four types plus matching.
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
