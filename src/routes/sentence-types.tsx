import { createFileRoute } from '@tanstack/react-router'
import ExamPage from '../exams/sentence-types/ExamPage'

export const Route = createFileRoute('/sentence-types')({
  validateSearch: (search): { round?: number; mode?: 'links' } => ({
    round: typeof search.round === 'number' ? search.round : undefined,
    mode: search.mode === 'links' ? 'links' : undefined,
  }),
  component: ExamPage,
})
