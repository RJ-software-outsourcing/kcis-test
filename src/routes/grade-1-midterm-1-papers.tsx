import { createFileRoute } from '@tanstack/react-router'
import ExamPage from '../exams/grade-1-midterm-1-papers/ExamPage'

interface Search {
  track?: 'it' | 'lt' | 'review'
  /** Paper id */
  paper?: string
  /** Part index inside the paper (the hand-in page is after the last part) */
  part?: number
}

// autoCodeSplitting (vite.config.ts) lazy-loads this component per route.
export const Route = createFileRoute('/grade-1-midterm-1-papers')({
  validateSearch: (s: Record<string, unknown>): Search => ({
    track: s.track === 'it' || s.track === 'lt' || s.track === 'review' ? s.track : undefined,
    paper: typeof s.paper === 'string' && s.paper ? s.paper : undefined,
    part: typeof s.part === 'number' ? s.part : undefined,
  }),
  component: ExamPage,
})
