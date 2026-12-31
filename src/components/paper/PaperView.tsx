import { useEffect, useRef, useState } from 'react'
import { BearCheer } from '../bear/BearCheer'
import { celebrate } from '../celebrate'
import { Btn } from '../quiz/util'
import { face, gradeItem, isAnswered, responseCount, score, writingItems } from './grade'
import { PaperQuestion } from './items'
import { padPrefix, usePapers } from './store'
import type { Look, Passage, PaperPart, PaperRecord, PaperSection } from './types'

export const minutes = (ms: number) => `${Math.max(1, Math.round(ms / 60000))} min`

interface FlatPart {
  section: PaperSection
  si: number
  part: PaperPart
  /** Numbered through the whole paper, like the school's sheets (Part 1 … Part 18) */
  number: number
}

const flatten = (r: PaperRecord): FlatPart[] => {
  let n = 0
  return r.paper.sections.flatMap((section, si) => section.parts.map((part) => ({ section, si, part, number: ++n })))
}

/** Taking a paper → checking the writing → score; then looking back at any part. */
export function PaperView({
  examId,
  record,
  part,
  onPart,
  onExit,
  onNew,
}: {
  examId: string
  record: PaperRecord
  /** Part index; `parts.length` = the hand-in page; undefined = start (or the score once finished) */
  part?: number
  onPart: (part: number | undefined) => void
  onExit: () => void
  onNew: () => void
}) {
  const papers = usePapers(examId)
  const id = record.paper.id
  const parts = flatten(record)
  const handedIn = !!record.handedInAt
  const finished = !!record.finishedAt
  const index = part ?? (finished ? -1 : 0)

  // Time spent: counted every 10 s while the paper is open, visible and not handed in.
  useEffect(() => {
    if (handedIn) return
    const t = setInterval(() => {
      if (document.visibilityState === 'visible') papers.addTime(id, 10000)
    }, 10000)
    return () => clearInterval(t)
  }, [id, handedIn])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [index, handedIn, finished])

  // Celebrate once, when the paper becomes finished here.
  const wasFinished = useRef(finished)
  const [justFinished, setJustFinished] = useState(false)
  useEffect(() => {
    if (finished && !wasFinished.current) {
      const s = score(record)
      celebrate(s.earned / s.total >= 0.5)
      setJustFinished(true)
    }
    wasFinished.current = finished
  }, [finished])

  const { answered, total } = responseCount(parts.flatMap(p => p.part.items), record.answers)
  const written = writingItems(record).filter(({ item }) => isAnswered(item, record.answers[item.id]))
  const allChecked = written.every(({ item }) => record.marks[item.id] !== undefined)

  const handIn = () => {
    papers.handIn(id)
    if (written.length === 0) papers.finish(id)
    onPart(undefined)
  }

  const s = score(record)
  const header = (
    <header className="sticky top-0 z-10 -mx-4 border-b border-slate-200 bg-slate-50/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
      <div className="flex items-center gap-3">
        <Btn onClick={onExit}>← Papers</Btn>
        <h1 className="flex-1 truncate text-2xl font-bold">{record.paper.title}</h1>
        <span className="text-lg whitespace-nowrap text-slate-600">
          {finished ? `${s.earned}/${s.total}` : `${answered}/${total} answered`} · ⏱ {minutes(record.elapsedMs)}
        </span>
      </div>
      {(!handedIn || finished) && (
        <PartNav
          record={record}
          parts={parts}
          index={index}
          graded={finished}
          onPart={(i) => onPart(i < 0 ? undefined : i)}
        />
      )}
    </header>
  )

  let body
  if (handedIn && !finished)
    body = (
      <CheckWriting
        record={record}
        examId={examId}
        allChecked={allChecked}
        onDone={() => {
          papers.finish(id)
          onPart(undefined)
        }}
      />
    )
  else if (finished && index < 0)
    body = <Score record={record} parts={parts} bear={justFinished} onPart={onPart} onNew={onNew} onExit={onExit} />
  else if (!finished && index >= parts.length)
    body = <HandIn record={record} parts={parts} onPart={onPart} onHandIn={handIn} />
  else {
    const fp = parts[Math.min(index, parts.length - 1)]
    body = (
      <>
        <PartBody record={record} examId={examId} fp={fp} graded={finished} />
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {index > 0 && <Btn onClick={() => onPart(index - 1)}>← Part {fp.number - 1}</Btn>}
          <span className="flex-1" />
          {finished ? (
            <Btn tone="primary" onClick={() => onPart(index < parts.length - 1 ? index + 1 : undefined)}>
              {index < parts.length - 1 ? `Part ${fp.number + 1} →` : '🏁 My score'}
            </Btn>
          ) : (
            <Btn tone="primary" onClick={() => onPart(index + 1)}>
              {index < parts.length - 1 ? `Part ${fp.number + 1} →` : '🏁 Hand in →'}
            </Btn>
          )}
        </div>
      </>
    )
  }

  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 sm:px-6">
      {header}
      {body}
    </main>
  )
}

