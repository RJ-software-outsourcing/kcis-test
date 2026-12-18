import type { ReactNode } from 'react'
import type { QuizImage } from '../../components/quiz/types'
import { art } from './pictures'

function Line({ who, children }: { who: string; children: ReactNode }) {
  return <p><b className="text-teal-900">{who}:</b> {children}</p>
}

export function SnowScene() {
  return (
    <article className="space-y-3 rounded-2xl border border-teal-200 bg-teal-50 p-5 text-2xl leading-relaxed">
      <h3 className="font-bold">In the living room</h3>
      <Line who="Kim">It’s snowing! I need my coat.</Line>
      <Line who="Dad">It is too small. Wear this bigger one.</Line>
      <Line who="Kim">Thanks, Dad.</Line>
    </article>
  )
}

function Scene({ picture, children }: { picture: QuizImage; children: ReactNode }) {
  return (
    <div className="space-y-3 p-4 text-2xl leading-relaxed min-[1100px]:max-h-[calc(100dvh-10rem)] min-[1100px]:overflow-y-auto">
      <img src={picture.src} alt={picture.alt} className="mx-auto w-56 rounded-xl" />
      {children}
    </div>
  )
}

export function Start() {
  return (
    <Scene picture={art.couch}>
      <p className="text-xl"><b>Characters</b> · Timmy, Calvin, Darius</p>
      <p className="text-xl"><b>Setting</b> · Living room</p>
      <Line who="Timmy">Look at my fast running shoes. They are too small.</Line>
      <Line who="Darius">Look at my superfast running shoes. They are too small too.</Line>
      <Line who="Timmy">I need new running shoes. I have a big race.</Line>
      <Line who="Darius">I need new running shoes. I have a big race too.</Line>
    </Scene>
  )
}

export function Sharing() {
  return (
    <Scene picture={art.share}>
      <p className="font-bold italic">Timmy points to Darius’s shoes.</p>
      <Line who="Timmy">Can I have your superfast running shoes, Darius?</Line>
      <Line who="Darius">You can have my superfast running shoes, Timmy.</Line>
    </Scene>
  )
}

export function Trouble() {
  return (
    <Scene picture={art.socks}>
      <Line who="Darius">But now I don’t have any superfast running shoes. What should I do?</Line>
      <Line who="Timmy">Maybe Calvin can help.</Line>
    </Scene>
  )
}

export function Ending() {
  return (
    <Scene picture={art.calvin}>
      <p className="font-bold italic">Calvin enters, smiling.</p>
      <Line who="Calvin">My superfast running shoes are too small for me. You can have them, Darius.</Line>
      <Line who="Timmy and Darius">Now we both have shoes for the big race!</Line>
    </Scene>
  )
}

const scenes = [
  { pages: '175–179', Scene: Start },
  { pages: '180–181', Scene: Sharing },
  { pages: '182', Scene: Trouble },
  { pages: '183', Scene: Ending },
]

export function Play({ expanded = false }: { expanded?: boolean }) {
  return (
    <article className="space-y-3 rounded-2xl border border-teal-200 bg-teal-50 p-4 min-[1100px]:max-h-[calc(100dvh-10rem)] min-[1100px]:overflow-y-auto [&_details>div]:max-h-none">
      <h3 className="text-2xl font-bold text-teal-950">Bigger Shoes for the Big Race</h3>
      <p className="text-xl text-teal-900">By Wade Hudson · myView 1.2</p>
      {scenes.map(({ pages, Scene }, i) => (
        <details key={pages} open={expanded} className="rounded-xl bg-white">
          <summary className="min-h-12 cursor-pointer px-4 py-3 text-xl font-semibold text-teal-900">
            Read part {i + 1} · {pages}
          </summary>
          <Scene />
        </details>
      ))}
    </article>
  )
}
