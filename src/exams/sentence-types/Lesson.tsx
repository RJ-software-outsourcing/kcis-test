import { useState } from 'react'
import { kinds, lesson } from './data/lesson'
import king from './images/king.webp'
import jewel from './images/jewel.webp'
import guards from './images/guards.webp'
import dragon from './images/dragon.webp'
import chief from './images/chief.webp'
import agent from './images/agent.webp'
import traffic from './images/traffic.webp'
import diamond from './images/diamond.webp'

const scenes = {
  'At the race': kinds.map(kind => lesson[kind]),
  'At the castle': [
    { src: king, alt: 'A king speaks to a cheering crowd from a balcony.', line: 'We won the battle.', verb: 'declare', meaning: 'The king declares victory. He tells everyone who won.' },
    { src: jewel, alt: 'A man with a quill questions the baker about a missing gem.', line: 'When did you see the crown?', verb: 'interrogate', meaning: 'The detective asks the baker many questions about a missing jewel.' },
    { src: guards, alt: 'The captain points at the gate as two guards push it shut.', line: 'Shut the gates.', verb: 'command', meaning: 'The captain gives an order. The guards must follow it.' },
    { src: dragon, alt: 'A little princess gasps as a small dragon hatches.', line: 'What a tiny dragon!', verb: 'exclaim', meaning: 'The princess speaks out in surprise.' },
  ],
  'An FBI mystery': [
    { src: chief, alt: 'A police chief speaks at a microphone next to a picture of a diamond.', line: 'We found the diamond.', verb: 'declare', meaning: 'The chief shares the news with everyone.' },
    { src: agent, alt: 'An agent shows a photo of a car to a suspect in an interview room.', line: 'Whose car is this? Who drove it?', verb: 'interrogate', meaning: 'The FBI agent interrogates a suspect. He asks many questions to learn the facts.' },
    { src: traffic, alt: 'An officer holds up one hand to a driver.', line: 'Wait for the green light.', verb: 'command', meaning: 'The officer gives the driver an order.' },
    { src: diamond, alt: 'A detective opens her eyes wide at a diamond inside a shoe.', line: 'Wow, it was in the shoe!', verb: 'exclaim', meaning: 'The detective speaks out when she sees something amazing.' },
  ],
}

export function Lesson() {
  const [scene, setScene] = useState<keyof typeof scenes>('At the race')
  return (
    <section className="mt-4">
      <p className="text-xl text-slate-700">What is the speaker trying to do? Look at the picture and read the words.</p>
      <div className="my-5 flex flex-wrap gap-3">
        {(Object.keys(scenes) as (keyof typeof scenes)[]).map((name, i) => (
          <button key={name} type="button" aria-pressed={scene === name} onClick={() => setScene(name)}
            className={`flex min-h-14 items-center gap-2 rounded-xl border-2 px-2 pr-4 text-xl font-semibold ${scene === name
              ? 'border-indigo-700 bg-indigo-700 text-white' : 'border-slate-200 bg-white text-indigo-800'}`}>
            <img className="size-10 rounded-lg" alt="" src={scenes[name][i === 2 ? 1 : 0].src} />
            {name}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2" aria-live="polite">
        {kinds.map((kind, i) => {
          const { job, color } = lesson[kind]
          const { line, src, alt, verb, meaning } = scenes[scene][i]
          return (
            <article key={kind} className={`rounded-2xl border p-4 ${color}`}>
              <div className="flex items-center gap-4">
                <img src={src} alt={alt} className="size-24 shrink-0 rounded-xl sm:size-32 lg:size-40" />
                <div className="min-w-0">
                  <h2 className="text-2xl font-bold wrap-anywhere lg:text-3xl">{kind}</h2>
                  <p className="mt-1 text-xl">{job}</p>
                </div>
              </div>
              <p className="my-3 rounded-xl bg-white px-4 py-3 text-2xl font-semibold text-slate-900">“{line}”</p>
              <p className="text-xl leading-relaxed"><b className="capitalize">{verb}</b> · {meaning}</p>
            </article>
          )
        })}
      </div>
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 text-xl">
        <h2 className="text-2xl font-bold">Look beyond the end mark</h2>
        <div className="mt-3 grid gap-5 lg:grid-cols-3">
          <div>
            <p><b>The door is open.</b> · A statement</p>
            <p><b>Please open the door.</b> · A request</p>
            <p className="mt-2 text-slate-600">Both end in a period. Only the second tells you to do something.</p>
          </div>
          <div>
            <p><b>What is in the box?</b> · A question</p>
            <p><b>What a big box!</b> · An exclamation</p>
            <p className="mt-2 text-slate-600">Both start with “What”. Only the first needs an answer.</p>
          </div>
          <div>
            <p><b>Stop!</b> · A command</p>
            <p><b>What a loud noise!</b> · An exclamation</p>
            <p className="mt-2 text-slate-600">Both end with an exclamation mark. The first tells you what to do. The second shows surprise.</p>
          </div>
        </div>
        <details className="mt-3 border-t border-slate-200">
          <summary className="min-h-12 cursor-pointer pt-3 font-semibold text-indigo-800">Which verbs go with each type?</summary>
          <ul className="mt-2 space-y-3">
            <li><b>Declare</b> means to say something clearly. A declarative sentence can simply tell a fact.</li>
            <li><b>Ask</b> is the everyday word. To <b>interrogate</b> is to question someone closely. Even one question is interrogative.</li>
            <li><b>Command</b> means to give an order. <b>Request</b> means to ask politely for something. Both “Sit down.” and “Please sit down.” are imperative. The name comes from <i>imperare</i>, a Latin word meaning “to command”.</li>
            <li><b>Exclaim</b> means to speak out with feeling. “How big that dog is!” shows surprise.</li>
          </ul>
        </details>
      </div>
    </section>
  )
}