/** ◀ [Part dropdown] ▶ and a bar per part (green = all answered / all right). */
function PartNav({
  record,
  parts,
  index,
  graded,
  onPart,
}: {
  record: PaperRecord
  parts: FlatPart[]
  index: number
  graded: boolean
  onPart: (i: number) => void
}) {
  const END = parts.length
  const last = graded ? -1 : END
  const state = (p: PaperPart) => {
    if (graded) {
      const g = p.items.map((it) => gradeItem(it, record.answers[it.id], record.marks[it.id]))
      const e = g.reduce((n, x) => n + (x?.earned ?? 0), 0)
      const t = g.reduce((n, x) => n + (x?.total ?? 0), 0)
      return e === t ? 'good' : e > 0 ? 'some' : 'bad'
    }
    const { answered, total } = responseCount(p.items, record.answers)
    return answered === total ? 'good' : answered > 0 ? 'some' : 'none'
  }
  const mark = { good: ' ✅', some: graded ? ' 🔸' : ' ✏️', bad: ' ❌', none: '' }
  const color = { good: 'bg-emerald-500', some: 'bg-amber-400', bad: 'bg-rose-500', none: 'bg-slate-200' }
  const cur = index < 0 ? -1 : index
  return (
    <>
      <div className="mt-2 flex items-center gap-2">
        <Btn disabled={cur === 0} onClick={() => onPart(cur < 0 ? parts.length - 1 : cur - 1)}>
          ◀
        </Btn>
        <select
          aria-label="Go to part"
          value={cur}
          onChange={(e) => onPart(Number(e.target.value))}
          className="min-h-12 min-w-0 flex-1 rounded-xl border-2 border-slate-300 bg-white px-3 text-lg"
        >
          {parts.map((fp, i) => (
            <option key={fp.part.items[0]?.id ?? i} value={i}>
              Part {fp.number} of {parts.length}: {fp.part.title.slice(0, 40)}
              {fp.part.title.length > 40 ? '…' : ''}
              {mark[state(fp.part)]}
            </option>
          ))}
          <option value={last}>{graded ? '🏁 My score' : '🏁 Hand in'}</option>
        </select>
        <Btn disabled={cur === last} onClick={() => onPart(cur === parts.length - 1 ? last : cur + 1)}>
          ▶
        </Btn>
      </div>
      <div className="mt-2 flex h-2 gap-px overflow-hidden rounded-full" aria-hidden>
        {parts.map((fp, i) => (
          <span
            key={i}
            className={`flex-1 ${i === cur ? 'bg-indigo-500' : color[state(fp.part)]}`}
          />
        ))}
      </div>
    </>
  )
}

const LOOK: Record<Look, string> = {
  title: 'text-center text-3xl font-bold',
  heading: 'mt-3 text-2xl font-bold text-rose-700',
  text: 'text-2xl leading-relaxed',
  label: 'inline-block border-2 border-slate-800 bg-white px-3 text-xl',
  caption: 'text-lg italic text-slate-600',
  picture: 'text-lg text-slate-500',
}

