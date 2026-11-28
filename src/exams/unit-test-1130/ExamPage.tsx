import { useNavigate, useSearch } from '@tanstack/react-router'
import { QuizExam } from '../../components/quiz/QuizExam'
import { asking, telling } from './data/grammar'
import { changes, collection, longSleep, poetry } from './data/reading'
import { week11, week12 } from './data/vocabulary'
import { meta } from './meta'

const sections = [week11, week12, telling, asking, poetry, longSleep, changes, collection]

export default function ExamPage() {
  const { mode, section, part, size, seed, pick, open } = useSearch({ from: '/unit-test-1130' })
  const navigate = useNavigate({ from: '/unit-test-1130' })

  return (
    <QuizExam
      examId={meta.slug}
      title={meta.title}
      intro={<p>Reading is open book. Bring <b>myView 1.2</b> to English class on Monday, November 30.</p>}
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
