import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { CelebrationHost } from '../../components/celebrate'
import { generatePaper, weakPaper } from '../../components/paper/generate'
import { TrackHome, WeakHome } from '../../components/paper/PaperHome'
import { PaperView } from '../../components/paper/PaperView'
import { usePapers } from '../../components/paper/store'
import type { Blueprint, Track } from '../../components/paper/types'
import { itBlueprint } from './it'
import { ltBlueprint } from './lt'
import { meta } from './meta'

const EXAM = meta.slug
const BLUEPRINTS = [ltBlueprint, itBlueprint]

interface TrackInfo {
  id: Exclude<Track, 'review'>
  title: string
  teacher: string
  date: string
  emoji: string
  format: string
  blueprint: Blueprint
}

const TRACKS: TrackInfo[] = [
  {
    id: 'lt',
    title: 'LT Practice Papers',
    teacher: 'Local Teacher',
    date: 'Wednesday, November 4',
    emoji: '🏘️',
    format:
      '18 parts like the LT review sheet: Vocabulary · Nouns, verbs, a/an, adjectives, sentences · Click, Clack, Click! or Garden Party · Look Both Ways! · Text features',
    blueprint: ltBlueprint,
  },
  {
    id: 'it',
    title: 'IT Practice Papers',
    teacher: 'International Teacher',
    date: 'Thursday, November 5',
    emoji: '🌍',
    format:
      '9 parts like the IT review sheet: Phonics (listen, spell, short vowels) · Vocabulary · The Blackout, Henry on Wheels, or Making a Map',
    blueprint: itBlueprint,
  },
]

export default function ExamPage() {
  const { track, paper, part } = useSearch({ from: '/grade-1-midterm-1-papers' })
  const navigate = useNavigate({ from: '/grade-1-midterm-1-papers' })
  const papers = usePapers(EXAM)
  const go = (search: { track?: Track; paper?: string; part?: number }) => navigate({ search })

  const nextNumber = (t: Track) => papers.list.filter((r) => r.paper.track === t).length + 1
  const seed = () => Math.floor(Math.random() * 2 ** 31)
  const makeNew = (t: Track, writing: boolean) => {
    const p =
      t === 'review'
        ? weakPaper(papers.list, BLUEPRINTS, { seed: seed(), writing, number: nextNumber(t) })
        : generatePaper(TRACKS.find((x) => x.id === t)!.blueprint, { seed: seed(), writing, number: nextNumber(t) })
    if (!p) return
    papers.add(p)
    go({ track: t, paper: p.id })
  }

  let page
  const record = paper ? papers.get(paper) : undefined
  if (track && record)
    page = (
      <PaperView
        key={record.paper.id}
        examId={EXAM}
        record={record}
        part={part}
        onPart={(n) => go({ track, paper: record.paper.id, part: n })}
        onExit={() => go({ track })}
        onNew={() => makeNew(track, record.paper.writing)}
      />
    )
  else if (track === 'review')
    page = (
      <WeakHome
        examId={EXAM}
        blueprints={BLUEPRINTS}
        onBack={() => go({})}
        onNew={(w) => makeNew('review', w)}
        onOpen={(id) => go({ track, paper: id })}
      />
    )
  else if (track) {
    const t = TRACKS.find((x) => x.id === track)!
    page = (
      <TrackHome
        examId={EXAM}
        track={track}
        title={`${t.emoji} ${t.title}`}
        intro={
          <>
            <p>
              {t.teacher} · Test day: <b>{t.date}</b>
            </p>
            <p className="mt-1 text-lg text-slate-500">{t.format}</p>
            <p className="mt-1 text-lg text-slate-500">
              Like a real test: answers are marked when you hand in the paper. You can stop and continue later.
            </p>
          </>
        }
        onBack={() => go({})}
        onNew={(w) => makeNew(track, w)}
        onOpen={(id) => go({ track, paper: id })}
      />
    )
  } else page = <Picker />

  return (
    <>
      {page}
      <CelebrationHost />
    </>
  )
}

function Picker() {
  const papers = usePapers(EXAM)
  const count = (t: Track) => {
    const mine = papers.list.filter((r) => r.paper.track === t)
    const done = mine.filter((r) => r.finishedAt).length
    return mine.length ? `${done} finished · ${mine.length - done} in progress` : 'No papers yet'
  }
  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Link to="/" className="text-lg text-indigo-700">
        ← All exams
      </Link>
      <h1 className="mt-2 text-4xl font-bold">{meta.title}</h1>
      <p className="mt-3 text-xl text-slate-700">
        Practice tests in the same format as the school's review sheets, with new questions every time. The reading
        parts use the myView stories read in class.
      </p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {TRACKS.map((t) => (
          <Link
            key={t.id}
            to="/grade-1-midterm-1-papers"
            search={{ track: t.id }}
            className="flex flex-col rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm active:border-indigo-400"
          >
            <span className="text-6xl">{t.emoji}</span>
            <span className="mt-3 text-3xl font-bold">{t.title}</span>
            <span className="text-xl text-slate-600">{t.teacher}</span>
            <span className="mt-2 text-xl font-semibold text-rose-600">📅 {t.date}</span>
            <span className="mt-3 text-lg text-slate-500">{count(t.id)}</span>
          </Link>
        ))}
        <Link
          to="/grade-1-midterm-1-papers"
          search={{ track: 'review' }}
          className="flex flex-col rounded-3xl border-2 border-amber-200 bg-amber-50 p-6 shadow-sm active:border-amber-400 md:col-span-2"
        >
          <span className="text-3xl font-bold">⭐ Weak spots</span>
          <span className="mt-2 text-xl text-slate-700">
            Finds the kinds of questions you miss most in your IT and LT papers and makes one paper to practice them.
          </span>
          <span className="mt-2 text-lg text-slate-500">{count('review')}</span>
        </Link>
      </div>
    </main>
  )
}
