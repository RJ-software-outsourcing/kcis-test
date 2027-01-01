import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'
import { QuizExam } from '../../components/quiz/QuizExam'
import type { Section } from '../../components/quiz/types'
import { itSections } from './data/it'
import { ltSections } from './data/lt'
import { meta } from './meta'

const FinalPapers = lazy(() => import('./papers/FinalPapers'))

const Workbook = lazy(() => import('./writing/Workbook'))

interface Track {
  id: 'it' | 'lt'
  title: string
  teacher: string
  date: string
  emoji: string
  topics: string
  sections: Section[]
}

const TRACKS: Track[] = [
  {
    id: 'lt',
    title: 'LT Final',
    teacher: 'Local Teacher',
    date: 'Wednesday, January 6',
    emoji: '🏘️',
    topics: 'Vocabulary · Four sentence types · Poetry Collection · Bigger Shoes for the Big Race',
    sections: ltSections,
  },
  {
    id: 'it',
    title: 'IT Final',
    teacher: 'International Teacher',
    date: 'Thursday, January 7',
    emoji: '🌍',
    topics: 'Phonics · Words to Know · Vocabulary · Frogs · Sunflowers · Baby Animals',
    sections: itSections,
  },
]

export default function ExamPage() {
  const { track, mode, section, part, size, seed, pick, open } = useSearch({ from: '/grade-1-final' })
  const navigate = useNavigate({ from: '/grade-1-final' })
  const t = TRACKS.find((x) => x.id === track)
  if (!t) return <TrackPicker />
  if (mode === 'writing') return (
    <Suspense fallback={<p className="p-6 text-xl">Loading handwriting…</p>}><Workbook key={t.id} track={t.id} /></Suspense>
  )
  if (mode === 'papers') return (
    <Suspense fallback={<p className="p-6 text-xl">Loading papers…</p>}><FinalPapers key={t.id} track={t.id} /></Suspense>
  )
  return (
    <QuizExam
      key={t.id}
      examId={t.id === 'it' ? 'grade-1-final-it-v2' : 'grade-1-final-lt'}
      title={`${t.emoji} ${t.title}`}
      intro={
        <>
          <Link to="/grade-1-final" search={{ track: t.id, mode: 'papers' }}
            className="mb-4 flex min-h-14 flex-wrap items-center justify-between gap-2 rounded-2xl bg-indigo-700 px-5 py-3 text-xl text-white">
            <b>{t.id.toUpperCase()} mock papers · A–E</b><span>Practice online or print a PDF →</span>
          </Link>
          <Link to="/grade-1-final" search={{ track: t.id, mode: 'writing' }}
            className="mb-4 flex min-h-14 flex-wrap items-center justify-between gap-2 rounded-2xl bg-teal-800 px-5 py-3 text-xl text-white">
            <b>{t.id.toUpperCase()} handwriting · {t.id === 'it' ? 12 : 10} pages</b><span>Write online, print or check answers →</span>
          </Link>
          <p>
            {t.teacher} · Test day: <b>{t.date}</b>
          </p>
          <p className="mt-1 text-lg text-slate-500">
            📖 Story sections: read the story in myView first, then answer. ✍️ Writing works with
            Apple Pencil or your finger. {t.id === 'it' && '🔊 Tap the speaker to listen.'}
          </p>
        </>
      }
      sections={t.sections}
      mode={mode ?? 'workbook'}
      sectionId={section}
      part={part}
      size={size}
      seed={seed}
      pick={pick?.split(',')}
      open={open}
      back={{ label: '← IT / LT', onClick: () => navigate({ search: {} }) }}
      onNavigate={(n) =>
        navigate({
          search: {
            track: t.id,
            mode: n.mode === 'workbook' ? undefined : n.mode,
            section: n.section,
            part: n.part || undefined,
            size: n.size,
            seed: n.seed,
            pick: n.pick?.join(','),
            open: n.open,
          },
        })
      }
    />
  )
}

function TrackPicker() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Link to="/" className="text-lg text-indigo-700">
        ← All exams
      </Link>
      <h1 className="mt-2 text-4xl font-bold">{meta.title}</h1>
      <p className="mt-3 text-xl text-slate-700">There are two tests. Which one do you want to practice?</p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {TRACKS.map((t) => (
          <Link
            key={t.id}
            to="/grade-1-final"
            search={{ track: t.id }}
            className="flex flex-col rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm active:border-indigo-400"
          >
            <span className="text-6xl">{t.emoji}</span>
            <span className="mt-3 text-3xl font-bold">{t.title}</span>
            <span className="text-xl text-slate-600">{t.teacher}</span>
            <span className="mt-2 text-xl font-semibold text-rose-600">📅 {t.date}</span>
            <span className="mt-3 text-lg text-slate-500">{t.topics}</span>
          </Link>
        ))}
      </div>
    </main>
  )
}