export function PassageBox({ passage }: { passage: Passage }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="mt-4 rounded-2xl border-2 border-amber-200 bg-amber-50 p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <h3 className="flex-1 text-2xl font-bold">📖 {passage.title}</h3>
        <Btn onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Show'}</Btn>
      </div>
      {passage.source && <p className="text-lg text-slate-500">{passage.source}</p>}
      {open && (
        <div className={passage.panels ? 'mt-3 grid gap-3 sm:grid-cols-2' : 'mt-3 space-y-2'}>
          {passage.blocks.map((b, i) => (
            <p key={i} className={`${LOOK[b.look]} whitespace-pre-line ${passage.panels ? 'rounded-xl border-2 border-slate-700 bg-white p-3' : 'flow-root'}`}>
              {b.image && <img alt={b.image.alt} src={b.image.src} className={passage.panels ? 'mx-auto mb-2 h-36 object-contain' : 'float-right ml-3 max-h-36 w-1/4 object-contain'} />}
              {b.text}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}

function WordBank({ words }: { words: string[] }) {
  return (
    <div className="my-3 flex flex-wrap justify-around gap-3 rounded-xl border-2 border-slate-800 bg-white p-3 text-2xl font-semibold">
      {words.map((w) => (
        <span key={w}>{w}</span>
      ))}
    </div>
  )
}

function PartBody({
  record,
  examId,
  fp,
  graded,
}: {
  record: PaperRecord
  examId: string
  fp: FlatPart
  graded: boolean
}) {
  const papers = usePapers(examId)
  const id = record.paper.id
  const { part } = fp
  return (
    <>
      <p className="mt-5 text-lg font-semibold text-slate-600">{fp.section.title}</p>
      <h2 className="mt-1 text-2xl font-semibold text-indigo-900">
        Part {fp.number}: {part.title}
      </h2>
      {part.bank && <WordBank words={part.bank} />}
      {part.passage && <PassageBox passage={part.passage} />}
      <div className="mt-6 space-y-6">
        {part.items.map((item, i) => (
          <PaperQuestion
            key={item.id}
            item={item}
            number={i + 1}
            answer={record.answers[item.id]}
            onAnswer={(a) => papers.answer(id, item.id, a)}
            graded={graded}
            mark={record.marks[item.id]}
            onMark={(right) => papers.mark(id, item.id, right)}
            padPrefix={padPrefix(id)}
          />
        ))}
      </div>
    </>
  )
}

function HandIn({
  record,
  parts,
  onPart,
  onHandIn,
}: {
  record: PaperRecord
  parts: FlatPart[]
  onPart: (i: number) => void
  onHandIn: () => void
}) {
  const open = parts
    .map((fp, i) => {
      const { answered, total } = responseCount(fp.part.items, record.answers)
      return { fp, i, left: total - answered }
    })
    .filter((x) => x.left > 0)
  return (
    <div className="mt-8 rounded-2xl bg-white p-6 text-center shadow-sm">
      <div className="text-7xl">🏁</div>
      <p className="mt-3 text-3xl font-bold">Ready to hand in?</p>
      <p className="mt-2 text-xl text-slate-600">Check your work first! After you hand in, you can't change your answers.</p>
      {open.length > 0 && (
        <div className="mt-5 text-left">
          <p className="text-xl font-semibold text-rose-700">Not answered yet:</p>
          <ul className="mt-2 space-y-2">
            {open.map(({ fp, i, left }) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => onPart(i)}
                  className="min-h-12 w-full rounded-xl border-2 border-slate-200 px-4 text-left text-xl active:bg-indigo-50"
                >
                  Part {fp.number}: {fp.part.title} — <b>{left}</b> left
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-6">
        <Btn tone="primary" onClick={onHandIn}>
          🏁 Hand in my paper
        </Btn>
      </div>
    </div>
  )
}

function CheckWriting({
  record,
  examId,
  allChecked,
  onDone,
}: {
  record: PaperRecord
  examId: string
  allChecked: boolean
  onDone: () => void
}) {
  const papers = usePapers(examId)
  const id = record.paper.id
  const items = writingItems(record)
  let n = 0
  return (
    <>
      <div className="mt-6 rounded-2xl bg-amber-50 p-5">
        <h2 className="text-2xl font-bold">✍️ Check the writing</h2>
        <p className="mt-1 text-xl text-slate-700">
          A grown-up looks at each answer (and the model answer) and taps ✓ Right or ✗ Not yet. The tap questions are
          already marked.
        </p>
      </div>
      <div className="mt-6 space-y-6">
        {items.map(({ item, part }) => (
          <div key={item.id}>
            <p className="mb-3 text-lg font-semibold text-slate-600">{part.title}</p>
            {part.bank && <WordBank words={part.bank} />}
            <PaperQuestion
              item={item}
              number={++n}
              answer={record.answers[item.id]}
              onAnswer={() => {}}
              graded
              mark={record.marks[item.id]}
              onMark={(right) => papers.mark(id, item.id, right)}
              padPrefix={padPrefix(id)}
            />
          </div>
        ))}
      </div>
      <div className="mt-8 flex justify-end">
        <Btn tone="primary" disabled={!allChecked} onClick={onDone}>
          {allChecked ? '🏁 See my score' : 'Check every answer first'}
        </Btn>
      </div>
    </>
  )
}

function Score({
  record,
  parts,
  bear,
  onPart,
  onNew,
  onExit,
}: {
  record: PaperRecord
  parts: FlatPart[]
  bear: boolean
  onPart: (i: number) => void
  onNew: () => void
  onExit: () => void
}) {
  const s = score(record)
  const pct = s.total ? s.earned / s.total : 0
  const partPoints = (p: PaperPart) =>
    p.items.reduce(
      (acc, it) => {
        const g = gradeItem(it, record.answers[it.id], record.marks[it.id])
        return { earned: acc.earned + (g?.earned ?? 0), total: acc.total + (g?.total ?? 0) }
      },
      { earned: 0, total: 0 },
    )
  return (
    <div className="mt-6 space-y-6">
      {bear && <BearCheer correct={s.earned} total={s.total} />}
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
        <div className="text-8xl">{face(pct)}</div>
        <p className="mt-3 text-4xl font-bold">
          {s.earned} / {s.total} points
        </p>
        <p className="mt-1 text-2xl text-slate-600">
          {Math.round(pct * 100)}% · ⏱ {minutes(record.elapsedMs)}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Btn tone="primary" onClick={onNew}>
            📝 New paper
          </Btn>
          <Btn onClick={onExit}>← Papers</Btn>
        </div>
      </div>
      {record.paper.sections.map((section, si) => {
        const ss = score(record, si)
        return (
          <div key={si} className="rounded-2xl bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-baseline gap-3">
              <h3 className="flex-1 text-xl font-bold">{section.title}</h3>
              <span className="text-xl font-semibold">
                {ss.earned}/{ss.total}
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {parts
                .map((fp, i) => ({ fp, i }))
                .filter(({ fp }) => fp.si === si)
                .map(({ fp, i }) => {
                  const pp = partPoints(fp.part)
                  const ok = pp.earned === pp.total
                  return (
                    <li key={i}>
                      <button
                        type="button"
                        onClick={() => onPart(i)}
                        className={`flex min-h-12 w-full items-center gap-3 rounded-xl border-2 px-4 text-left text-lg active:bg-indigo-50 ${
                          ok ? 'border-emerald-200' : 'border-rose-200 bg-rose-50/40'
                        }`}
                      >
                        <span className="flex-1">
                          Part {fp.number}: {fp.part.title}
                        </span>
                        <span className="font-semibold whitespace-nowrap">
                          {ok ? '✅' : '❌'} {pp.earned}/{pp.total}
                        </span>
                      </button>
                    </li>
                  )
                })}
            </ul>
          </div>
        )
      })}
      <p className="text-center text-lg text-slate-500">Tap a part to look back at your answers.</p>
    </div>
  )
}
