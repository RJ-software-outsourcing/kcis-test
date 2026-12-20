import { useMemo } from 'react'
import { Card, shuffle } from '../../components/quiz/util'
import { kinds, lesson } from './data/lesson'
import type { Kind } from './data/lesson'
import type { LinkItem } from './data/links'
import type { LinkPicks } from './practice'

interface Props {
  item: LinkItem
  number: number
  picks?: LinkPicks
  onPick: (choice: Kind) => void
}

export function LinkQuestion({ item, number, picks, onPick }: Props) {
  const { answer, prompt, clue } = item
  const jobs = useMemo(() => shuffle(kinds), [item])
  const names = useMemo(() => shuffle(kinds), [item])
  const naming = picks?.job === answer
  const done = naming && picks.name === answer
  const wrong = done ? undefined : naming ? picks.name : picks?.job
  const active = 'border-dashed border-indigo-400 bg-indigo-50 text-indigo-800'
  const solved = 'border-teal-500 bg-teal-50 text-teal-900'

  return (
    <Card number={number} result={done ? 'correct' : wrong ? 'wrong' : undefined}>
      <ol aria-label="Sentence, job and type"
        className="grid items-stretch gap-1 text-center text-xl font-bold sm:grid-cols-[1.3fr_auto_1fr_auto_1fr] sm:gap-2">
        <li className="grid place-items-center rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-4 text-2xl">
          {prompt}
        </li>
        <li aria-hidden="true" className="self-center text-3xl leading-none text-indigo-500 max-sm:rotate-90">→</li>
        <li className={`grid place-items-center rounded-xl border-2 p-3 ${naming ? solved : active}`}>
          {naming ? lesson[answer].job : 'Pick a job'}
        </li>
        <li aria-hidden="true" className="self-center text-3xl leading-none text-indigo-500 max-sm:rotate-90">→</li>
        <li className={`grid place-items-center rounded-xl border-2 p-3 ${done ? solved : naming ? active : 'border-slate-200 text-slate-500'}`}>
          {done ? answer : naming ? 'Pick a type' : 'Then the type'}
        </li>
      </ol>
      <h2 aria-live="polite" className="mt-5 mb-3 text-2xl font-bold text-indigo-950">
        {done ? 'Both links are right!' : naming ? '2. Which type has this job?' : '1. What does the speaker want to do?'}
      </h2>
      {!done && (
        <div className="grid gap-3 sm:grid-cols-2">
          {(naming ? names : jobs).map(kind => (
            <button type="button" key={kind} onClick={() => onPick(kind)}
              className={`min-h-16 rounded-xl border-2 px-3 py-2 text-xl font-semibold focus-visible:ring-4 focus-visible:ring-indigo-300 ${kind === wrong
                ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-slate-300 text-slate-800 active:bg-indigo-50'}`}>
              {naming ? kind : lesson[kind].job}
            </button>
          ))}
        </div>
      )}
      {wrong && (
        <p role="status" className="mt-4 rounded-xl bg-amber-50 p-3 text-xl text-amber-950">
          <b>Try again.</b> {naming ? `“${wrong}” goes with “${lesson[wrong].job}”.` : clue}
        </p>
      )}
    </Card>
  )
}
