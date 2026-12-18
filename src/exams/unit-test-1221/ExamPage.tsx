import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { QuizExam } from '../../components/quiz/QuizExam'
import { exclamatory } from './data/exclamatory'
import { imperative } from './data/imperative'
import { race } from './data/reading'
import { elements, genre, inferences } from './data/skills'
import { week15, week16 } from './data/vocabulary'
import { meta } from './meta'
import { art } from './pictures'
import { Play } from './ReadingCards'

const sections = [week15, week16, exclamatory, imperative, genre, race, elements, inferences]
const from = '/unit-test-1221'

function Introduction() {
  return (
    <div className="rounded-2xl border border-teal-200 bg-teal-50 p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-2xl font-bold text-teal-950">{race.title}</p>
          <p className="mt-2">Reading is open book. Bring <b>myView 1.2</b> to English class on Monday, December 21.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to={from} search={{ section: race.id }}
              className="inline-flex min-h-12 items-center rounded-xl bg-teal-800 px-4 font-semibold text-white hover:bg-teal-900">
              Read and practice →
            </Link>
            <Link to={from} search={{ mode: 'extra', section: race.id }}
              className="inline-flex min-h-12 items-center rounded-xl border-2 border-teal-700 bg-white px-4 font-semibold text-teal-900 hover:bg-teal-100">
              10-question check
            </Link>
          </div>
        </div>
        <img src={art.calvin.src} alt={art.calvin.alt} className="hidden size-40 rounded-xl sm:block" />
      </div>
      <details className="mt-3">
        <summary className="min-h-12 cursor-pointer py-2 font-semibold text-teal-900">Read the whole play</summary>
        <Play expanded />
      </details>
    </div>
  )
}

export default function ExamPage() {
  const { mode, section, part, size, seed, pick, open } = useSearch({ from })
  const navigate = useNavigate({ from })

  return (
    <QuizExam
      examId={meta.slug}
      title={meta.title}
      intro={<Introduction />}
      sections={sections}
      mode={mode}
      sectionId={section}
      part={part}
      size={size}
      seed={seed}
      pick={pick?.split(',')}
      open={open}
      onNavigate={(n) => navigate({
        search: {
          mode: n.mode === 'workbook' ? undefined : n.mode,
          section: n.section,
          part: n.part || undefined,
          size: n.size,
          seed: n.seed,
          pick: n.pick?.join(','),
          open: n.open,
        },
      })}
    />
  )
}
