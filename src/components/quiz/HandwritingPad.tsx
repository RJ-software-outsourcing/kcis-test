import { useCallback, useContext, useEffect, useReducer, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { loadStrokes, quizPadId, saveStrokes, type Stroke } from './padStore'
import { ExamIdContext } from './progress'
import { Btn } from './util'

type Pt = Stroke[number]

const ROW = 96

/**
 * Handwriting canvas. Works with Apple Pencil (pressure-sensitive), finger and mouse.
 * Palm rejection: after a pen touches this pad, finger touches on it are ignored.
 */
export function HandwritingPad({
  id: itemId,
  lines = 1,
  fourLines = false,
  mode = 'lines',
  persist = false,
  readOnly = false,
  onChange,
}: {
  id: string
  lines?: number
  fourLines?: boolean
  mode?: 'lines' | 'draw'
  /** Also keep the strokes in localStorage under `id` (papers that can be continued later) */
  persist?: boolean
  /** Show the writing without pen input or buttons (checking a handed-in paper) */
  readOnly?: boolean
  /** Called with the number of strokes after every change */
  onChange?: (strokes: number) => void
}) {
  const examId = useContext(ExamIdContext)
  const id = persist ? itemId : quizPadId(examId, itemId)
  const height = mode === 'draw' ? 300 : lines * ROW
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [width, setWidth] = useState(0)
  const strokes = useRef<Stroke[]>(loadStrokes(id, persist))
  const penSeen = useRef(false)
  const activePointer = useRef<number | null>(null)
  const [, rerender] = useReducer((x: number) => x + 1, 0)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setWidth(Math.floor(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const ctx = () => canvasRef.current?.getContext('2d') ?? null

  const segment = useCallback(
    (c: CanvasRenderingContext2D, a: Pt, b: Pt) => {
      c.lineWidth = b[2]
      c.beginPath()
      c.moveTo(a[0] * width, a[1])
      c.lineTo(b[0] * width, b[1])
      c.stroke()
    },
    [width],
  )

  const redraw = useCallback(() => {
    const canvas = canvasRef.current
    const c = ctx()
    if (!canvas || !c || !width) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = width * dpr
    canvas.height = height * dpr
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
    c.fillStyle = '#fff'
    c.fillRect(0, 0, width, height)
    if (mode === 'lines') {
      const step = fourLines ? 26 : 32
      for (let i = 0; i < lines; i++) {
        const top = i * ROW + (fourLines ? 9 : 16)
        c.setLineDash([])
        c.lineWidth = 1.5
        c.strokeStyle = '#94a3b8'
        c.beginPath()
        c.moveTo(0, top)
        c.lineTo(width, top)
        c.stroke()
        c.setLineDash([8, 8])
        c.strokeStyle = '#cbd5e1'
        c.beginPath()
        c.moveTo(0, top + step)
        c.lineTo(width, top + step)
        c.stroke()
        c.setLineDash([])
        c.lineWidth = 2
        c.strokeStyle = '#64748b'
        c.beginPath()
        c.moveTo(0, top + 2 * step)
        c.lineTo(width, top + 2 * step)
        c.stroke()
        if (fourLines) {
          c.lineWidth = 1
          c.strokeStyle = '#94a3b8'
          c.beginPath()
          c.moveTo(0, top + 3 * step)
          c.lineTo(width, top + 3 * step)
          c.stroke()
        }
      }
    }
    c.setLineDash([])
    c.lineCap = 'round'
    c.lineJoin = 'round'
    c.strokeStyle = '#1e3a8a'
    for (const s of strokes.current) {
      if (s.length === 1) segment(c, s[0], [s[0][0] + 0.0001, s[0][1], s[0][2]])
      for (let i = 1; i < s.length; i++) segment(c, s[i - 1], s[i])
    }
  }, [width, height, lines, fourLines, mode, segment])

  useEffect(() => {
    redraw()
  }, [redraw])

  const toPt = (e: PointerEvent, rect: DOMRect): Pt => {
    const w =
      e.pointerType === 'pen' ? 1.5 + (e.pressure || 0.5) * 4 : e.pointerType === 'mouse' ? 3 : 4
    return [(e.clientX - rect.left) / rect.width, e.clientY - rect.top, w]
  }

  const commit = () => {
    saveStrokes(id, strokes.current, persist)
    onChange?.(strokes.current.length)
    rerender()
  }

  const onDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (readOnly) return
    if (e.pointerType === 'pen') penSeen.current = true
    else if (e.pointerType === 'touch' && penSeen.current) return
    if (activePointer.current !== null) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    activePointer.current = e.pointerId
    const p = toPt(e.nativeEvent, e.currentTarget.getBoundingClientRect())
    strokes.current.push([p])
    const c = ctx()
    if (c) segment(c, p, [p[0] + 0.0001, p[1], p[2]])
  }

  const onMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (e.pointerId !== activePointer.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const s = strokes.current[strokes.current.length - 1]
    const c = ctx()
    const events = e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent]
    for (const ev of events.length ? events : [e.nativeEvent]) {
      const p = toPt(ev, rect)
      const prev = s[s.length - 1]
      s.push(p)
      if (c) segment(c, prev, p)
    }
  }

  const onUp = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (e.pointerId !== activePointer.current) return
    activePointer.current = null
    commit()
  }

  const undo = () => {
    strokes.current.pop()
    redraw()
    commit()
  }
  const clear = () => {
    strokes.current = []
    redraw()
    commit()
  }

  return (
    <div>
      <div
        ref={wrapRef}
        className="overflow-hidden rounded-xl border-2 border-slate-300 bg-white"
        style={{ height }}
      >
        <canvas
          ref={canvasRef}
          style={{
            width: '100%',
            height,
            touchAction: 'none',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            WebkitTouchCallout: 'none',
          }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        />
      </div>
      {!readOnly && (
        <div className="mt-2 flex gap-2">
          <Btn onClick={undo} disabled={!strokes.current.length}>
            ↶ Undo
          </Btn>
          <Btn onClick={clear} disabled={!strokes.current.length}>
            🧽 Clear
          </Btn>
        </div>
      )}
    </div>
  )
}
