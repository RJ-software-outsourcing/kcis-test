import { useState } from 'react'
import type { ReactNode } from 'react'
import { Btn } from '../quiz/util'
import { answeredCount, face, score } from './grade'
import { errorRate, weakStats } from './generate'
import { minutes } from './PaperView'
import { loadWriting, saveWriting, usePapers } from './store'
import type { Blueprint, PaperRecord, Track } from './types'

const date = (t: number) =>
  new Date(t).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

/** "✍️ Writing parts" checkbox + "📝 Make a new paper". */
function NewPaper({ examId, onNew, label }: { examId: string; onNew: (writing: boolean) => void; label: string }) {
  const [writing, setWriting] = useState(() => loadWriting(examId))
  return (
    <div className="mt-6 rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-5">
      <label className="flex min-h-12 items-center gap-3 text-xl">
        <input
          type="checkbox"
          checked={writing}
          onChange={(e) => {
            setWriting(e.target.checked)
            saveWriting(examId, e.target.checked)
          }}
          className="h-7 w-7 accent-indigo-600"
        />
        <span>
          ✍️ <b>Writing parts</b> (Apple Pencil or finger)
          <span className="block text-lg text-slate-600">
            Untick to answer everything by tapping (writing parts become tap questions).
          </span>
        </span>
      </label>
      <div className="mt-4">
        <Btn tone="primary" onClick={() => onNew(writing)}>
          📝 {label}
        </Btn>
      </div>
    </div>
  )
}

function PaperRow({
  record,
  onOpen,
  onDelete,
}: {
  record: PaperRecord
  onOpen: () => void
  onDelete: () => void
}) {
  const [confirm, setConfirm] = useState(false)
  const items = record.paper.sections.reduce((n, s) => n + s.parts.reduce((m, p) => m + p.items.length, 0), 0)
  const s = score(record)
  const pct = s.total ? s.earned / s.total : 0
  const status = record.finishedAt
    ? `${face(pct)} ${s.earned}/${s.total} points (${Math.round(pct * 100)}%)`
    : record.handedInAt
      ? '✍️ Handed in — check the writing'
      : `✏️ ${answeredCount(record)} of ${items} answered`
  return (
    <li className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-4">
      <button type="button" onClick={onOpen} className="min-h-12 flex-1 text-left">
        <span className="block text-xl font-bold">{record.paper.title}</span>
        <span className="block text-lg text-slate-600">
          {date(record.paper.createdAt)} · ⏱ {minutes(record.elapsedMs)}
          {!record.paper.writing && ' · tap only'}
        </span>
        <span className="block text-xl">{status}</span>
      </button>
      {confirm ? (
        <span className="flex flex-col gap-2">
          <Btn tone="bad" onClick={onDelete}>
            Delete
          </Btn>
          <Btn onClick={() => setConfirm(false)}>Keep</Btn>
        </span>
      ) : (
        <>
          <Btn tone="primary" onClick={onOpen}>
            {record.finishedAt ? 'Look back' : 'Continue'}
          </Btn>
          <Btn onClick={() => setConfirm(true)}>🗑️</Btn>
        </>
      )}
    </li>
  )
}

function PaperLists({
  examId,
  track,
  onOpen,
}: {
  examId: string
  track: Track
  onOpen: (id: string) => void
}) {
  const papers = usePapers(examId)
  const mine = papers.list.filter((r) => r.paper.track === track).sort((a, b) => b.paper.createdAt - a.paper.createdAt)
  const going = mine.filter((r) => !r.finishedAt)
  const done = mine.filter((r) => r.finishedAt)
  const list = (title: string, rs: PaperRecord[]) =>
    rs.length > 0 && (
      <section className="mt-8">
        <h2 className="text-2xl font-bold">
          {title} <span className="text-slate-400">({rs.length})</span>
        </h2>
        <ul className="mt-3 space-y-3">
          {rs.map((r) => (
            <PaperRow
              key={r.paper.id}
              record={r}
              onOpen={() => onOpen(r.paper.id)}
              onDelete={() => papers.remove(r.paper.id)}
            />
          ))}
        </ul>
      </section>
    )
  return (
    <>
      {list('In progress', going)}
      {list('Finished', done)}
    </>
  )
}

export function TrackHome({
  examId,
  track,
  title,
  intro,
  onBack,
  onNew,
  onOpen,
}: {
  examId: string
  track: Track
  title: string
  intro?: ReactNode
  onBack: () => void
  onNew: (writing: boolean) => void
  onOpen: (id: string) => void
}) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <button type="button" onClick={onBack} className="min-h-12 text-lg text-indigo-700">
        ← All papers
      </button>
      <h1 className="mt-2 text-4xl font-bold">{title}</h1>
      {intro && <div className="mt-3 text-xl text-slate-700">{intro}</div>}
      <NewPaper examId={examId} onNew={onNew} label="Make a new paper" />
      <PaperLists examId={examId} track={track} onOpen={onOpen} />
    </main>
  )
}

export function WeakHome({
  examId,
  blueprints,
  onBack,
  onNew,
  onOpen,
}: {
  examId: string
  blueprints: Blueprint[]
  onBack: () => void
  onNew: (writing: boolean) => void
  onOpen: (id: string) => void
}) {
  const papers = usePapers(examId)
  const finished = papers.list.filter((r) => r.finishedAt)
  const stats = weakStats(papers.list, blueprints)
  const weak = stats.filter((s) => s.earned < s.total)
  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <button type="button" onClick={onBack} className="min-h-12 text-lg text-indigo-700">
        ← All papers
      </button>
      <h1 className="mt-2 text-4xl font-bold">⭐ Weak spots</h1>
      <p className="mt-3 text-xl text-slate-700">
        The kinds of questions with the most mistakes in your finished IT and LT papers (the last 3 papers of each
        kind). A weak-spot paper asks the missed questions again and adds new ones of the same kind.
      </p>
      {finished.length === 0 ? (
        <p className="mt-6 rounded-2xl bg-white p-6 text-xl shadow-sm">
          Finish an IT or LT paper first. Then your weak spots show up here.
        </p>
      ) : weak.length === 0 ? (
        <p className="mt-6 rounded-2xl bg-white p-6 text-xl shadow-sm">🏆 No mistakes in your finished papers!</p>
      ) : (
        <NewPaper examId={examId} onNew={onNew} label={`Make a weak-spot paper (${Math.min(weak.length, 8)} kinds)`} />
      )}
      {stats.length > 0 && (
        <section className="mt-8">
          <h2 className="text-2xl font-bold">Mistakes by kind of question</h2>
          <ul className="mt-3 space-y-2">
            {stats.map((s) => {
              const rate = errorRate(s)
              return (
                <li key={s.key} className="rounded-xl bg-white p-3 shadow-sm">
                  <div className="flex items-baseline gap-3 text-lg">
                    <span className="rounded bg-slate-100 px-2 font-semibold">{s.track.toUpperCase()}</span>
                    <span className="flex-1">{s.skill}</span>
                    <span className="font-semibold whitespace-nowrap">
                      {Math.round(rate * 100)}% wrong · {s.total - s.earned}/{s.total}
                    </span>
                  </div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-emerald-100">
                    <div
                      className={`h-full ${rate >= 0.5 ? 'bg-rose-500' : rate >= 0.2 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                      style={{ width: `${Math.max(rate * 100, rate > 0 ? 3 : 0)}%` }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      )}
      <PaperLists examId={examId} track="review" onOpen={onOpen} />
    </main>
  )
}
