import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { useState } from 'react'
import { CelebrationHost } from '../../../components/celebrate'
import { PaperView } from '../../../components/paper/PaperView'
import { score } from '../../../components/paper/grade'
import { usePapers } from '../../../components/paper/store'
import { FinalAnswerKey } from './FinalAnswerKey'
import { forms, makeForm } from './forms'
import { poems } from './poems'
import { plays } from './plays'
import { itTitles, makeITForm } from './it/forms'

const button = 'min-h-12 rounded-xl px-4 py-2 text-xl font-semibold disabled:opacity-50'
const primary = button + ' bg-indigo-700 text-white active:bg-indigo-900'
const plain = button + ' bg-indigo-50 text-indigo-900 active:bg-indigo-100'

export default function FinalPapers({ track }: { track: 'lt' | 'it' }) {
  const isIT = track === 'it'
  const label = track.toUpperCase()
  const examId = 'grade-1-final-' + track + '-mock'
  const downloadKey = 'kcis:' + examId + ':downloads'
  const papers = usePapers(examId)
  const { paper, part, answerKey } = useSearch({ from: '/grade-1-final' })
  const navigate = useNavigate({ from: '/grade-1-final' })
  const open = (id?: string, index?: number) => navigate({ search: { track, mode: 'papers', paper: id, part: index } })
  const [busy, setBusy] = useState('')
  const [error, setError] = useState(false)
  const [downloads, setDownloads] = useState(() => {
    try { return localStorage.getItem(downloadKey) ?? '' } catch { return '' }
  })
  const records = (form: string) => papers.list.filter(r => r.paper.id.startsWith(track + '-final-' + form + '-')).reverse()
  const fresh = forms.find(f => !records(f).length && !downloads.includes(f))
  const makePaper = isIT ? makeITForm : makeForm
  const start = (form: string) => {
    const p = makePaper(form)
    papers.add(p)
    open(p.id)
  }
  const pdf = async (form: string, key: boolean) => {
    setBusy(form + (key ? 'key' : 'student'))
    setError(false)
    try {
      const { renderPDF } = isIT ? await import('./it/pdf') : await import('./pdf')
      const bytes = await renderPDF(form, key)
      const url = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }))
      const a = document.createElement('a')
      a.href = url
      a.download = label + '-Final-' + form + (key ? '-Key' : '') + '.pdf'
      document.body.append(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 60000)
      if (!key && !downloads.includes(form)) {
        setDownloads(downloads + form)
        try { localStorage.setItem(downloadKey, downloads + form) } catch { /* memory only */ }
      }
    } catch (err) {
      console.error(err)
      setError(true)
    } finally { setBusy('') }
  }

  if (answerKey && forms.includes(answerKey)) {
    return <FinalAnswerKey key={answerKey} track={track} paper={makePaper(answerKey)} />
  }

  const active = paper && papers.get(paper)
  if (active) return (
    <>
      <PaperView key={paper} examId={examId} record={active}
        part={Number.isInteger(part) && part! >= 0 && part! <= 16 ? part : undefined}
        onPart={index => open(paper, index)} onExit={() => open()}
        onNew={() => fresh ? start(fresh) : open()} />
      <CelebrationHost />
    </>
  )
  return (
    <main className="mx-auto max-w-4xl px-5 py-7 text-xl text-slate-800">
      <Link to="/grade-1-final" search={{ track }} className="inline-flex min-h-12 items-center text-indigo-700">← {label} Final</Link>
      <h1 className="text-4xl font-bold">{label} mock papers</h1>
      <Link to="/grade-1-final" search={{ track, mode: 'writing' }}
        className="mt-3 inline-flex min-h-12 items-center rounded-xl bg-teal-800 px-4 font-semibold text-white">
        {label} handwriting · {isIT ? 12 : 10} pages →
      </Link>
      <p className="mt-3">Each paper has 16 parts worth 100 points. Read each direction carefully. A grown-up checks your writing after you hand it in.</p>
      {isIT && (
        <p className="mt-3 rounded-xl bg-amber-50 p-4 text-amber-950">
          This practice format follows the IT study guide and class quiz. For Parts 5, 6 and 8, tap Listen online or ask a grown-up to read the words from the answer key.
        </p>
      )}
      <p className="mt-2">Print on A4 in portrait mode. Turn the printed sheets to read them.</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-indigo-100 p-4">
        {fresh ? <><b>Next unused paper · Form {fresh}</b>
          <button className={primary} onClick={() => start(fresh)}>Start online →</button></>
          : <b>All five forms have been used. Choose one below to practice again.</b>}
      </div>
      {error && <p role="alert" className="mt-4 text-rose-800">Could not create the PDF. Check your connection and try again.</p>}
      {forms.map((form, i) => {
        const history = records(form)
        const current = history.find(r => !r.finishedAt)
        return (
          <section key={form} className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-2xl font-bold">Form {form} {downloads.includes(form) && <span className="ml-2 text-xl font-normal text-teal-800">PDF saved</span>}</h2>
            <p className="mt-1 text-slate-600">{isIT ? itTitles[i] : poems[i].title + ' · ' + plays[i].title}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button className={primary} onClick={() => current ? open(current.paper.id) : start(form)}>
                {current ? current.handedInAt ? 'Check writing' : 'Continue' : history.length ? 'Try again' : 'Start online'}
              </button>
              <button className={plain} disabled={!!busy} onClick={() => pdf(form, false)}>
                {busy === form + 'student' ? 'Preparing…' : 'Download PDF'}
              </button>
              <Link to="/grade-1-final" search={{ track, mode: 'papers', answerKey: form }}
                className={plain + ' inline-flex items-center'}>
                View Answer Key
              </Link>
              <button className={button + ' text-slate-600 underline'} disabled={!!busy} onClick={() => pdf(form, true)}>
                {busy === form + 'key' ? 'Preparing…' : isIT ? 'Answer key & script PDF' : 'Answer key PDF'}
              </button>
            </div>
            {history.filter(r => r.finishedAt).map(r => (
              <button key={r.paper.id} className="mt-3 block min-h-12 text-left text-indigo-700 underline" onClick={() => open(r.paper.id)}>
                Review · {new Date(r.paper.createdAt).toLocaleDateString('en-US')} · {score(r).earned}/100
              </button>
            ))}
          </section>
        )
      })}
    </main>
  )
}
