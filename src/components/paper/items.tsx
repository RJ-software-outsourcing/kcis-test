import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { HandwritingPad } from '../quiz/HandwritingPad'
import type { ChoiceItem, MultiItem, OrderItem, QuizImage, SelectItem, WriteItem } from '../quiz/types'
import { Btn, SpeakButton, WithBlanks, seededRandom, shuffle } from '../quiz/util'
import { gradeItem, selectTargets } from './grade'
import type { Answer, Look, PaperItem, PiecesItem } from './types'

type WithId<T> = T & { id: string }

export interface ItemProps {
  item: PaperItem
  number: number
  answer?: Answer
  onAnswer: (a: Answer) => void
  /** Handed in: show what is right and wrong, no more changes */
  graded: boolean
  /** Grown-up's check of a handwriting answer */
  mark?: boolean
  onMark?: (right: boolean) => void
  /** localStorage key prefix for handwriting */
  padPrefix: string
}

/** Same order on every visit (the paper can be continued later): seeded by the item id. */
function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}
const stableShuffle = <T,>(arr: readonly T[], key: string) => shuffle(arr, seededRandom(hash(key)))

export function PaperQuestion(p: ItemProps) {
  const { item } = p
  switch (item.kind) {
    case 'choice':
      return <Choice {...p} item={item} />
    case 'multi':
      return <Multi {...p} item={item} />
    case 'match':
      return <Match {...p} item={item} />
    case 'select':
      return <Select {...p} item={item} />
    case 'pieces':
      return <Pieces {...p} item={item} />
    case 'order':
      return <Order {...p} item={item} />
    case 'write':
      return <Write {...p} item={item} />
  }
}

function Frame({ p, children }: { p: ItemProps; children: ReactNode }) {
  const g = p.graded ? gradeItem(p.item, p.answer, p.mark) : undefined
  const border = !g
    ? 'border-slate-200'
    : g.earned === g.total
      ? 'border-emerald-400'
      : g.earned > 0
        ? 'border-amber-400'
        : 'border-rose-400'
  return (
    <div className={`relative rounded-2xl border-2 bg-white p-4 shadow-sm sm:p-5 ${border}`}>
      <span className="absolute -top-3 -left-3 flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold text-white shadow">
        {p.number}
      </span>
      {g && (
        <span className="absolute -top-3 right-3 rounded-full bg-white px-2 text-lg font-semibold text-slate-700 shadow">
          {g.earned === g.total ? '✅' : '❌'} {g.earned}/{g.total}
        </span>
      )}
      {children}
    </div>
  )
}

/** Option button: picked (blue) while taking the paper; green/red once handed in. */
function optionTone(picked: boolean, right: boolean, graded: boolean) {
  if (!graded) return picked ? 'border-indigo-600 bg-indigo-100 text-indigo-900' : 'border-slate-300 bg-white active:bg-indigo-50'
  if (right) return picked ? 'border-emerald-500 bg-emerald-100 text-emerald-900' : 'border-emerald-500 border-dashed text-emerald-800'
  return picked ? 'border-rose-500 bg-rose-100 text-rose-900 line-through' : 'border-slate-200 text-slate-400'
}

function Pictures({ images }: { images?: QuizImage[] }) {
  if (!images?.length) return null
  return (
    <div className="flex justify-center gap-2">
      {images.map(im => <img key={im.src} className="h-44 max-w-full object-contain" src={im.src} alt={im.alt} />)}
    </div>
  )
}

function Choice({ item, ...p }: ItemProps & { item: WithId<ChoiceItem> }) {
  const options = useMemo(() => (item.keepOrder ? item.options : stableShuffle(item.options, item.id)), [item])
  const value = p.answer?.kind === 'choice' ? p.answer.value : undefined
  const pick = (o: string) => !p.graded && p.onAnswer({ kind: 'choice', value: o })
  const col = options.some((o) => o.length > 24)
  return (
    <Frame p={{ ...p, item }}>
      <Pictures images={item.images} />
      {item.picture && (
        <div className="flex justify-center text-7xl leading-none select-none" aria-hidden>
          {item.picture}
        </div>
      )}
      {(item.prompt || item.speak) && (
        <div className="mt-2 flex items-start gap-3">
          {item.prompt && (
            <p className="flex-1 text-2xl leading-relaxed whitespace-pre-line">
              <WithBlanks text={item.prompt} fill={p.graded ? (item.fills ?? item.answer) : value && !item.fills ? value : undefined} />
            </p>
          )}
          {item.speak && <SpeakButton text={item.speak} />}
        </div>
      )}
      <div className={`mt-4 flex gap-3 ${col ? 'flex-col' : 'flex-wrap'}`}>
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => pick(o)}
            className={`flex min-h-14 items-center gap-3 rounded-xl border-2 px-4 py-2 text-left text-2xl ${optionTone(value === o, o === item.answer, p.graded)}`}
          >
            {col && <span className="text-xl">{value === o ? '●' : '○'}</span>}
            <span>{o}</span>
          </button>
        ))}
      </div>
    </Frame>
  )
}

