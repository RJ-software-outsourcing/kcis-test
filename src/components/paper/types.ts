import type {
  ChoiceItem,
  MatchItem,
  MultiItem,
  OrderItem,
  QuizImage,
  SelectItem,
  WriteItem,
} from '../quiz/types'

/** How a piece of a text looks on the page (for "tap the headings / labels"). */
export type Look = 'title' | 'heading' | 'text' | 'label' | 'caption' | 'picture'

/** Tap every piece of a text that is a heading (or a label …). `answers` are piece indexes. */
export interface PiecesItem {
  kind: 'pieces'
  prompt?: string
  pieces: { text: string; look: Look }[]
  answers: number[]
}

export type PaperItemInput =
  | (ChoiceItem & { points?: number })
  | (MatchItem & { rightOrder?: string[]; rightImages?: Record<string, QuizImage> })
  | (WriteItem & { points?: number })
  | SelectItem
  | OrderItem
  | MultiItem
  | PiecesItem
export type PaperItem = PaperItemInput & { id: string }

/** A reading text shown above the questions of a reading part. */
export interface Passage {
  title: string
  /** e.g. "myView 1.1 p.186–203" */
  source?: string
  blocks: { text: string; look: Look; image?: QuizImage }[]
  panels?: boolean
}

/** What a part generator makes. */
export interface PartOut {
  /** Directions, e.g. "Part 1: Write the word you hear." without the number */
  title: string
  passage?: Passage
  /** Word bank shown above the questions */
  bank?: string[]
  items: PaperItemInput[]
}

export interface PaperPart extends Omit<PartOut, 'items'> {
  /** Part type, stable across papers (weak-spot statistics), e.g. "it-dictation" */
  key: string
  items: PaperItem[]
}

export interface PaperSection {
  title: string
  parts: PaperPart[]
}

export type Track = 'it' | 'lt' | 'review'

export interface Paper {
  id: string
  track: Track
  /** e.g. "IT Practice Paper #3" */
  title: string
  createdAt: number
  /** Includes handwriting parts */
  writing: boolean
  sections: PaperSection[]
}

/** The child's answer to one item; the shape depends on the item kind. */
export type Answer =
  | { kind: 'choice'; value: string }
  | { kind: 'multi'; value: (string | null)[] }
  | { kind: 'match'; value: Record<number, string> }
  | { kind: 'select' | 'pieces'; value: number[] }
  | { kind: 'order'; value: number[] }
  | { kind: 'write'; strokes: number }

export interface PaperRecord {
  paper: Paper
  answers: Record<string, Answer>
  /** Grown-up's check of handwriting items */
  marks: Record<string, boolean>
  /** Time spent on the paper (only counted while it is open and visible) */
  elapsedMs: number
  handedInAt?: number
  /** Handed in and every handwriting answer checked */
  finishedAt?: number
}

/** A part type a blueprint can make. */
export interface PartGen<Ctx = GenCtx> {
  key: string
  /** Shown in the weak-spot list, e.g. "Write the word you hear" */
  skill: string
  make: (r: Rand, ctx: Ctx) => PartOut
  /** Handwriting part: made with `tap` instead when writing is off (left out without it). */
  writing?: boolean
  tap?: (r: Rand, ctx: Ctx) => PartOut
}

export interface GenCtx {
  writing: boolean
  /** The story of a reading section, shared by its parts */
  story?: string
}

export interface SectionBlueprint {
  title: string | ((story: string) => string)
  /** A reading section: one of these stories is picked for all its parts */
  stories?: string[]
  parts: PartGen[]
}

export interface Blueprint {
  track: Exclude<Track, 'review'>
  /** e.g. "IT Practice Paper" */
  name: string
  sections: SectionBlueprint[]
}

export type Rand = () => number
