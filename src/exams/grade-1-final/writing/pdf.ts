import { makeCanvas } from '../papers/canvas'
import { tasksOn, type Column, type Page } from './book'

export async function writingPDF(track: string, pages: Page[], key: boolean, load?: (url: string) => Promise<ArrayBuffer>) {
  const label = track.toUpperCase() + '  /  Handwriting' + (key ? '  /  Answer Key' : '')
  const urls = new Set<string>()
  if (!key) {
    for (const column of pages.flatMap(p => p.columns)) {
      column.pictures?.forEach(url => urls.add(url))
      for (const task of column.tasks) if (task.image) urls.add(task.image)
    }
  }
  const { doc, sheet, left, right, col, width, text, measure, line, box, image } =
    await makeCanvas('Grade 1 ' + label, label, urls, load)

  function wrap(value: string, size: number, limit: number) {
    return value.split('\n').flatMap(paragraph => {
      const lines = ['']
      for (const word of paragraph.split(' ')) {
        const index = lines.length - 1
        const candidate = lines[index] ? lines[index] + ' ' + word : word
        if (measure(candidate, size) <= limit) lines[index] = candidate
        else lines.push(word)
      }
      return lines
    })
  }

  function drawColumn(column: Column, x: number, start: number) {
    text(column.title, x, 61, 13, 1, col)
    let y = 71
    if (column.pictures) {
      const slot = col / column.pictures.length
      column.pictures.forEach((src, i) => image(src, x + slot * i, y, slot - 3, 81))
      y += 87
    }
    if (column.text) {
      const bank = column.text.includes('•')
      const size = bank ? 11.5 : 12
      const rows = wrap(column.text, size, col - 16)
      const height = rows.length * 15 + 8
      box(x, y, col, height)
      rows.forEach((s, index) => text(s, x + 8, y + 15 + index * 15, size, bank ? 1 : 0, col - 16, bank))
      y += height + 5
    }
    const size = column.tasks.length >= 7 ? 11.2 : 12
    const rows = column.tasks.map(task => {
      const side = task.image ? Math.min(80, Math.floor((542 - y) / column.tasks.length) - 5) : 0
      const offset = 22 + (side ? side + 6 : 0)
      const lines = wrap(task.prompt, size, col - offset)
      const height = lines.length * 14 + 4 + (task.lines - 1) * 35 + 30
      return { task, side, offset, lines, height }
    })
    const free = 542 - y - rows.reduce((sum, row) => sum + row.height, 0)
    if (free < 0) throw new Error(column.title + ' needs ' + -free + ' more points')
    const gap = free / rows.length
    rows.forEach(({ task, side, offset, lines, height }, i) => {
      y += gap / 2
      text((start + i) + '.', x, y + 12, 11, 1)
      if (task.image) image(task.image, x + 20, y + (height - side) / 2, side, side)
      lines.forEach((s, j) => text(s, x + offset, y + 12 + j * 14, size, 0, col - offset))
      for (let j = 0; j < task.lines; j++) {
        const top = y + lines.length * 14 + 4 + j * 35
        const w = col - offset
        line(x + offset, top, w, false, 0.55, 0.48)
        line(x + offset, top + 10, w, true, 0.5, 0.58)
        line(x + offset, top + 20, w, false, 0.8, 0.24)
        line(x + offset, top + 29, w, false, 0.55, 0.48)
      }
      y += height + gap / 2
    })
  }

  if (!key) {
    pages.forEach((page, index) => {
      sheet(index + 1, measure(label, 9))
      text(track.toUpperCase() + '   /   ' + (index + 1) + '     ' + page.title, left, 32, 17, 1, 545)
      text('Name', 603, 32, 11, 1)
      line(641, 33, 170)
      line(left, 41, width - 2 * left, false, 1.2)
      drawColumn(page.columns[0], left, 1)
      drawColumn(page.columns[1], right, page.columns[0].tasks.length + 1)
      text('Check   /   ' + page.check, left, 554, 11, 2, width - 2 * left)
    })
  } else {
    for (let first = 0; first < pages.length; first += 4) {
      sheet(first / 4 + 1, measure(label, 9))
      text(label, left, 31, 16, 1)
      text('Accept other answers that fit. Check spelling, capitals, complete sentences and end marks.', left, 51, 11)
      const group = pages.slice(first, first + 4)
      const split = Math.ceil(group.length / 2)
      for (const [side, chunk] of [group.slice(0, split), group.slice(split)].entries()) {
        const x = side ? right : left
        let y = 80
        for (const [i, page] of chunk.entries()) {
          const tasks = tasksOn(page)
          const step = chunk.length === 1 ? 23 : 13.2
          text('Page ' + (first + side * split + i + 1) + '   /   ' + page.title, x, y, 13, 1, col)
          line(x, y + 5, col)
          y += 21
          if (tasks.some(t => t.speak)) {
            text('Read each listening word twice, then pause.', x, y, 11, 2)
            y += 16
          }
          tasks.forEach((task, j) => {
            const prefix = task.speak ? 'Read “' + task.speak + '”   /   ' : task.example ? 'Example   ' : ''
            text((j + 1) + '.', x, y, 10.5, 1)
            text(prefix + task.answer, x + 22, y, 11.5, 0, col - 22)
            y += step
          })
          y += 16
        }
      }
    }
  }
  return doc.save()
}
