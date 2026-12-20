import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'
import { BearCheer } from '../../components/bear/BearCheer'
import { CelebrationHost } from '../../components/celebrate'
import { ExamIdContext, useProgress } from '../../components/quiz/progress'
import { Question } from '../../components/quiz/questions'
import { Btn, shuffle } from '../../components/quiz/util'
import { bank, byId, linkBank } from './data/bank'
import { kinds, lesson } from './data/lesson'
import { Lesson } from './Lesson'
import { LinkQuestion } from './LinkQuestion'
import { meta } from './meta'
import { draw, loadPractice, pickLink, record, savePractice } from './practice'
import type { Round } from './practice'

const from = '/sentence-types'

export default function ExamPage() {
  return (
    <ExamIdContext.Provider value={meta.slug}>
      <PracticePage />
      <CelebrationHost />
    </ExamIdContext.Provider>
  )
}

function PracticePage() {
  const { round: seed, mode } = useSearch({ from })
  const navigate = useNavigate({ from })
  const [state, setState] = useState(loadPractice)
  const { clear, progress, setResult } = useProgress()
  const round = state.round
  const active = round && round.seed === seed ? round : undefined
  const { index = 0, ids = [] } = active ?? {}
  const card = byId.get(ids[index])
  const item = useMemo(() => card && { ...card.item, id: card.id }, [card])
  const result = active && card ? progress[card.id] : undefined
  const finished = item?.kind === 'link' ? result === 'correct' : !!result
  const linksOnly = mode === 'links'
  const pool = linksOnly ? linkBank : bank
  const seen = linksOnly ? state.linksSeen ?? [] : state.seen
  const review = linksOnly ? state.missed.filter(id => byId.get(id)?.format === 'link') : state.missed
  const home = () => navigate({ search: { mode } })
  const open = (round: number) => navigate({ search: { round, mode } })
  const chooseMode = (links: boolean) => navigate({
    search: { round: seed, mode: links ? 'links' : undefined }, hash: 'setup',
  })

  useEffect(() => { savePractice(state) }, [state])
  useEffect(() => { window.scrollTo(0, 0) }, [seed, index])
  useEffect(() => {
    if (result === 'correct' || result === 'wrong') setState(prev => record(prev, result))
  }, [result, index, seed])

  function start(cards: string[]) {
    clear('')
    const round: Round = { seed: Date.now(), ids: cards, index: 0, first: [] }
    setState(prev => ({ ...prev, round }))
    open(round.seed)
  }

  const setup = (missedThisRound = 0) => (
    <Setup linksOnly={linksOnly} onMode={chooseMode} tried={seen.length}
      missed={review.length > missedThisRound ? review.length : 0}
      onStart={size => start(draw(size, seen, Math.random, pool))} onReview={() => start(shuffle(review))} />
  )

  if (!active) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <Link to="/" className="inline-flex min-h-12 items-center text-xl text-indigo-700">← All exams</Link>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-4xl font-bold">{meta.title}</h1>
          <div className="flex flex-wrap gap-3">
            {round && round.index < round.ids.length && (
              <Btn tone="good" onClick={() => open(round.seed)}>Resume {round.index + 1} / {round.ids.length}</Btn>
            )}
            {!linksOnly && <>
              <Btn onClick={() => chooseMode(true)}>Two-step matching</Btn>
              <Btn tone="primary" onClick={() => document.getElementById('setup')?.scrollIntoView()}>
                Choose questions ↓
              </Btn>
            </>}
          </div>
        </div>
        {linksOnly && setup()}
        <Lesson />
        {!linksOnly && setup()}
      </main>
    )
  }

  if (!card || !item) {
    const correct = active.first.filter(r => r === 'correct').length
    const missed = ids.filter((_, i) => active.first[i] === 'wrong')
    return (
      <main className="mx-auto max-w-4xl px-4 py-6">
        <Btn onClick={home}>← Lesson</Btn>
        <section className="mt-5 rounded-2xl border border-teal-200 bg-teal-50 p-6">
          <h1 className="text-3xl font-bold text-teal-950">{correct} / {ids.length} right on the first try</h1>
          <p className="mt-2 text-xl">{missed.length ? 'Try the tricky ones again, or start a fresh mix.' : 'You got every one on the first try!'}</p>
          {missed.length > 0 && (
            <div className="mt-4">
              <Btn tone="good" onClick={() => start(shuffle(missed))}>
                {missed.length === 1 ? 'Retry this question' : `Retry these ${missed.length} questions`}
              </Btn>
            </div>
          )}
        </section>
        {setup(missed.length)}
        {missed.length > 0 && (
          <section className="mt-6 space-y-3">
            <h2 className="text-2xl font-bold">Look back at the tricky ones</h2>
            {missed.map(id => {
              const { item, reason, title } = byId.get(id)!
              return (
                <details key={id} className="rounded-xl border border-slate-200 bg-white p-4 text-xl">
                  <summary className="min-h-12 cursor-pointer font-semibold">
                    {ids.indexOf(id) + 1}. {item.kind === 'match' ? title : item.prompt || title}
                  </summary>
                  {item.kind === 'choice' && item.images?.map(({ src, alt }) =>
                    <img key={src} src={src} alt={alt} loading="lazy" className="size-48 rounded-xl" />
                  )}
                  {item.kind === 'choice' && <p className="my-2 font-bold text-teal-800">{item.answer}</p>}
                  {item.kind === 'link' && <p className="my-2 font-bold text-teal-800">{lesson[item.answer].job} → {item.answer}</p>}
                  <p className="whitespace-pre-line">{reason}</p>
                </details>
              )
            })}
          </section>
        )}
        <BearCheer correct={correct} total={ids.length} />
      </main>
    )
  }

  const next = () => {
    setState(prev => ({ ...prev, round: { ...prev.round!, index: index + 1, link: undefined } }))
  }
  const correct = active.first.filter(r => r === 'correct').length
  return (
    <main className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xl">
        <Btn onClick={home}>← Lesson</Btn>
        <p className="font-bold">Question {index + 1} of {ids.length}</p>
        <p className="text-teal-800">{correct} right on first try</p>
      </div>
      <div className="my-5 h-2 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full bg-teal-600" style={{ width: `${100 * (index + Number(finished)) / ids.length}%` }} />
      </div>
      <h1 className="mb-6 text-3xl font-bold text-indigo-950">{card.title}</h1>
      {item.kind === 'link' ? (
        <LinkQuestion key={active.seed + card.id} item={item} number={index + 1} picks={active.link}
          onPick={choice => {
            const step = pickLink(item.answer, choice, active.link)
            setState(prev => ({ ...prev, round: { ...active, link: step.picks } }))
            if (step.result) setResult(card.id, step.result)
          }} />
      ) : <Question key={active.seed + card.id} item={item} number={index + 1} />}
      {finished && (
        <div className="mt-4 space-y-3">
          <div className="flex justify-end">
            <Btn tone="primary" onClick={next}>{index + 1 === ids.length ? 'See my score' : 'Next →'}</Btn>
          </div>
          <div role="status" className="rounded-xl bg-teal-50 p-4 text-xl leading-relaxed text-teal-950">
            <p className="font-bold">
              {card.item.kind === 'match' ? 'How the sentences fit' :
                card.format === 'find' ? card.focus : card.item.answer}
            </p>
            <p className="whitespace-pre-line">{card.reason}</p>
          </div>
        </div>
      )}
      <details key={card.id} className="mt-5 rounded-xl bg-white px-4 text-xl">
        <summary className="min-h-12 cursor-pointer py-3 font-bold text-indigo-800">Remind me of the four types</summary>
        {kinds.map(kind => (
          <p key={kind} className="pb-4"><b>{kind}</b> · {lesson[kind].job}. {lesson[kind].clue}</p>
        ))}
      </details>
    </main>
  )
}

