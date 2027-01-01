import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { HandwritingPad } from '../../../components/quiz/HandwritingPad'
import { loadStrokes } from '../../../components/quiz/padStore'
import { SpeakButton } from '../../../components/quiz/util'
import { tasksOn, type Page } from './book'
import { itBook } from './it'
import { ltBook } from './lt'

const button = 'inline-flex min-h-12 items-center justify-center rounded-xl px-4 py-2 font-semibold disabled:opacity-50'
const primary = button + ' bg-teal-800 text-white'
const secondary = button + ' bg-indigo-50 text-indigo-900'

function Downloads({ track, pages }: { track: string; pages: Page[] }) {
  const [busy, setBusy] = useState('')
  const [error, setError] = useState(false)
  async function download(key: boolean) {
    setBusy(key ? 'key' : 'book')
    setError(false)
    try {
      const { writingPDF } = await import('./pdf')
      const bytes = await writingPDF(track, pages, key)
      const url = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }))
      const a = document.createElement('a')
      a.href = url
      a.download = track.toUpperCase() + '-Handwriting' + (key ? '-Key' : '') + '.pdf'
      document.body.append(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 60000)
    } catch (err) {
      console.error(err)
      setError(true)
    } finally { setBusy('') }
  }
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <button className={secondary} disabled={!!busy} onClick={() => download(false)}>
          {busy === 'book' ? 'Preparing…' : 'Download PDF'}
        </button>
        <button className={secondary} disabled={!!busy} onClick={() => download(true)}>
          {busy === 'key' ? 'Preparing…' : 'Answer key PDF'}
        </button>
      </div>
      {error && <p role="alert" className="text-rose-800">Could not create the PDF. Check your connection and try again.</p>}
    </>
  )
}

function PageKey({ page, number }: { page: Page; number: number }) {
  const tasks = tasksOn(page)
  return (
    <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="text-xl font-bold text-indigo-900">Page {number} · {page.title}</h2>
      {tasks.some(t => t.speak) && <p className="my-3 text-amber-900">Read each listening word twice and pause.</p>}
      <ol className="mt-2 list-decimal space-y-2 pl-7">
        {tasks.map((task, i) => (
          <li key={i} className="pl-1">
            {task.speak && <span className="mr-2 text-amber-900">Read “{task.speak}” /</span>}
            {task.example && <span className="mr-2 text-base text-slate-500">Example</span>}
            {task.answer}
          </li>
        ))}
      </ol>
    </section>
  )
}

function padId(track: string, page: number, number: number) {
  return 'kcis:pad:grade-1-final-' + track + '-writing-v1/' + page + '/' + number
}

