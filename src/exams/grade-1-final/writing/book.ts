const art = import.meta.glob<string>('../images/*.jpg', { eager: true, query: '?url', import: 'default' })

export interface Task {
  prompt: string
  answer: string
  image?: string
  speak?: string
  lines: number
  example?: boolean
}

export interface Column {
  title: string
  tasks: Task[]
  text?: string
  pictures?: string[]
}

export interface Page {
  title: string
  check: string
  columns: [Column, Column]
}

export function picture(code: string) {
  const src = art['../images/' + code + '.jpg']
  if (!src) throw new Error('Missing illustration ' + code)
  return src
}

export function word(prompt: string, answer: string, code?: string): Task {
  return { prompt, answer, lines: 1, image: code && picture(code) }
}

export function sentence(prompt: string, answer: string, code?: string): Task {
  return { ...word(prompt, answer, code), lines: 2, example: true }
}

export function panel(title: string, tasks: Task[], text?: string, pictures?: string[]): Column {
  return { title, tasks, text, pictures: pictures?.map(picture) }
}

export function page(title: string, check: string, left: Column, right: Column): Page {
  return { title, check, columns: [left, right] }
}

export function tasksOn(page: Page) {
  return page.columns.flatMap(column => column.tasks)
}
