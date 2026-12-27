import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { createServer } from 'vite'

const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null, ws: false },
})
after(() => vite.close())
const { itSections } = await vite.ssrLoadModule('/src/exams/grade-1-final/data/it.ts')
const { ltSections } = await vite.ssrLoadModule('/src/exams/grade-1-final/data/lt.ts')
const { pickMix } = await vite.ssrLoadModule('/src/components/quiz/MixedQuiz.tsx')
const { quizPadId, clearQuizPads, saveStrokes, loadStrokes } = await vite.ssrLoadModule('/src/components/quiz/padStore.ts')

const parts = sections => sections.flatMap(s => s.parts)
const items = sections => parts(sections).flatMap(p => p.items)
const distinct = (values, id) => assert.equal(new Set(values).size, values.length, id)
const norm = word => word.toLowerCase().replace(/[^a-z0-9']/g, '')

test('Starting a new mix or resetting a track never clears another track’s handwriting', () => {
  const it = quizPadId('it', 'mix/0')
  const lt = quizPadId('lt', 'mix/0')
  const part = quizPadId('it', 'words-28/2/0')
  const otherPart = quizPadId('it', 'words-28/20/0')
  const paper = 'kcis:pad:paper/0'
  const ink = [[[0.2, 30, 2]]]
  saveStrokes(lt, ink, false)
  assert.deepEqual(loadStrokes(it, false), [])
  for (const id of [it, part, otherPart, paper]) saveStrokes(id, ink, false)
  clearQuizPads('it', 'mix/')
  assert.deepEqual(loadStrokes(it, false), [])
  assert.deepEqual(loadStrokes(part, false), ink)
  clearQuizPads('it', 'words-28/2/')
  assert.deepEqual(loadStrokes(part, false), [])
  assert.deepEqual(loadStrokes(otherPart, false), ink)
  clearQuizPads('it', '')
  assert.deepEqual(loadStrokes(otherPart, false), [])
  assert.deepEqual(loadStrokes(lt, false), ink)
  assert.deepEqual(loadStrokes(paper, false), ink)
})

for (const [track, sections] of [['IT', itSections], ['LT', ltSections]]) {
  test(track + ' questions have usable, unambiguous controls and stable IDs', () => {
    distinct(sections.map(s => s.id), track)
    distinct(items(sections).map(i => i.id), track)
    distinct(items(sections).map(({ id, help, ...question }) => JSON.stringify(question)), track + ' repeat cards')
    for (const p of parts(sections)) {
      assert.ok(p.title && p.items.length, p.id)
      for (const i of p.items) {
        assert.ok(!i.draw, i.id)
        if (i.kind === 'multi' || i.kind === 'choice') {
          for (const row of i.rows ?? [i]) {
            const options = row.options ?? i.options
            assert.ok(options.length >= 2 && options.includes(row.answer), i.id)
            distinct(options.map(o => o.toLowerCase().trim()), i.id)
            assert.ok(row.prompt || row.speak || i.picture || i.images || i.prompt, i.id)
          }
        } else if (i.kind === 'match') {
          assert.ok(i.pairs.length >= 2 && i.pairs.length <= 4, i.id)
          for (const key of ['left', 'right']) distinct(i.pairs.map(pair => pair[key]), i.id)
        } else if (i.kind === 'select') {
          const words = i.text.split(/\s+/).map(norm)
          assert.ok(i.answers.length && i.answers.every(a => words.includes(norm(a))), i.id)
        } else if (i.kind === 'order') {
          assert.ok(i.pieces.length > 1 && i.pieces.every(Boolean), i.id)
        } else {
          assert.equal(i.kind, 'write')
          assert.ok(i.prompt || i.speak, i.id)
          assert.ok(i.answer?.trim(), i.id)
        }
      }
    }
  })

  test(track + ' mixed reviews stand alone, with handwriting only by request', () => {
    const full = pickMix(sections, 2000, 42, true)
    assert.ok(full.some(({ item }) => item.kind === 'write'))
    for (const { section, origId } of full) {
      assert.ok(!section.readFirst)
      assert.ok(!section.parts.find(p => p.items.some(i => i.id === origId)).aside)
    }
    for (let seed = 1; seed <= 12; seed++) {
      const mix = pickMix(sections, 50, seed)
      assert.equal(mix.length, 50)
      distinct(mix.map(q => q.origId), seed)
      assert.ok(mix.every(({ item }) => item.kind !== 'write'))
    }
  })
}

test('Both tracks cover the assigned vocabulary in context and by meaning', () => {
  for (const [sections, count] of [[itSections, 48], [ltSections, 32]]) {
    const lists = sections.filter(s => /^(words|week)-\d+$/.test(s.id))
    const words = []
    for (const section of lists) {
      const [sentences, meanings] = section.parts
      const list = meanings.items.flatMap(i => i.pairs.map(pair => pair.left))
      assert.equal(list.length, 8)
      assert.deepEqual(sentences.items.map(i => i.answer).sort(), list.sort(), section.id)
      const extra = section.parts.filter(p => !p.source).flatMap(p => p.items)
      assert.deepEqual(extra.map(i => i.answer.toLowerCase()).sort(), list, section.id)
      const sample = section.parts[2].items[0].answer.toLowerCase()
      assert.ok(list.some(word => (' ' + sample.replace(/[.!?]/g, '') + ' ').includes(' ' + word + ' ')), section.id)
      words.push(...list)
    }
    assert.equal(words.length, count)
    distinct(words)
  }
})

test('LT reviews the assigned LAW and grammar pages and keeps reading support with the quiz', () => {
  const sources = new Set(parts(ltSections).map(p => p.source))
  for (let n = 18; n <= 33; n++) assert.ok(sources.has('myGrammar p. ' + n), n)
  for (let n = 20; n <= 35; n++) assert.ok(sources.has('LAW p. ' + n), n)
  for (const id of ['play-check', 'poem-check']) {
    const section = ltSections.find(s => s.id === id)
    assert.ok(section.readFirst && section.parts.every(p => p.aside), id)
  }
  const pairs = ltSections.find(s => s.id === 'word-check').parts[3].items
  for (const item of pairs) {
    for (const word of item.prompt.split(', ')) assert.ok(item.answer.toLowerCase().includes(word), item.id)
  }
})

test('IT reviews every Phonics and LAW page and all six Words to Know lists', () => {
  const sources = new Set(parts(itSections).map(p => p.source))
  for (let n = 26; n <= 49; n++) assert.ok(sources.has('Phonics p. ' + n), n)
  for (let n = 28; n <= 51; n++) assert.ok(sources.has('IT LAW p. ' + n), n)
  const sight = itSections.find(s => s.id === 'sight')
  const expected = [
    'my saw help come little', 'all her too goes make', 'she jump take walk what',
    'four five ride part your', 'use blue from this think', 'into don’t know many after',
  ]
  expected.forEach((list, index) => {
    const source = 'Phonics p. ' + (28 + 4 * index)
    const answers = sight.parts.filter(p => p.source === source)
      .flatMap(p => p.items.filter(i => i.kind === 'choice' && /(^| )___( |[.!?])/.test(i.prompt))
        .map(i => i.answer.toLowerCase()))
    assert.deepEqual(answers.sort(), list.split(' ').sort(), source)
  })
  const extra = sight.parts.filter(p => !p.source).flatMap(p => p.items.map(i => i.answer.toLowerCase()))
  assert.deepEqual(extra.sort(), expected.join(' ').split(' ').sort())
})

test('IT book questions have notes to look back at and follow the reading sequence', () => {
  const books = itSections.filter(s => s.readFirst)
  assert.deepEqual(books.map(s => s.id), ['frog', 'sunflower', 'animals'])
  for (const p of parts(books)) assert.equal(typeof p.aside, 'function', p.id)
  const plant = books.find(s => s.id === 'sunflower')
  assert.equal(items([plant]).find(i => i.prompt?.includes('page 64')).answer, 'Stems')
  const stages = items([plant]).find(i => i.kind === 'order').pieces
  assert.deepEqual(stages.map(s => s.split(' ')[0]), ['Plant', 'The', 'Stems', 'Buds', 'Sunflowers'])
})

test('IT sound blanks spell exactly the spoken word when answered', () => {
  const blanks = items(itSections).filter(i => i.speak && i.prompt?.includes('___'))
  assert.ok(blanks.length > 20)
  for (const i of blanks) assert.equal(i.prompt.replace('___', i.answer), i.speak, i.id)
})

test('IT distinguishes soft letters even when a word contains both c and g', () => {
  const sounds = page => Object.fromEntries(parts(itSections)
    .filter(p => p.source === 'Phonics p. ' + page)
    .flatMap(p => p.items.filter(i => i.kind === 'choice' && i.speak).map(i => [i.speak, i.answer])))
  assert.deepEqual(sounds(47), {
    rice: '/s/', cat: '/k/', mice: '/s/', face: '/s/', bug: '/g/', cage: '/j/', stage: '/j/',
  })
  assert.deepEqual(sounds(49), {
    cage: 'g sounds like j', face: 'c sounds like s', mice: 'c sounds like s', stage: 'g sounds like j',
  })
})

test('IT restores the workbook letter patterns, including missing vowels and final s', () => {
  const page = n => parts(itSections).filter(p => p.source === 'Phonics p. ' + n).flatMap(p => p.items)
  assert.deepEqual(page(29).filter(i => i.prompt.startsWith('___')).map(i => i.answer),
    ['fl', 'cr', 'dr', 'st'])
  assert.deepEqual(page(33).filter(i => i.kind === 'choice').map(i => i.speak).sort(),
    ['bath', 'fish', 'shell', 'throw'])
  for (const card of page(33).filter(i => i.kind === 'choice')) {
    assert.ok(card.speak.includes(card.answer), card.id)
    assert.ok(page(33).some(i => i.kind === 'write' && i.answer === card.speak), card.id)
  }
  assert.deepEqual(page(41).filter(i => i.prompt.includes('___')).map(i => i.prompt),
    ['b___l', 's___', 'sm___l', 't___k'])
  const vowels = page(44).filter(i => i.kind === 'choice' && /[a-z]___|___[a-z]/i.test(i.prompt))
  assert.deepEqual(vowels.map(i => i.prompt.replace('___', i.answer)), [
    'The sky is blue.', 'I got a letter from my friend.', 'May I use your pencil?',
    'This is my desk.', 'I think it will rain.',
  ])
  const sounds = page(37).find(i => i.kind === 'multi')
  assert.deepEqual(sounds.rows.map(r => [r.speak, r.answer]),
    [['cats', '/s/'], ['bugs', '/z/'], ['beds', '/z/'], ['cans', '/z/']])
})

test('LAW sentence pages keep other target words out of the prompts', () => {
  for (const section of [...itSections, ...ltSections].filter(s => /^(words|week)-\d+$/.test(s.id))) {
    const pages = section.parts.filter((p, index) => index === 0 || !p.source)
    for (const page of pages) {
      for (const card of page.items) {
        const words = ' ' + card.prompt.toLowerCase().replace(/[^a-z]+/g, ' ') + ' '
        for (const other of page.items) {
          if (card === other) continue
          assert.ok(!words.includes(' ' + other.answer.toLowerCase() + ' '),
            card.id + ' prints the answer to ' + other.id)
        }
      }
    }
  }
})

test('Spelling and punctuation clues disambiguate words and tone before grading', () => {
  const sounds = items(itSections).filter(i => i.speak === 'ball' && i.prompt === 'b___l')
  assert.equal(sounds.length, 1)
  assert.equal(sounds[0].picture, '⚽')
  const select = items(itSections).find(i => i.kind === 'select' && i.prompt.includes('duck'))
  assert.ok(select.answers.includes('book') && select.answers.includes('sock'))
  const lt = items(ltSections)
  const bean = lt.find(i => i.answer === 'dirt' && i.options?.includes('summer'))
  assert.match(bean.prompt, /dig a hole/i)
  const hats = lt.find(i => i.rows?.some(row => row.prompt === 'Please put on your hat___'))
  assert.match(hats.prompt, /calm request/i)
  assert.equal(hats.rows.at(-1).answer, '.')
})

test('Reading practice keeps clues separate and models answers in the requested form', () => {
  const all = [...itSections, ...ltSections]
  const page = id => parts(all).find(p => p.id === id)
  const planting = page('reading-skills/1').items
  assert.ok(!planting[0].prompt.includes('seed') && planting[2].pieces.some(p => p.includes('seed')))
  assert.ok(!page('animals/0').items.some(i => /\bcalf\b/i.test(i.prompt)))
  assert.doesNotMatch(page('poetry/1').title, /\bbeat\b/i)
  for (const card of page('frog/5').items) {
    assert.equal(card.answer.match(/[.?!]/g)?.length, 1, card.id)
  }
  const calvin = page('play-check/1').items.at(-1)
  assert.match(calvin.prompt, /never says/)
  assert.match(calvin.answer, /^Calvin never says/)
  for (const card of page('imperative/8').items) assert.match(card.answer, /^Example/)
})