export default function Workbook({ track }: { track: 'it' | 'lt' }) {
  const { page, key } = useSearch({ from: '/grade-1-final' })
  const navigate = useNavigate({ from: '/grade-1-final' })
  const pages = track === 'it' ? itBook : ltBook
  const label = track.toUpperCase() + ' handwriting'
  const current = page && page <= pages.length ? page : 0
  const active = pages[current - 1]
  const search = (n?: number, answers?: boolean) => ({ track, mode: 'writing' as const, page: n || undefined, key: answers || undefined })
  const go = (n: number) => navigate({ search: search(n, key) })
  useEffect(() => { window.scrollTo(0, 0) }, [current, key])
  const [written, setWritten] = useState(() => {
    const ids = new Set<string>()
    pages.forEach((p, i) => tasksOn(p).forEach((_, j) => {
      const id = padId(track, i + 1, j + 1)
      if (loadStrokes(id, true).length) ids.add(id)
    }))
    return ids
  })
  function mark(id: string, strokes: number) {
    if (written.has(id) === (strokes > 0)) return
    setWritten(prev => {
      const next = new Set(prev)
      if (strokes) next.add(id)
      else next.delete(id)
      return next
    })
  }
  const counts = pages.map((p, i) => {
    const tasks = tasksOn(p)
    return { done: tasks.filter((_, j) => written.has(padId(track, i + 1, j + 1))).length, total: tasks.length }
  })
  const next = counts.findIndex(c => c.done < c.total) + 1
  const nav = (
    <nav className="my-5 flex justify-between gap-2">
      <button className={secondary} onClick={() => go(current - 1)}>{current === 1 ? 'All pages' : '← Page ' + (current - 1)}</button>
      <button className={primary} onClick={() => go(current === pages.length ? 0 : current + 1)}>
        {current === pages.length ? 'All pages' : 'Page ' + (current + 1) + ' →'}
      </button>
    </nav>
  )

  return (
    <main className="mx-auto max-w-3xl px-4 py-5 text-xl text-slate-800 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link to="/grade-1-final" search={key || current ? search() : { track }} className="inline-flex min-h-12 items-center text-indigo-700">
          ← {key || current ? 'All pages' : track.toUpperCase() + ' Final'}
        </Link>
        <Link to="/grade-1-final" search={search(current, !key)} className="inline-flex min-h-12 items-center font-semibold text-indigo-700 underline">
          {key ? current ? 'Back to practice' : 'Practice online' : 'View Answer Key'}
        </Link>
      </div>
      <h1 className="mt-3 text-3xl font-bold">{label}{key ? ' · Answer key' : ''}</h1>
      {!current && (
        <div className="mt-4 space-y-3">
          {key ? <p>Accept other correct sentences. Check spelling, capitals and end marks.</p> : (
            <>
              <p>{pages.length} pages · {written.size} of {pages.flatMap(tasksOn).length} written on this device</p>
              <Link to="/grade-1-final" search={search(next || 1)} className={primary}>
                {written.size > 0 && next > 0 ? 'Continue' : 'Start online'} · Page {next || 1} →
              </Link>
            </>
          )}
          <Downloads track={track} pages={pages} />
          <p className="text-lg text-slate-600">Print on portrait A4. Turn the sheets to read them.</p>
        </div>
      )}
      {(current > 0 || key) && (
        <div className="sticky top-0 z-10 mt-4 bg-slate-50 py-2">
          <select className="min-h-12 w-full rounded-xl border border-slate-400 bg-white px-2 font-semibold"
            aria-label="Go to page" value={current} onChange={e => go(Number(e.target.value))}>
            <option value={0}>All pages</option>
            {pages.map((p, i) => <option key={p.title} value={i + 1}>Page {i + 1} · {p.title}</option>)}
          </select>
        </div>
      )}
      {key ? pages.map((p, i) => (!current || current === i + 1) && <PageKey key={p.title} page={p} number={i + 1} />)
        : !active ? (
          <ol className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {pages.map((p, i) => (
              <li key={p.title}>
                <Link to="/grade-1-final" search={search(i + 1)} className="flex items-center gap-3 p-4">
                  <span className="w-7 font-bold text-teal-800">{i + 1}</span>
                  <span className="flex-1">{p.title}</span>
                  <span className="text-lg text-slate-600">{counts[i].done}/{counts[i].total} →</span>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <div key={current}>
            <p className="mt-2 rounded-xl bg-amber-50 p-4 text-amber-950">{active.check}</p>
            {active.columns.map((column, side) => (
              <section key={column.title} className="mt-6">
                <h2 className="mb-3 text-2xl font-semibold text-indigo-900">{column.title}</h2>
                {column.pictures && (
                  <div className="mb-4 grid grid-cols-2 gap-2 sm:flex">
                    {column.pictures.map((src, i) => <img key={src} src={src} alt={column.title + ', picture ' + (i + 1)}
                      className="h-36 min-w-0 flex-1 object-contain" />)}
                  </div>
                )}
                {column.text && <p className="rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-xl leading-relaxed whitespace-pre-line">{column.text}</p>}
                {column.tasks.map((task, i) => {
                  const n = i + 1 + (side ? active.columns[0].tasks.length : 0)
                  const id = padId(track, current, n)
                  return (
                    <article key={id} className="mt-4 rounded-2xl border border-slate-200 bg-white p-3 sm:p-5">
                      {task.image && <img src={task.image} alt={'Picture for question ' + n} className="mx-auto mb-3 h-36 object-contain" />}
                      <p className="mb-3 text-xl leading-relaxed"><b>{n}. </b>{task.prompt}</p>
                      {task.speak && <div className="mb-3"><SpeakButton text={task.speak} label="Listen" /></div>}
                      <HandwritingPad id={id} lines={task.lines} fourLines persist onChange={strokes => mark(id, strokes)} />
                    </article>
                  )
                })}
              </section>
            ))}
            <p className="mt-5">{counts[current - 1].done} of {counts[current - 1].total} written · {active.check}</p>
          </div>
        )}
      {!!current && nav}
    </main>
  )
}