function Multi({ item, ...p }: ItemProps & { item: WithId<MultiItem> }) {
  const value = p.answer?.kind === 'multi' ? p.answer.value : []
  const pick = (i: number, o: string) => {
    if (p.graded) return
    const next = item.rows.map((_, j) => value[j] ?? null)
    next[i] = o
    p.onAnswer({ kind: 'multi', value: next })
  }
  return (
    <Frame p={{ ...p, item }}>
      {item.prompt && <p className="mb-3 text-2xl leading-relaxed">{item.prompt}</p>}
      <div className="space-y-3">
        {item.rows.map((row, i) => {
          const options = row.options ?? item.options ?? []
          const ok = value[i] === row.answer
          return (
            <div
              key={i}
              className={`flex flex-wrap items-center gap-3 rounded-xl border-2 p-3 ${
                p.graded ? (ok ? 'border-emerald-300 bg-emerald-50/50' : 'border-rose-300 bg-rose-50/50') : 'border-slate-200'
              }`}
            >
              <span className="w-6 text-xl font-bold text-slate-400">{i + 1}.</span>
              {row.speak && <SpeakButton text={row.speak} />}
              {row.prompt && (
                <span className="text-2xl leading-relaxed">
                  <WithBlanks text={row.prompt} fill={p.graded ? row.answer : (value[i] ?? undefined)} />
                </span>
              )}
              <span className="flex flex-1 flex-wrap justify-end gap-2">
                {options.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => pick(i, o)}
                    className={`min-h-14 min-w-14 rounded-xl border-2 px-4 text-2xl ${optionTone(value[i] === o, o === row.answer, p.graded)}`}
                  >
                    {o}
                  </button>
                ))}
              </span>
            </div>
          )
        })}
      </div>
    </Frame>
  )
}

const PAIR_COLORS = ['bg-amber-200', 'bg-sky-200', 'bg-lime-200', 'bg-pink-200', 'bg-violet-200', 'bg-orange-200']

