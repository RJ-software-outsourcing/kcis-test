import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { createServer } from 'vite'

// Exercise the real scene and bear schedulers without requiring audio hardware.
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null, ws: false },
})
after(() => vite.close())

const events = []
const contexts = []
const param = {
  setValueAtTime(value) { assert.ok(Number.isFinite(value)) },
  exponentialRampToValueAtTime(value) { assert.ok(value > 0 && Number.isFinite(value)) },
}
function node(type) {
  return {
    connect(destination) { return destination },
    start(time = 0) { events.push({ type, time, buffer: this.buffer }) },
    stop(time) { assert.ok(time > 0) },
    frequency: { ...param }, gain: { ...param },
  }
}
class Context {
  state = 'suspended'
  sampleRate = 48000
  currentTime = 10
  destination = {}
  constructor() { contexts.push(this) }
  async resume() {
    this.state = 'running'
    this.onstatechange?.()
  }
  async close() { this.state = 'closed' }
  createBuffer(_, length) { return { length, getChannelData: () => new Float32Array(length) } }
  createOscillator() { return node('tone') }
  createBufferSource() { return node('buffer') }
  createGain() { return node('gain') }
  createBiquadFilter() { return node('filter') }
}

const spoken = []
globalThis.window = Object.assign(new EventTarget(), {
  AudioContext: Context,
  speechSynthesis: {
    getVoices: () => [],
    speak(u) { spoken.push(u) },
    resume() { this.paused = false },
  },
})
globalThis.document = new EventTarget()
globalThis.SpeechSynthesisUtterance = class {
  constructor(text) { this.text = text }
}
const scenes = await vite.ssrLoadModule('/src/components/celebrate/celebrations.ts')
const bear = await vite.ssrLoadModule('/src/components/bear/bearSounds.ts')
const { audio } = await vite.ssrLoadModule('/src/components/celebrate/audio.ts')

test('A tap followed by a click primes speech once and unlocks the sound effects', () => {
  window.dispatchEvent(new Event('touchend'))
  window.dispatchEvent(new Event('click'))
  assert.equal(spoken.length, 1)
  assert.equal(spoken[0].volume, 0)
  assert.equal(contexts.length, 1)
  assert.equal(audio().state, 'running')
  assert.equal(events.length, 1)
})

test('Every correct animation, retry animation and bear action schedules sound', () => {
  const check = (label, play) => {
    events.length = 0
    play()
    assert.ok(events.some(event => event.time >= 10 &&
      (event.type === 'tone' || event.buffer?.length > 1)), label)
  }
  for (const kind of [...scenes.CELEBRATIONS, ...scenes.OOPS]) {
    check(kind, () => scenes.playSceneSound(kind))
  }
  check('appear', bear.bearAppear)
  check('drag', bear.bearSqueak)
  check('fly', () => bear.bearWhoosh(0.5))
  check('wheee', bear.bearWheee)
})

test('Speech, a background interruption and a closed context are recoverable', async () => {
  const first = audio()
  window.speechSynthesis.paused = true
  bear.bearSay('Great job!')
  assert.equal(window.speechSynthesis.paused, false)
  const voice = spoken.at(-1)
  assert.equal(voice.text, 'Great job!')
  assert.equal(voice.lang, 'en-US')
  first.state = 'interrupted'
  first.onstatechange()
  voice.onend()
  assert.equal(first.state, 'running')
  first.state = 'suspended'
  first.onstatechange()
  document.dispatchEvent(new Event('visibilitychange'))
  assert.equal(first.state, 'running')
  await first.close()
  window.dispatchEvent(new Event('pointerup'))
  assert.notEqual(audio(), first)
  assert.equal(audio().state, 'running')
})

test('A speech error can restore sound, but waits while the page is hidden', () => {
  const context = audio()
  bear.bearSay('Try again!')
  context.state = 'interrupted'
  context.onstatechange()
  document.hidden = true
  spoken.at(-1).onerror()
  assert.equal(context.state, 'interrupted')
  document.hidden = false
  window.dispatchEvent(new Event('pageshow'))
  assert.equal(context.state, 'running')
  context.state = 'suspended'
  context.onstatechange()
  spoken.at(-1).onerror()
  assert.equal(context.state, 'running')
})

test('A stalled audio session is replaced on a later tap, once per gesture', t => {
  let now = 100
  t.mock.method(performance, 'now', () => now)
  const stalled = audio()
  const count = contexts.length
  stalled.state = 'interrupted'
  stalled.onstatechange()
  stalled.resume = () => new Promise(() => {})
  window.dispatchEvent(new Event('pageshow'))
  now += 100
  window.dispatchEvent(new Event('touchend'))
  assert.equal(contexts.length, count)
  now += 1100
  window.dispatchEvent(new Event('pointerup'))
  window.dispatchEvent(new Event('click'))
  assert.equal(contexts.length, count + 1)
  assert.equal(stalled.state, 'closed')
  assert.equal(audio().state, 'running')
  events.length = 0
  bear.bearAppear()
  assert.ok(events.some(e => e.type === 'tone'))
})
