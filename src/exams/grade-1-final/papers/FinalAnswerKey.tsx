import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import type { Paper } from '../../../components/paper/types'
import { makeAnswerKey } from './answerKey'

export function FinalAnswerKey({ paper, track }: { paper: Paper; track: 'it' | 'lt' }) {
  const [selectedPart, setSelectedPart] = useState('')
  const parts = makeAnswerKey(paper)
  const listening = parts.filter(part => part.listening.length)
  const visibleParts = selectedPart ? parts.filter(part => String(part.number) === selectedPart) : parts

  return (
    <main className="mx-auto max-w-2xl px-4 py-7 text-lg text-slate-800 sm:px-6">
      <Link to="/grade-1-final" search={{ track, mode: 'papers' }}
        className="inline-flex min-h-12 items-center text-indigo-700 underline">
        ← {track.toUpperCase()} mock papers
      </Link>
      <p className="mt-2 font-semibold text-indigo-800">{paper.title}</p>
      <h1 className="text-4xl font-bold">Answer key</h1>
      <p className="mt-3 text-slate-700">
        Accept other complete sentences that fit the question. Check capitals and end marks.
      </p>
      {listening.length > 0 && (
        <details className="mt-5 rounded-xl border border-amber-200 bg-amber-50 text-amber-950">
          <summary className="min-h-12 cursor-pointer px-4 py-3 font-semibold">Listening script · Parts 5, 6 and 8</summary>
          <div className="px-4 pb-4">
            <p>Read each word twice and pause for an answer. Check spelling in Part 8.</p>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              {listening.map(part => (
                <div key={part.number}>
                  <h2 className="font-semibold">Part {part.number}</h2>
                  <ol className="list-decimal space-y-1 pl-6">
                    {part.listening.map(({ number, word }) => <li key={number} value={number}>{word}</li>)}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </details>
      )}
      <div className="sticky top-0 z-10 my-4 bg-slate-50 py-2">
        <label htmlFor="answer-key-part" className="block font-semibold">Show answers for</label>
        <select id="answer-key-part" value={selectedPart} onChange={e => setSelectedPart(e.target.value)}
          className="mt-1 min-h-12 w-full rounded-xl border border-slate-400 bg-white px-3">
          <option value="">All parts</option>
          {parts.map(part => (
            <option key={part.number} value={part.number}>Part {part.number} · {part.title}</option>
          ))}
        </select>
      </div>
      <div className="space-y-4">
        {visibleParts.map(part => (
          <section key={part.number} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h2 className="text-xl font-bold text-indigo-900">Part {part.number} · {part.title}</h2>
              <span className="text-base text-slate-600">{part.points} points</span>
            </div>
            <ol className="mt-3 list-decimal space-y-2 pl-6">
              {part.answers.map((answer, index) => (
                <li key={index} className="pl-1">
                  {answer.example && <span className="mr-2 text-sm font-semibold text-slate-600">Example</span>}
                  <span>{answer.text}</span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  )
}