function Match({ item, ...p }: ItemProps & { item: Extract<PaperItem, { kind: 'match' }> }) {
  const rights = useMemo(() => item.rightOrder ?? stableShuffle(item.pairs.map((x) => x.right), item.id), [item])
  const assign = p.answer?.kind === 'match' ? p.answer.value : {}
  const [selected, setSelected] = useState<number | null>(null)
  const tapRight = (r: string) => {
    if (p.graded || selected === null) return
    const next = Object.fromEntries(Object.entries(assign).filter(([, v]) => v !== r))
    next[selected] = r
    p.onAnswer({ kind: 'match', value: next })
    setSelected(null)
  }
  return (
    <Frame p={{ ...p, item }}>
      {!p.graded && <p className="mb-3 text-lg text-slate-600">Tap a word, then tap what it matches.</p>}
      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,5fr)] gap-x-4 gap-y-3">
        <div className="space-y-3">
          {item.pairs.map((x, i) => (
            <button
              key={x.left}
              type="button"
              onClick={() => !p.graded && setSelected(selected === i ? null : i)}
              className={`flex ${item.rightImages ? 'min-h-28' : 'min-h-16'} w-full items-center gap-2 rounded-xl border-2 px-3 text-left text-2xl font-semibold ${
                selected === i ? 'border-indigo-600 ring-4 ring-indigo-200' : 'border-slate-300'
              } ${assign[i] ? PAIR_COLORS[i % PAIR_COLORS.length] : 'bg-white'}`}
            >
              <span className="flex-1">{x.left}</span>
              {p.graded && <span>{assign[i] === x.right ? '✅' : '❌'}</span>}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {rights.map((r) => {
            const im = item.rightImages?.[r]
            const owner = Object.entries(assign).find(([, v]) => v === r)?.[0]
            const oi = owner === undefined ? undefined : Number(owner)
            return (
              <button
                key={r}
                type="button"
                onClick={() => tapRight(r)}
                className={`flex ${im ? 'min-h-28' : 'min-h-16'} w-full items-center gap-2 rounded-xl border-2 border-slate-300 px-3 py-2 text-left ${
                  /[a-z]/i.test(r) ? 'text-xl' : 'text-4xl'
                } ${
                  oi !== undefined ? PAIR_COLORS[oi % PAIR_COLORS.length] : 'bg-white'
                }`}
              >
                {im ? <img className="h-24 min-w-0 flex-1 object-contain" src={im.src} alt={im.alt} /> : <span className="flex-1">{r}</span>}
                {oi !== undefined && (
                  <span className="rounded-lg bg-white/70 px-2 text-base font-semibold">{item.pairs[oi].left}</span>
                )}
              </button>
            )
          })}
        </div>
      </div>
      {p.graded && item.pairs.some((x, i) => assign[i] !== x.right) && (
        <ul className="mt-4 space-y-1 rounded-xl bg-emerald-50 p-3 text-xl text-emerald-900">
          {item.pairs
            .filter((x, i) => assign[i] !== x.right)
            .map((x) => (
              <li key={x.left}>
                ✓ <b>{x.left}</b> → {x.right}
              </li>
            ))}
        </ul>
      )}
    </Frame>
  )
}

function toggle(list: number[], i: number) {
  return list.includes(i) ? list.filter((x) => x !== i) : [...list, i]
}

/** Tapped piece: blue while taking; once handed in, green = right, red = wrong, dashed = missed. */
function tapTone(on: boolean, target: boolean, optional: boolean, graded: boolean) {
  if (!graded) return on ? 'border-indigo-600 bg-indigo-100' : 'border-transparent bg-slate-50'
  if (on) return target || optional ? 'border-emerald-500 bg-emerald-100' : 'border-rose-500 bg-rose-100'
  return target ? 'border-dashed border-amber-500 bg-amber-50' : 'border-transparent'
}

function Select({ item, ...p }: ItemProps & { item: WithId<SelectItem> }) {
  const { tokens, isTarget, isOptional } = useMemo(() => selectTargets(item), [item])
  const value = p.answer?.kind === 'select' ? p.answer.value : []
  return (
    <Frame p={{ ...p, item }}>
      {item.prompt && <p className="text-xl font-semibold text-slate-700">{item.prompt}</p>}
      <p className="mt-3 flex flex-wrap gap-2 text-2xl leading-relaxed">
        {tokens.map((t, i) => (
          <button
            key={i}
            type="button"
            onClick={() => !p.graded && p.onAnswer({ kind: 'select', value: toggle(value, i) })}
            className={`min-h-12 rounded-lg border-2 px-2 ${tapTone(value.includes(i), isTarget(i), isOptional(i), p.graded)}`}
          >
            {t}
          </button>
        ))}
      </p>
      {p.graded && <MissedNote />}
    </Frame>
  )
}

const MissedNote = () => (
  <p className="mt-3 text-lg text-slate-600">
    <span className="rounded border-2 border-dashed border-amber-500 bg-amber-50 px-2">dashed</span> = should have been
    tapped
  </p>
)

const LOOK: Record<Look, string> = {
  title: 'text-3xl font-bold text-center',
  heading: 'text-2xl font-bold text-rose-700',
  text: 'text-xl',
  label: 'inline-block border-2 border-slate-800 bg-white px-3 text-xl',
  caption: 'text-lg italic text-slate-600',
  picture: 'text-lg text-slate-500',
}

function Pieces({ item, ...p }: ItemProps & { item: WithId<PiecesItem> }) {
  const value = p.answer?.kind === 'pieces' ? p.answer.value : []
  const targets = new Set(item.answers)
  return (
    <Frame p={{ ...p, item }}>
      {item.prompt && <p className="text-xl font-semibold text-slate-700">{item.prompt}</p>}
      <div className="mt-3 flex flex-col items-start gap-2">
        {item.pieces.map((x, i) => (
          <button
            key={i}
            type="button"
            onClick={() => !p.graded && p.onAnswer({ kind: 'pieces', value: toggle(value, i) })}
            className={`min-h-12 rounded-lg border-2 px-2 py-1 text-left ${
              x.look === 'title' ? 'self-stretch' : ''
            } ${tapTone(value.includes(i), targets.has(i), false, p.graded)}`}
          >
            <span className={LOOK[x.look]}>{x.text}</span>
          </button>
        ))}
      </div>
      {p.graded && <MissedNote />}
    </Frame>
  )
}

function Order({ item, ...p }: ItemProps & { item: WithId<OrderItem> }) {
  const pool = useMemo(() => stableShuffle(item.pieces.map((_, i) => i), item.id), [item])
  const order = p.answer?.kind === 'order' ? p.answer.value : []
  const set = (v: number[]) => !p.graded && p.onAnswer({ kind: 'order', value: v })
  const v = item.vertical
  const piece = (i: number, onClick: () => void, tone: string) => (
    <button
      key={i}
      type="button"
      onClick={onClick}
      className={`min-h-12 rounded-xl border-2 px-3 py-2 text-left text-2xl ${tone} ${v ? 'w-full' : ''}`}
    >
      {item.pieces[i]}
    </button>
  )
  const ok = (pos: number, i: number) => item.pieces[i] === item.pieces[pos]
  return (
    <Frame p={{ ...p, item }}>
      {item.prompt && <p className="text-xl font-semibold text-slate-700">{item.prompt}</p>}
      <div className={`mt-3 flex min-h-16 gap-2 rounded-xl border-2 border-dashed border-slate-300 p-2 ${v ? 'flex-col' : 'flex-wrap'}`}>
        {order.length === 0 && <span className="self-center px-2 text-lg text-slate-400">Tap the pieces below in order.</span>}
        {order.map((x, pos) => (
          <div key={x} className={`flex items-center gap-2 ${v ? '' : 'contents'}`}>
            {v && <span className="w-8 text-xl font-bold text-slate-500">{pos + 1}.</span>}
            {piece(
              x,
              () => set(order.filter((y) => y !== x)),
              p.graded ? (ok(pos, x) ? 'border-emerald-500 bg-emerald-50' : 'border-rose-500 bg-rose-50') : 'border-indigo-400 bg-indigo-50',
            )}
          </div>
        ))}
      </div>
      {!p.graded && (
        <div className={`mt-3 flex gap-2 ${v ? 'flex-col' : 'flex-wrap'}`}>
          {pool.filter((x) => !order.includes(x)).map((x) => piece(x, () => set([...order, x]), 'border-slate-300 bg-white'))}
        </div>
      )}
      {!p.graded && order.length > 0 && (
        <div className="mt-3">
          <Btn onClick={() => set([])}>Clear</Btn>
        </div>
      )}
      {p.graded && gradeItem(item, p.answer)?.earned !== 1 && (
        <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-xl text-emerald-900">✓ {item.pieces.join(v ? ' → ' : ' ')}</p>
      )}
    </Frame>
  )
}

function Write({ item, ...p }: ItemProps & { item: WithId<WriteItem> }) {
  const written = p.answer?.kind === 'write' && p.answer.strokes > 0
  const pad = `${p.padPrefix}${item.id}`
  return (
    <Frame p={{ ...p, item }}>
      <Pictures images={item.images} />
      {item.picture && (
        <div className="flex justify-center text-7xl leading-none select-none" aria-hidden>
          {item.picture}
        </div>
      )}
      {(item.prompt || item.speak) && (
        <div className="mt-2 flex items-start gap-3">
          {item.prompt && (
            <p className="flex-1 text-2xl leading-relaxed whitespace-pre-line">
              <WithBlanks text={item.prompt} />
            </p>
          )}
          {item.speak && <SpeakButton text={item.speak} label={item.prompt ? undefined : 'Listen'} />}
        </div>
      )}
      {item.lines !== 0 && (
        <div className="mt-3">
          <HandwritingPad
            id={pad}
            lines={item.lines}
            persist
            readOnly={p.graded}
            onChange={(n) => p.onAnswer({ kind: 'write', strokes: n })}
          />
        </div>
      )}
      {p.graded && (
        <div className="mt-3 space-y-3 text-xl">
          {item.answer && (
            <p>
              Model answer:{' '}
              <span className="rounded-xl bg-amber-50 px-3 py-1 text-2xl font-bold text-amber-900">{item.answer}</span>
            </p>
          )}
          {!written ? (
            <p className="font-semibold text-rose-700">❌ Not written.</p>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-lg text-slate-600">
                {item.speak && !item.prompt
                  ? 'Grown-up: is every letter right?'
                  : 'Grown-up: check the meaning, spelling and punctuation. Other sensible answers can be right.'}
              </span>
              <Btn tone={p.mark === true ? 'good' : 'plain'} onClick={() => p.onMark?.(true)}>
                ✓ Right
              </Btn>
              <Btn tone={p.mark === false ? 'bad' : 'plain'} onClick={() => p.onMark?.(false)}>
                ✗ Not yet
              </Btn>
            </div>
          )}
        </div>
      )}
    </Frame>
  )
}
