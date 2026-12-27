import { defineSection, type SectionInput } from '../../components/quiz/types'

// Keep the short retelling closed until the reader chooses to look back.
export function reading(section: SectionInput & { readFirst: string }, notes: [string, string][]) {
  function LookBack() {
    return (
      <details className="rounded-2xl border border-teal-200 bg-teal-50 px-4 text-xl text-teal-950 min-[1100px]:max-h-[calc(100dvh-10rem)] min-[1100px]:overflow-y-auto">
        <summary className="min-h-12 cursor-pointer py-3 font-semibold">Look back at the reading</summary>
        {notes.map(([pages, text]) => (
          <p key={pages} className="mb-4 leading-relaxed">
            <b className="block text-teal-800">Pages {pages}</b>
            {text}
          </p>
        ))}
      </details>
    )
  }
  return defineSection({ ...section, parts: section.parts.map(part => ({ aside: LookBack, ...part })) })
}
