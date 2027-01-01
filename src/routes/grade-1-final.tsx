import { createFileRoute } from '@tanstack/react-router'
import ExamPage from '../exams/grade-1-final/ExamPage'

interface Search {
  track?: 'it' | 'lt'
  mode?: 'mixed' | 'extra' | 'papers' | 'writing'
  page?: number
  key?: boolean
  paper?: string
  answerKey?: string
  section?: string
  part?: number
  size?: number
  seed?: number
  /** Mixed review: comma-separated section ids */
  pick?: string
  /** Mixed review: include open writing/drawing tasks */
  open?: boolean
}

// autoCodeSplitting (vite.config.ts) lazy-loads this component per route.
export const Route = createFileRoute('/grade-1-final')({
  validateSearch: (s: Record<string, unknown>): Search => ({
    track: s.track === 'it' || s.track === 'lt' ? s.track : undefined,
    mode: s.mode === 'mixed' || s.mode === 'extra' || s.mode === 'papers' || s.mode === 'writing' ? s.mode : undefined,
    page: typeof s.page === 'number' && Number.isInteger(s.page) && s.page > 0 ? s.page : undefined,
    key: s.key === true ? true : undefined,
    paper: typeof s.paper === 'string' ? s.paper : undefined,
    answerKey: typeof s.answerKey === 'string' && /^[A-E]$/.test(s.answerKey) ? s.answerKey : undefined,
    section: typeof s.section === 'string' ? s.section : undefined,
    part: typeof s.part === 'number' ? s.part : undefined,
    size: typeof s.size === 'number' ? s.size : undefined,
    seed: typeof s.seed === 'number' ? s.seed : undefined,
    pick: typeof s.pick === 'string' && s.pick ? s.pick : undefined,
    open: s.open === true ? true : undefined,
  }),
  component: ExamPage,
})