function Setup({ linksOnly, onMode, tried, missed, onStart, onReview }: {
  linksOnly: boolean
  onMode: (links: boolean) => void
  tried: number
  missed: number
  onStart: (size: number) => void
  onReview: () => void
}) {
  const [value, setValue] = useState('10')
  const count = Number(value)
  const total = linksOnly ? linkBank.length : bank.length
  const valid = Number.isInteger(count) && count >= 1 && count <= total
  return (
    <section id="setup" className="mt-6 scroll-mt-4 rounded-2xl border border-indigo-200 bg-indigo-50 p-5 text-xl">
      <div className="flex flex-wrap gap-3" role="group" aria-label="Practice mode">
        {[false, true].map(links => (
          <button key={String(links)} type="button" aria-pressed={linksOnly === links} onClick={() => onMode(links)}
            className={`min-h-14 rounded-xl border-2 px-4 font-semibold ${linksOnly === links
              ? 'border-indigo-700 bg-indigo-700 text-white' : 'border-indigo-200 bg-white text-indigo-900'}`}>
            {links ? 'Two-step matching' : 'Mixed practice'}
          </button>
        ))}
      </div>
      <p className="mt-3">{linksOnly
        ? 'Read the sentence. Pick its job, then match the job to its type.'
        : 'Try all kinds of questions, including pictures, missing verbs and two-step matching.'}</p>
      {linksOnly && <p className="mt-3 rounded-xl bg-white p-3 font-semibold text-teal-900">
        “Please open the door.” → Tell someone what to do → Imperative
      </p>}
      <h2 className="mt-5 text-2xl font-bold text-indigo-950">How many questions?</h2>
      <form className="mt-4 flex flex-wrap items-center gap-3" onSubmit={e => {
        e.preventDefault()
        if (valid) onStart(count)
      }}>
        {[...new Set([5, 10, 20, 30, 50, ...(linksOnly ? [total] : [])])].filter(n => n <= total).map(n => (
          <button key={n} type="button" aria-pressed={n === count} onClick={() => setValue(String(n))}
            className={`min-h-14 min-w-14 rounded-xl border-2 px-3 font-bold ${n === count ? 'border-indigo-700 bg-indigo-700 text-white' : 'border-indigo-200 bg-white text-indigo-900'}`}>
            {n}
          </button>
        ))}
        <label className="flex items-center gap-2">My number
          <input type="number" inputMode="numeric" required min={1} max={total} step={1}
            value={value} onChange={e => setValue(e.target.value)}
            className="h-14 w-24 rounded-xl border-2 border-indigo-300 bg-white px-3 text-2xl" />
        </label>
        <button disabled={!valid} type="submit" className="min-h-14 rounded-xl bg-teal-800 px-5 font-bold text-white disabled:opacity-50">
          Start round →
        </button>
      </form>
      {!valid && <p role="alert" className="mt-2 text-rose-800">Enter a whole number from 1 to {total}.</p>}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-indigo-200 pt-4">
        <p>{tried} of {total} tried on this device. The mix starts over after all {total}.</p>
        {missed > 0 && <Btn onClick={onReview}>Practice all missed questions ({missed})</Btn>}
      </div>
    </section>
  )
}
