import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { QuizExam } from '../../components/quiz/QuizExam'
import { cycle, reading } from './data/reading'
import { phonics, plurals } from './data/sounds'
import { plants, skills } from './data/words'
import { writing } from './data/writing'
import { meta } from './meta'
import { art } from './pictures'
import { Reader } from './ReadingCards'

const sections = [reading, cycle, plants, skills, phonics, plurals, writing]
const from = '/life-cycle-of-a-sun-flower'

function Introduction() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
      <div>
        <p className="font-bold text-emerald-900">myView · Friday, December 18</p>
        <p className="mt-1">How do plants grow and change?</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to={from} search={{ section: reading.id }}
            className="inline-flex min-h-12 items-center rounded-xl bg-emerald-800 px-4 font-semibold text-white hover:bg-emerald-900">
            Start reading →
          </Link>
          <Link to={from} search={{ mode: 'extra', section: reading.id }}
            className="inline-flex min-h-12 items-center rounded-xl border-2 border-emerald-700 bg-white px-4 font-semibold text-emerald-900 hover:bg-emerald-100">
            10-question check
          </Link>
        </div>
      </div>
      <div className="flex flex-1 items-end justify-center gap-2 mix-blend-multiply" aria-hidden>
        <img src={art.seed.src} alt="" className="size-10 -rotate-12" />
        <img src={art.sprout.src} alt="" className="size-20" />
        <img src={art.flower.src} alt="" className="size-32 lg:size-40" />
      </div>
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
      intro={<><Introduction /><Reader /></>}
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
